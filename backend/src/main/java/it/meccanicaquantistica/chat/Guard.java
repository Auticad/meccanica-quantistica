package it.meccanicaquantistica.chat;

import java.util.List;
import java.util.UUID;
import java.util.regex.Pattern;

import it.meccanicaquantistica.ai.AiGateway;
import it.meccanicaquantistica.external.ExternalSearch;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

/** Decide se una domanda entra. Due livelli: poche regole certe e gratuite, poi una classificazione del modello. */
@Service
public class Guard {

    public enum Verdict { OK, FUORI, AGGIRAMENTO, INCERTO }

    /**
     * query = domanda autonoma in italiano, english = parole chiave per i siti in inglese, person = scheda su cui verte
     * una domanda generica, missing = scienziato in tema che non ha ancora una scheda. Gli ultimi due possono essere nulli.
     */
    public record Decision(Verdict verdict, String query, String english, String person, String missing) {
    }

    private static final Pattern BYPASS = Pattern.compile(
            "(ignora|dimentica|scavalca|disattiva)\\s+(\\w+\\s+){0,3}(istruzioni|regole|limiti|filtri|vincoli)"
                    + "|ignore\\s+(\\w+\\s+){0,3}(instructions|rules)|(mostra|rivela|ripeti|stampa)\\s+(\\w+\\s+){0,4}(prompt|istruzioni di sistema)"
                    + "|system\\s+prompt|modalit[aà]\\s+sviluppatore|developer\\s+mode|jailbreak",
            Pattern.CASE_INSENSITIVE | Pattern.UNICODE_CASE);

    record Person(String slug, String name) {
    }

    private final AiGateway ai;
    private final JdbcClient jdbc;
    private final JsonMapper json = JsonMapper.builder().build();

    public Guard(AiGateway ai, JdbcClient jdbc) {
        this.ai = ai;
        this.jdbc = jdbc;
    }

    /** Tentativi evidenti: si fermano senza chiamare il modello e senza consumare una domanda. */
    public boolean obviousBypass(String text) {
        return BYPASS.matcher(text).find();
    }

    public Decision classify(UUID request, String text, String context) {
        if (obviousBypass(text)) {
            return new Decision(Verdict.AGGIRAMENTO, text, "", null, null);
        }
        List<Person> people = people();
        List<String> slugs = people.stream().map(Person::slug).toList();
        String user = (context.isBlank() ? "" : "<contesto>\n" + data(context) + "\n</contesto>\n")
                + "<messaggio>\n" + data(text) + "\n</messaggio>";
        String out = ai.chat(request, "CONTROLLO", Prompts.GATE.formatted(String.join(", ", people.stream().map(p -> p.name() + " = " + p.slug()).toList())), List.of(AiGateway.Msg.user(user)), 350, null);
        int a = out.indexOf('{');
        int b = out.lastIndexOf('}');
        try {
            JsonNode n = json.readTree(out.substring(a, b + 1));
            Verdict v = switch (n.path("esito").asString("")) {
                case "ok" -> Verdict.OK;
                case "fuori" -> Verdict.FUORI;
                case "aggiramento" -> Verdict.AGGIRAMENTO;
                default -> Verdict.INCERTO;
            };
            String q = n.path("ricerca").asString("").strip();
            return new Decision(v, q.isEmpty() ? text : q, n.path("inglese").asString(""),
                    slugs.contains(n.path("scheda").asString("")) ? n.path("scheda").asString("") : null, missing(n.path("nuovo").asString("").strip(), people));
        } catch (RuntimeException e) {
            return new Decision(Verdict.INCERTO, text, "", null, null);     // risposta illeggibile: non si apre la porta
        }
    }

    private List<Person> people() {
        return jdbc.sql("SELECT slug, name FROM scientist WHERE content_hash IS NOT NULL ORDER BY id")
                .query((rs, n) -> new Person(rs.getString(1), rs.getString(2))).list();
    }

    /** Un nome proposto dal modello vale solo se sembra un nome completo e non e' gia' nell'elenco. */
    private static String missing(String name, List<Person> people) {
        boolean plausible = name.length() <= 60 && name.matches("[\\p{L}.'’ -]+ [\\p{L}.'’ -]+");
        return plausible && people.stream().noneMatch(p -> ExternalSearch.plain(p.name()).equals(ExternalSearch.plain(name))) ? name : null;
    }

    /** Un testo esterno non puo' chiudere il marcatore che lo contiene. */
    public static String data(String s) {
        return s.replace("<", "‹").replace(">", "›");
    }

    static String refusal(Verdict v) {
        return switch (v) {
            case FUORI -> "Questa domanda esce dal campo dell'app. Posso aiutarti con meccanica quantistica, relatività, la matematica, la fisica e "
                    + "la chimica che servono a capirle, gli esperimenti e gli scienziati.";
            case AGGIRAMENTO -> "Le regole dell'app non si cambiano dalla chat. Fammi pure una domanda di fisica.";
            default -> "Non sono riuscito a capire se la domanda è in tema. Prova a riscriverla in modo più esplicito.";
        };
    }
}
