package it.meccanicaquantistica.content;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.HexFormat;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionTemplate;
import org.yaml.snakeyaml.LoaderOptions;
import org.yaml.snakeyaml.Yaml;
import org.yaml.snakeyaml.constructor.SafeConstructor;
import tools.jackson.databind.DeserializationFeature;
import tools.jackson.databind.json.JsonMapper;

/**
 * Porta le schede dai file YAML al database, a ogni avvio e solo se il file e' cambiato.
 * Una scheda incompleta o senza fonti ferma l'avvio con un messaggio che dice quale file e quale regola.
 */
@Component
public class ContentImporter implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(ContentImporter.class);
    private static final Set<String> KINDS = Set.of("VITA", "CONTRIBUTO", "DISCUSSIONE");
    private static final PathMatchingResourcePatternResolver FILES = new PathMatchingResourcePatternResolver();

    private final JdbcClient jdbc;
    private final TransactionTemplate tx;
    private final JsonMapper mapper = JsonMapper.builder()
            .enable(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES).build();

    public ContentImporter(JdbcClient jdbc, TransactionTemplate tx) {
        this.jdbc = jdbc;
        this.tx = tx;
    }

    record SourceFile(List<Card.Source> sources) {
    }

    @Override
    public void run(ApplicationArguments args) throws IOException {
        List<Card.Source> sources = parse(FILES.getResource("classpath:content/fonti.yml"), SourceFile.class).sources();
        Resource[] files = FILES.getResources("classpath:content/scienziati/*.yml");
        int changed = tx.execute(status -> {
            sources.forEach(this::saveSource);
            Set<String> known = new HashSet<>(jdbc.sql("SELECT key FROM source").query(String.class).list());
            int n = 0;
            for (Resource f : files) {
                n += importFile(f, known) ? 1 : 0;
            }
            return n;
        });
        log.info("Schede: {} nei file, {} aggiornate", files.length, changed);
    }

    private boolean importFile(Resource file, Set<String> known) {
        String name = file.getFilename();
        String hash = sha256(read(file));
        Card card = parse(file, Card.class);
        var row = jdbc.sql("SELECT id, content_hash, rights_protected(died) AS protected FROM scientist WHERE slug = ?")
                .param(card.slug()).query().listOfRows().stream().findFirst()
                .orElseThrow(() -> new IllegalStateException(name + ": scienziato sconosciuto '" + card.slug() + "'"));
        if (hash.equals(row.get("content_hash"))) {
            return false;
        }
        validate(name, card, (Boolean) row.get("protected"), known);
        save((Integer) row.get("id"), card, hash);
        return true;
    }

    /** Regole di contenuto. Il database ne ripete le piu' importanti con vincoli e trigger. */
    static void validate(String file, Card c, boolean rightsProtected, Set<String> known) {
        rule(file, c.year() != null, "manca l'anno del momento chiave");
        need(file, "momento chiave", c.event());
        rule(file, orEmpty(c.concepts()).size() >= 3, "servono almeno tre concetti");
        need(file, "nascita", c.born());
        need(file, "morte (o «in vita»)", c.death());
        need(file, "luoghi", c.places());
        Set<String> kinds = new HashSet<>();
        for (var s : orEmpty(c.sections())) {
            kinds.add(s.kind());
            need(file, "testo di " + s.title(), s.body());
            lab(file, s.lab());
            cited(file, s.title(), s.sources(), known);
        }
        rule(file, kinds.equals(KINDS), "servono le sezioni VITA, CONTRIBUTO e DISCUSSIONE");
        rule(file, !orEmpty(c.works()).isEmpty(), "manca almeno un'opera");
        for (var w : c.works()) {
            need(file, "riassunto di " + w.title(), w.summary());
            cited(file, w.title(), w.sources(), known);
        }
        for (var r : orEmpty(c.relations())) {
            cited(file, "legame con " + r.to(), r.sources(), known);
        }
        rule(file, !(rightsProtected && !orEmpty(c.excerpts()).isEmpty()), "opere protette: niente estratti");
        for (var e : orEmpty(c.excerpts())) {
            need(file, "punto esatto dell'estratto", e.locus());
            need(file, "testo originale", e.original());
            need(file, "traduzione", e.translation());
            need(file, "traduttore", e.translator());
            cited(file, e.locus(), e.source() == null ? List.of() : List.of(e.source()), known);
        }
        rule(file, orEmpty(c.exercises()).size() >= 2, "servono almeno due esercizi");
        for (var x : c.exercises()) {
            need(file, "soluzione di " + x.title(), x.answer());
            lab(file, x.lab());
        }
    }

    private static void lab(String file, String path) {
        rule(file, path == null || path.matches("(/[a-z-]+){1,2}"), "laboratorio non valido: " + path);
    }

    private static void cited(String file, String what, List<String> keys, Set<String> known) {
        rule(file, keys != null && !keys.isEmpty(), "'" + what + "' non ha una fonte");
        keys.forEach(k -> rule(file, known.contains(k), "'" + what + "' cita la fonte sconosciuta '" + k + "'"));
    }

    private static void need(String file, String what, String value) {
        rule(file, value != null && !value.isBlank(), "manca " + what);
    }

    private static void rule(String file, boolean ok, String message) {
        if (!ok) {
            throw new IllegalStateException(file + ": " + message);
        }
    }

    private static <T> List<T> orEmpty(List<T> l) {
        return l == null ? List.of() : l;
    }

    public void saveSource(Card.Source s) {
        jdbc.sql("""
                        INSERT INTO source (key, title, author, url, license, accessed) VALUES (?, ?, ?, ?, ?, ?)
                        ON CONFLICT (key) DO UPDATE SET title = excluded.title, author = excluded.author,
                            url = excluded.url, license = excluded.license, accessed = excluded.accessed""")
                .params(s.key(), s.title(), s.author(), s.url(), s.license(), LocalDate.parse(s.accessed())).update();
    }

    /** Usato anche per le schede generate. */
    public void save(int id, Card c, String hash) {
        for (String table : List.of("section", "work", "excerpt", "exercise")) {
            jdbc.sql("DELETE FROM " + table + " WHERE scientist_id = ?").param(id).update();
        }
        jdbc.sql("DELETE FROM relation WHERE from_id = ?").param(id).update();
        jdbc.sql("""
                        UPDATE scientist SET year = ?, event = ?, concepts = ?, born = ?, death = ?, places = ?, nobel = ?,
                            content_hash = ? WHERE id = ?""")
                .param(c.year()).param(c.event()).param(array(c.concepts())).param(c.born()).param(c.death()).param(c.places()).param(c.nobel()).param(hash).param(id).update();
        int p = 0;
        for (var s : c.sections()) {
            jdbc.sql("""
                            INSERT INTO section (scientist_id, kind, position, title, body, lab, source_keys)
                            VALUES (?, ?, ?, ?, ?, ?, ?)""")
                    .param(id).param(s.kind()).param(++p).param(s.title()).param(s.body().strip()).param(s.lab())
                    .param(array(s.sources())).update();
        }
        p = 0;
        for (var w : c.works()) {
            jdbc.sql("""
                            INSERT INTO work (scientist_id, position, title, original_title, dating, summary, source_keys)
                            VALUES (?, ?, ?, ?, ?, ?, ?)""")
                    .param(id).param(++p).param(w.title()).param(w.originalTitle()).param(w.dating())
                    .param(w.summary().strip()).param(array(w.sources())).update();
        }
        p = 0;
        for (var e : orEmpty(c.excerpts())) {
            jdbc.sql("""
                            INSERT INTO excerpt (scientist_id, position, locus, lang, original, translation, translator, source_key)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?)""")
                    .params(id, ++p, e.locus(), e.lang(), e.original().strip(), e.translation().strip(), e.translator(),
                            e.source()).update();
        }
        for (var r : orEmpty(c.relations())) {
            int n = jdbc.sql("""
                            INSERT INTO relation (from_id, to_id, kind, description, source_keys)
                            SELECT ?, id, ?, ?, ? FROM scientist WHERE slug = ?""")
                    .params(id, r.kind(), r.description().strip(), array(r.sources()), r.to()).update();
            rule(c.slug(), n == 1, "legame con uno scienziato sconosciuto: " + r.to());
        }
        p = 0;
        for (var x : c.exercises()) {
            jdbc.sql("INSERT INTO exercise (scientist_id, position, title, question, answer, lab) VALUES (?, ?, ?, ?, ?, ?)")
                    .param(id).param(++p).param(x.title()).param(x.question().strip()).param(x.answer().strip())
                    .param(x.lab()).update();
        }
    }

    private static String[] array(List<String> l) {
        return l.toArray(String[]::new);
    }

    private <T> T parse(Resource file, Class<T> type) {
        try {
            Map<String, Object> tree = new Yaml(new SafeConstructor(new LoaderOptions())).load(read(file));
            return mapper.convertValue(tree, type);
        } catch (RuntimeException e) {
            throw new IllegalStateException(file.getFilename() + ": file non leggibile, " + e.getMessage(), e);
        }
    }

    private static String read(Resource file) {
        try (InputStream in = file.getInputStream()) {
            return new String(in.readAllBytes(), StandardCharsets.UTF_8);
        } catch (IOException e) {
            throw new java.io.UncheckedIOException(e);
        }
    }

    private static String sha256(String text) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(text.getBytes(StandardCharsets.UTF_8)));
        } catch (java.security.NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }
}
