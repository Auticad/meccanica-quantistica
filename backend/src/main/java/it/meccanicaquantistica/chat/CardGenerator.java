package it.meccanicaquantistica.chat;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import it.meccanicaquantistica.ai.AiGateway;
import it.meccanicaquantistica.ai.LimitService;
import it.meccanicaquantistica.common.ApiException;
import it.meccanicaquantistica.content.Card;
import it.meccanicaquantistica.content.ContentImporter;
import it.meccanicaquantistica.external.ExternalSearch;
import it.meccanicaquantistica.search.PassageIndexer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

/**
 * Scheda di uno scienziato che manca, creata su richiesta esplicita da Wikipedia. Il modello deve indicare per ogni elemento
 * la frase che lo sostiene: qui si controlla che quella frase esista davvero nella voce, e che ci siano gli anni citati.
 * Cio' che non si ritrova viene scartato. La scheda resta marcata come generata e si puo' eliminare.
 */
@RestController
public class CardGenerator {

    private static final Logger log = LoggerFactory.getLogger(CardGenerator.class);
    /** Le voci lunghe parlano delle scoperte ben oltre l'inizio: tagliarle presto fa scartare prove vere. */
    private static final int PAGE_CHARS = 60_000;
    private static final int SHINGLE = 4;
    private static final Pattern YEAR = Pattern.compile("\\b(1[5-9]\\d\\d|20\\d\\d)\\b");
    private static final Set<String> RELATIONS = Set.of("RIPRENDE", "ISPIRA", "COLLABORA", "DISCUTE");

    public record Request(String name) {
    }

    /** created = false se la scheda c'era gia'. */
    public record Result(String slug, String name, boolean created) {
    }

    private final JdbcClient jdbc;
    private final TransactionTemplate tx;
    private final AiGateway ai;
    private final LimitService limits;
    private final ExternalSearch external;
    private final ContentImporter importer;
    private final PassageIndexer indexer;
    private final JsonMapper json = JsonMapper.builder().build();

    public CardGenerator(JdbcClient jdbc, TransactionTemplate tx, AiGateway ai, LimitService limits, ExternalSearch external,
                         ContentImporter importer, PassageIndexer indexer) {
        this.jdbc = jdbc;
        this.tx = tx;
        this.ai = ai;
        this.limits = limits;
        this.external = external;
        this.importer = importer;
        this.indexer = indexer;
    }

