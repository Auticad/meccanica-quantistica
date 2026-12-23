package it.meccanicaquantistica.chat;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import it.meccanicaquantistica.ai.AiGateway;
import it.meccanicaquantistica.ai.AiGateway.Msg;
import it.meccanicaquantistica.ai.LimitService;
import it.meccanicaquantistica.common.ApiException;
import it.meccanicaquantistica.content.Card;
import it.meccanicaquantistica.external.ExternalSearch;
import it.meccanicaquantistica.search.SearchService;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import tools.jackson.databind.json.JsonMapper;

/**
 * Percorso di una domanda: controllo, ricerca nella base, risposta con fonti, ed eventuale ricerca sui siti ammessi.
 * Ogni chiamata passa da AiGateway, che verifica prima i tetti di consumo.
 */
@Service
public class ChatService {

    static final int MAX_QUESTION = 2000;
    private static final int TOP_K = 7;
    /** Una formula si copia com'e': [0, 1] dentro $...$ e' un intervallo, non una citazione. */
    private static final Pattern MATH_OR_CITE = Pattern.compile("\\$\\$.+?\\$\\$|\\$[^$\\n]+\\$|\\[(\\d{1,2}(?:\\s*,\\s*\\d{1,2})*)]", Pattern.DOTALL);

    /** full = risposta con formule e passaggi; altrimenti prevale l'intuizione. */
    public record Ask(UUID conversation, String text, Boolean full) {
    }

    /** n = numero usato nel testo; similarity vale solo per i brani trovati per significato. */
    public record Ref(int n, String kind, String heading, String text, String link, String lab, Double similarity, List<Card.Source> sources) {
    }

    public record Reply(long id, UUID conversation, String title, String body, List<Ref> sources, String note, String person, String personName, String missing, boolean refused,
                        LimitService.Consumption consumption) {
    }

    /** Destinatario degli eventi: la richiesta web oppure un test. */
    public interface Sink {
        void send(String event, Object data);
    }

    private final JdbcClient jdbc;
    private final AiGateway ai;
    private final LimitService limits;
    private final Guard guard;
    private final SearchService search;
    private final ExternalSearch external;
    private final JsonMapper json = JsonMapper.builder().build();

    public ChatService(JdbcClient jdbc, AiGateway ai, LimitService limits, Guard guard, SearchService search, ExternalSearch external) {
        this.jdbc = jdbc;
        this.ai = ai;
        this.limits = limits;
        this.guard = guard;
        this.search = search;
        this.external = external;
    }

    public void answer(Ask in, Sink sink) {
        String text = in.text() == null ? "" : in.text().strip();
        if (text.isEmpty() || text.length() > MAX_QUESTION) {
            throw ApiException.badRequest(text.isEmpty() ? "Scrivi una domanda." : "La domanda supera i 2.000 caratteri.");
        }
        if (in.conversation() != null && jdbc.sql("SELECT 1 FROM conversation WHERE id = ?").param(in.conversation()).query(Integer.class).optional().isEmpty()) {
            throw ApiException.notFound("Conversazione");
        }
        if (guard.obviousBypass(text)) {
            refuse(in, Guard.Verdict.AGGIRAMENTO, sink);
            return;
        }
        ai.requireChat();
        UUID request = limits.open("DOMANDA");

        sink.send("stato", "Controllo la domanda");
        List<Msg> history = history(in.conversation());
        Guard.Decision d = guard.classify(request, text, history.isEmpty() ? "" : cut(history.getLast().text(), 700));
        if (d.verdict() != Guard.Verdict.OK) {
            refuse(in, d.verdict(), sink);
            return;
        }

        sink.send("stato", "Cerco nella base");
        List<SearchService.Hit> hits = d.person() == null ? search.search(request, d.query(), TOP_K) : search.person(d.person(), TOP_K);
        List<Ref> refs = new ArrayList<>();
        for (var h : hits) {
            refs.add(new Ref(refs.size() + 1, h.kind(), h.heading(), h.body(), h.link(), h.lab(), h.similarity(), h.sources()));
        }
        boolean full = Boolean.TRUE.equals(in.full());
        String system = d.person() != null ? Prompts.PERSON : full ? Prompts.FULL : Prompts.SIMPLE;
        Set<String> notes = new LinkedHashSet<>();
        String personName = d.person() == null ? null : jdbc.sql("SELECT name FROM scientist WHERE slug = ?").param(d.person()).query(String.class).single();
        if (personName != null && !(" " + ExternalSearch.plain(text) + " ").contains(" " + ExternalSearch.plain(personName).replaceFirst(".* ", "") + " ")) {
            notes.add("Ho inteso " + personName + ".");
        }
        sink.send("stato", "Scrivo la risposta");
        String out = write(request, system, full, history, text, refs, sink);

        if (out.contains(Prompts.MISSING)) {
            List<ExternalSearch.Found> found = List.of();
            if (external.enabled()) {
                sink.send("stato", "La base non basta: cerco sui siti ammessi");
                List<String> pages = hits.stream().flatMap(h -> h.sources().stream()).map(Card.Source::url)
                        .filter(u -> u != null && (u.contains("plato.stanford.edu") || u.contains("iep.utm.edu"))).distinct().limit(2).toList();
                found = external.search(d.query(), d.english(), pages);
            }
            for (var f : found) {
                refs.add(new Ref(refs.size() + 1, "SITO", f.title() + " (" + f.site() + ")", f.text(), f.url(), null, null, List.of()));
            }
            if (found.isEmpty()) {
                out = "TITOLO: Non ho abbastanza elementi\n## In breve\nNella base non ci sono informazioni sufficienti per rispondere in modo affidabile"
                        + (external.enabled() ? ", e sui siti ammessi non ho trovato nulla di pertinente." : ".")
                        + " Prova a nominare un fenomeno, una formula o uno scienziato preciso.";
                notes.add("Nessuna fonte usata.");
            } else {
                notes.add("Risposta basata anche su siti esterni ammessi: controlla le fonti di tipo Sito.");
                sink.send("stato", "Scrivo la risposta");
                out = write(request, Prompts.partial(system), full, history, text, refs, sink).replace(Prompts.MISSING, "").strip();
            }
        }

        String title = text.length() > 90 ? text.substring(0, 87) + "…" : text;
        String body = out.strip();
        if (body.startsWith("TITOLO:")) {
            int nl = body.indexOf('\n');
            title = body.substring(7, nl < 0 ? body.length() : nl).replace("*", "").strip();
            body = nl < 0 ? "" : body.substring(nl + 1).strip();
        }
        Set<Integer> cited = new HashSet<>();
        body = checkCitations(body, refs.size(), cited);
        if (cited.isEmpty() && !refs.isEmpty() && !notes.contains("Nessuna fonte usata.")) {
            notes.add("Questa risposta non cita fonti: prendila come spunto, non come informazione verificata.");
        }
        List<Ref> used = refs.stream().filter(r -> cited.contains(r.n())).toList();
        String note = notes.isEmpty() ? null : String.join(" ", notes);

        UUID conversation = in.conversation();
        if (conversation == null) {
            conversation = jdbc.sql("INSERT INTO conversation (title) VALUES (?) RETURNING id").param(cut(text, 90)).query(UUID.class).single();
        }
        jdbc.sql("INSERT INTO message (conversation_id, role, body) VALUES (?, 'UTENTE', ?)").params(conversation, text).update();
        long id = jdbc.sql("INSERT INTO message (conversation_id, role, title, body, sources, note, person, missing) VALUES (?, 'APP', ?, ?, ?::jsonb, ?, ?, ?) RETURNING id")
                .param(conversation).param(title).param(body).param(json.writeValueAsString(used)).param(note)
                .param(d.person()).param(d.missing()).query(Long.class).single();
        jdbc.sql("UPDATE conversation SET updated_at = now() WHERE id = ?").param(conversation).update();
        sink.send("fine", new Reply(id, conversation, title, body, used, note, d.person(), personName, d.missing(), false, limits.consumption()));
    }