    @PostMapping("/api/scientists")
    public Result create(@RequestBody Request in) {
        String name = in.name() == null ? "" : in.name().strip();
        if (name.length() < 3 || name.length() > 60 || !name.matches("[\\p{L}.'’ -]+")) {
            throw ApiException.badRequest("Scrivi nome e cognome dello scienziato.");
        }
        Result known = find(name);
        if (known != null) {
            return known;
        }
        if (!external.enabled()) {
            throw ApiException.conflict("La ricerca esterna è spenta: senza Wikipedia non posso creare una scheda.");
        }
        ai.requireChat();
        List<ExternalSearch.Found> pages = external.biography(name);
        if (pages.isEmpty()) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Non ho trovato una voce di Wikipedia per «" + name + "». Controlla che nome e cognome siano completi e che la connessione funzioni.");
        }
        UUID request = limits.open("SCHEDA");
        String people = String.join(", ", jdbc.sql("SELECT name || ' = ' || slug FROM scientist WHERE content_hash IS NOT NULL ORDER BY id").query(String.class).list());
        StringBuilder user = new StringBuilder("Persona richiesta: ").append(Guard.data(name)).append("\n<voci>\n");
        for (int i = 0; i < pages.size(); i++) {
            user.append('[').append(i + 1).append("] ").append(Guard.data(pages.get(i).title())).append('\n').append(Guard.data(text(pages.get(i)))).append("\n\n");
        }
        String system = Prompts.CARD.formatted(people);
        List<AiGateway.Msg> messages = new ArrayList<>(List.of(AiGateway.Msg.user(user.append("</voci>").toString())));
        for (int attempt = 1; ; attempt++) {
            String out = ai.chat(request, "SCHEDA", system, messages, 5000, null);
            JsonNode n = read(name, out);
            if (n != null && !n.path("adatto").asBoolean(false)) {
                throw ApiException.conflict("Non risulta un contributo a meccanica quantistica o relatività: la scheda non è stata creata.");
            }
            Draft d = n == null ? null : check(name, n, pages);
            if (d != null && d.missing().isEmpty()) {
                return save(name, n, d, pages);
            }
            if (attempt == 2) {
                throw ApiException.conflict(d == null ? "Il modello ha dato una scheda non leggibile. Riprova."
                        : "Non ho creato la scheda. Dopo due tentativi manca un riscontro nelle voci di Wikipedia per: " + String.join(", ", d.missing()) + ".");
            }
            // una sola correzione, dicendo che cosa non si e' ritrovato: fa parte della stessa domanda
            messages.add(new AiGateway.Msg("assistant", out.isBlank() ? "{}" : out));
            messages.add(AiGateway.Msg.user(d == null ? "La risposta non è un oggetto JSON valido. Riscrivila per intero."
                    : "Questi elementi non hanno trovato riscontro: " + String.join("; ", d.rejected()) + ". Mancano ancora: " + String.join(", ", d.missing())
                    + ". Riscrivi l'intero oggetto JSON. Copia ogni prova dalla voce parola per parola, nella lingua della voce, e usa solo anni che vi compaiono."));
        }
    }

    /** Parti che hanno superato i controlli, parti scartate con il motivo, dati indispensabili che mancano. */
    record Draft(List<Card.Section> sections, List<Card.Work> works, List<Card.Relation> relations, List<String> rejected, List<String> missing) {
    }

    private JsonNode read(String name, String out) {
        try {
            return json.readTree(out.substring(out.indexOf('{'), out.lastIndexOf('}') + 1));
        } catch (RuntimeException e) {
            log.warn("Scheda di {} non leggibile: {}", name, e.getMessage());
            return null;
        }
    }

    private Draft check(String name, JsonNode n, List<ExternalSearch.Found> pages) {
        String slug = slug(name);
        String all = String.join("\n", pages.stream().map(CardGenerator::text).toList());
        List<String> rejected = new ArrayList<>();
        List<Card.Section> sections = new ArrayList<>();
        for (JsonNode s : n.path("sezioni")) {
            String kind = s.path("tipo").asString("");
            int page = proof(s.path("prova").asString(""), pages);
            if (!Set.of("VITA", "CONTRIBUTO", "DISCUSSIONE").contains(kind) || !filled(s, "titolo", "testo")) {
                rejected.add("sezione incompleta");
            } else if (page == 0) {
                rejected.add("«" + s.path("titolo").asString() + "»: prova non trovata");
            } else if (!yearsIn(s.path("testo").asString(), all)) {
                rejected.add("«" + s.path("titolo").asString() + "»: un anno non compare nelle voci");
            } else {
                sections.add(new Card.Section(kind, s.path("titolo").asString(), s.path("testo").asString(), null, List.of(key(slug, page))));
            }
        }
        List<Card.Work> works = new ArrayList<>();
        for (JsonNode w : n.path("opere")) {
            int page = proof(w.path("prova").asString(""), pages);
            if (page > 0 && filled(w, "titolo", "anno", "sintesi") && yearsIn(w.path("anno").asString(), all)) {
                works.add(new Card.Work(w.path("titolo").asString(), blank(w.path("originale").asString("")), w.path("anno").asString(),
                        w.path("sintesi").asString(), List.of(key(slug, page))));
            } else {
                rejected.add("opera «" + w.path("titolo").asString("") + "»");
            }
        }
        List<Card.Relation> relations = new ArrayList<>();
        for (JsonNode r : n.path("legami")) {
            String to = r.path("scheda").asString("");
            int page = proof(r.path("prova").asString(""), pages);
            String other = jdbc.sql("SELECT name FROM scientist WHERE slug = ?").param(to).query(String.class).optional().orElse(null);
            if (page > 0 && other != null && RELATIONS.contains(r.path("tipo").asString("")) && filled(r, "descrizione")
                    && ExternalSearch.plain(all).contains(ExternalSearch.plain(other).replaceFirst(".* ", ""))
                    && relations.stream().noneMatch(x -> x.to().equals(to))) {
                relations.add(new Card.Relation(to, null, r.path("tipo").asString(), r.path("descrizione").asString(), List.of(key(slug, page))));
            } else {
                rejected.add("legame con «" + to + "»");
            }
        }
        List<String> missing = new ArrayList<>();
        need(missing, "la vita", sections.stream().anyMatch(s -> s.kind().equals("VITA")));
        need(missing, "almeno un contributo", sections.stream().anyMatch(s -> s.kind().equals("CONTRIBUTO")));
        need(missing, "la data di nascita", filled(n, "nascita") && yearsIn(n.path("nascita").asString(), all));
        need(missing, "la data di morte", filled(n, "morte") && yearsIn(n.path("morte").asString() + " " + n.path("annoMorte").asInt(0), all));
        need(missing, "l'anno del contributo principale", n.path("anno").asInt(0) > 0 && yearsIn(" " + n.path("anno").asInt(), all));
        need(missing, "tesi, evento, luoghi o concetti", filled(n, "tesi", "evento", "luoghi") && concepts(n).size() >= 3);
        need(missing, "l'area", n.path("area").asInt(0) >= 1 && n.path("area").asInt(0) <= 6);
        log.info("Scheda di {}: accettate {} sezioni, {} opere, {} legami. Scartati: {}. Mancano: {}", name, sections.size(), works.size(), relations.size(), rejected, missing);
        return new Draft(sections, works, relations, rejected, missing);
    }

    private static void need(List<String> missing, String what, boolean ok) {
        if (!ok) {
            missing.add(what);
        }
    }

    private static List<String> concepts(JsonNode n) {
        return n.path("concetti").valueStream().map(c -> c.asString("").strip()).filter(c -> !c.isEmpty()).limit(7).toList();
    }

    private Result save(String asked, JsonNode n, Draft d, List<ExternalSearch.Found> pages) {
        // le chiavi delle fonti sono gia' state scritte con il nome richiesto: slug e nome restano quelli
        String name = asked;
        String slug = slug(name);
        int year = n.path("anno").asInt();
        int field = n.path("area").asInt();
        int died = n.path("annoMorte").asInt(0);
        String shown = name;
        tx.executeWithoutResult(status -> {
            LocalDate today = LocalDate.now(ZoneId.of("Europe/Rome"));
            for (int i = 0; i < pages.size(); i++) {
                var p = pages.get(i);
                importer.saveSource(new Card.Source("wiki-" + (i + 1) + "-" + slug, p.title(), p.site().startsWith("it.") ? "Wikipedia in italiano" : "Wikipedia in inglese",
                        p.url(), "CC BY-SA 4.0", today.toString()));
            }
            int id = jdbc.sql("""
                            INSERT INTO scientist (slug, name, field_id, position, died, thesis, generated)
                            SELECT ?, ?, ?, coalesce(max(position), 0) + 1, ?, ?, true FROM scientist WHERE field_id = ? RETURNING id""")
                    .param(slug).param(shown).param(field).param(died > 0 ? died : null).param(n.path("tesi").asString()).param(field).query(Integer.class).single();
            importer.save(id, new Card(slug, year, n.path("evento").asString().replaceFirst("\\.$", ""), concepts(n), n.path("nascita").asString(), n.path("morte").asString(), n.path("luoghi").asString(),
                    blank(n.path("nobel").asString("")), d.sections(), d.works(), List.of(), d.relations(), List.of()), "generata");
        });
        indexer.syncLater();
        return new Result(slug, name, true);
    }

    @DeleteMapping("/api/scientists/{slug}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String slug) {
        tx.executeWithoutResult(status -> {
            Integer id = jdbc.sql("SELECT id FROM scientist WHERE slug = ? AND generated").param(slug).query(Integer.class).optional()
                    .orElseThrow(() -> ApiException.conflict("Si possono eliminare solo le schede generate."));
            jdbc.sql("DELETE FROM relation WHERE to_id = ?").param(id).update();
            jdbc.sql("DELETE FROM scientist WHERE id = ?").param(id).update();
            jdbc.sql("DELETE FROM source WHERE key IN ('wiki-1-' || ?, 'wiki-2-' || ?)").params(slug, slug).update();
        });
        indexer.syncLater();
    }

    /** Stesso nome, oppure un nome solo che coincide con un cognome. */
    private Result find(String name) {
        String wanted = ExternalSearch.plain(name);
        return jdbc.sql("SELECT slug, name FROM scientist").query((rs, i) -> new Result(rs.getString(1), rs.getString(2), false)).list().stream()
                .filter(r -> ExternalSearch.plain(r.name()).equals(wanted) || ExternalSearch.plain(r.name()).endsWith(" " + wanted)).findFirst().orElse(null);
    }

    private static String text(ExternalSearch.Found p) {
        return p.text().length() <= PAGE_CHARS ? p.text() : p.text().substring(0, PAGE_CHARS);
    }

    private static boolean filled(JsonNode n, String... fields) {
        for (String f : fields) {
            if (n.path(f).asString("").isBlank()) {
                return false;
            }
        }
        return true;
    }

    /**
     * Voce che contiene la frase indicata come prova (1, 2...), oppure 0. Accenti, maiuscole e punteggiatura non contano;
     * una parola diversa in una frase lunga si tollera: almeno sette gruppi di quattro parole su dieci devono coincidere.
     */
    static int proof(String quote, List<ExternalSearch.Found> pages) {
        String[] words = ExternalSearch.plain(quote).split(" ");
        if (words.length < 5) {
            return 0;
        }
        int best = 0;
        double share = 0;
        for (int i = 0; i < pages.size(); i++) {
            String page = " " + ExternalSearch.plain(text(pages.get(i))) + " ";
            int total = words.length - SHINGLE + 1;
            int found = 0;
            for (int j = 0; j < total; j++) {
                found += page.contains(" " + String.join(" ", List.of(words).subList(j, j + SHINGLE)) + " ") ? 1 : 0;
            }
            if ((double) found / total > share) {
                share = (double) found / total;
                best = i + 1;
            }
        }
        return share >= (words.length < 9 ? 1 : 0.7) ? best : 0;
    }

    /** Ogni anno scritto nella scheda compare anche nelle voci. */
    static boolean yearsIn(String text, String source) {
        Matcher m = YEAR.matcher(text);
        while (m.find()) {
            if (!source.contains(m.group())) {
                return false;
            }
        }
        return true;
    }

    private static String key(String slug, int page) {
        return "wiki-" + page + "-" + slug;
    }

    private static String slug(String name) {
        return ExternalSearch.plain(name).replace(' ', '-');
    }

    private static String blank(String s) {
        return s.isBlank() ? null : s;
    }
}