    private void refuse(Ask in, Guard.Verdict why, Sink sink) {
        sink.send("fine", new Reply(0, in.conversation(), "Fuori tema", Guard.refusal(why), List.of(), null, null, null, null, true, limits.consumption()));
    }

    /** I primi caratteri si trattengono finche' non e' chiaro che non si tratta della sentinella. */
    private String write(UUID request, String system, boolean full, List<Msg> history, String text, List<Ref> refs, Sink sink) {
        StringBuilder user = new StringBuilder("<brani>\n");
        for (Ref r : refs) {
            user.append('[').append(r.n()).append("] ").append(r.kind()).append(" · ").append(Guard.data(r.heading()));
            if (r.lab() != null) {
                user.append(" · laboratorio dell'app: ").append(r.lab());
            }
            user.append('\n').append(r.kind().equals("SITO") ? Guard.data(r.text()) : r.text()).append("\n\n");
        }
        user.append("</brani>\nDOMANDA: ").append(Guard.data(text));
        List<Msg> messages = new ArrayList<>(history);
        messages.add(Msg.user(user.toString()));
        StringBuilder head = new StringBuilder();
        boolean[] open = {false};
        return ai.chat(request, "RISPOSTA", system, messages, full ? 2600 : 1600, delta -> {
            if (open[0]) {
                sink.send("testo", Map.of("t", delta));
                return;
            }
            head.append(delta);
            String h = head.toString().stripLeading();
            if (!Prompts.MISSING.startsWith(h.substring(0, Math.min(h.length(), Prompts.MISSING.length())))) {
                open[0] = true;
                sink.send("testo", Map.of("t", h));
            }
        });
    }

    /** Toglie i numeri che non corrispondono a nessun brano: una citazione inventata non arriva mai a schermo salvata. */
    static String checkCitations(String body, int max, Set<Integer> cited) {
        Matcher m = MATH_OR_CITE.matcher(body);
        StringBuilder out = new StringBuilder();
        while (m.find()) {
            StringBuilder keep = new StringBuilder();
            if (m.group(1) == null) {
                keep.append(m.group());
            } else {
                for (String s : m.group(1).split("\\s*,\\s*")) {
                    int n = Integer.parseInt(s);
                    if (n >= 1 && n <= max) {
                        cited.add(n);
                        keep.append('[').append(n).append(']');
                    }
                }
            }
            m.appendReplacement(out, Matcher.quoteReplacement(keep.toString()));
        }
        return m.appendTail(out).toString();
    }

    private List<Msg> history(UUID conversation) {
        if (conversation == null) {
            return List.of();
        }
        List<Msg> all = jdbc.sql("SELECT role, body FROM message WHERE conversation_id = ? ORDER BY id").param(conversation)
                .query((rs, n) -> new Msg(rs.getString(1).equals("UTENTE") ? "user" : "assistant",
                        cut(rs.getString(2).replaceAll("\\[\\d{1,2}]", ""), 1800))).list();
        return all.size() <= 8 ? all : all.subList(all.size() - 8, all.size());
    }

    private static String cut(String s, int max) {
        return s.length() <= max ? s : s.substring(0, max);
    }
}
