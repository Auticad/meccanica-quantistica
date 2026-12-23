package it.meccanicaquantistica.search;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.ArrayList;
import java.util.HexFormat;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.locks.ReentrantLock;

import it.meccanicaquantistica.ai.AiGateway;
import it.meccanicaquantistica.ai.LimitService;
import it.meccanicaquantistica.common.ApiException;
import it.meccanicaquantistica.config.AppProperties;
import it.meccanicaquantistica.content.Card;
import it.meccanicaquantistica.content.Sources;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.json.JsonMapper;

/**
 * Tiene i brani della ricerca allineati a schede e pagine dell'app. Calcola l'embedding solo dei brani nuovi o cambiati.
 * Ogni parte breve (una sezione, un'opera, una formula) e' un brano, senza tagli a meta' frase.
 */
@Service
public class PassageIndexer {

    private static final Logger log = LoggerFactory.getLogger(PassageIndexer.class);
    private static final int BATCH = 64;
    private static final Map<String, String> TABS = Map.of("VITA", "vita", "CONTRIBUTO", "contributi", "DISCUSSIONE", "discussione");
    private static final JsonMapper JSON = JsonMapper.builder().build();

    record Passage(String key, String kind, String node, String heading, String body, List<Card.Source> sources, String link, String lab) {
        String hash() {
            return sha256(heading + "\n" + body + "\n" + sources + "\n" + link + "\n" + lab);
        }
    }

    private final JdbcClient jdbc;
    private final AiGateway ai;
    private final LimitService limits;
    private final AppProperties props;
    private final Sources sources;
    private final ReentrantLock lock = new ReentrantLock();

    public PassageIndexer(JdbcClient jdbc, AiGateway ai, LimitService limits, AppProperties props, Sources sources) {
        this.jdbc = jdbc;
        this.ai = ai;
        this.limits = limits;
        this.props = props;
        this.sources = sources;
    }

    /** A contenuti importati, dopo l'avvio. */
    @EventListener(ApplicationReadyEvent.class)
    void started() {
        syncLater();
    }

    /** In un altro thread: chi avvia o crea una scheda non aspetta OpenAI. */
    public void syncLater() {
        Thread.ofVirtual().name("indice").start(() -> {
            try {
                sync();
            } catch (RuntimeException e) {
                log.warn("Indice non aggiornato: {}", e.getMessage());
            }
        });
    }

    public void sync() {
        lock.lock();
        try {
            Map<String, Passage> wanted = new LinkedHashMap<>();
            collect().forEach(p -> wanted.put(p.key(), p));
            jdbc.sql("DELETE FROM passage WHERE NOT key = ANY (?)").param(wanted.keySet().toArray(String[]::new)).update();
            for (Passage p : wanted.values()) {
                jdbc.sql("""
                                INSERT INTO passage (key, kind, node, heading, body, sources, link, lab, hash)
                                VALUES (?, ?, ?, ?, ?, ?::jsonb, ?, ?, ?)
                                ON CONFLICT (key) DO UPDATE SET kind = excluded.kind, node = excluded.node, heading = excluded.heading,
                                    body = excluded.body, sources = excluded.sources, link = excluded.link, lab = excluded.lab,
                                    hash = excluded.hash, embedding = NULL, model = NULL
                                WHERE passage.hash <> excluded.hash""")
                        .param(p.key()).param(p.kind()).param(p.node()).param(p.heading()).param(p.body())
                        .param(JSON.writeValueAsString(p.sources())).param(p.link()).param(p.lab()).param(p.hash()).update();
            }
            embedMissing();
        } finally {
            lock.unlock();
        }
    }

    private void embedMissing() {
        if (!ai.canEmbed()) {
            return;
        }
        String model = props.ai().embeddingModel();
        UUID request = null;
        int done = 0;
        while (true) {
            record Row(long id, String text) {
            }
            List<Row> rows = jdbc.sql("SELECT id, heading, body FROM passage WHERE embedding IS NULL OR model <> ? ORDER BY id LIMIT " + BATCH)
                    .param(model).query((rs, n) -> new Row(rs.getLong("id"), rs.getString("heading") + "\n" + rs.getString("body"))).list();
            if (rows.isEmpty()) {
                break;
            }
            request = request == null ? limits.openService("INDICE") : request;
            List<float[]> vectors;
            try {
                vectors = ai.embed(request, rows.stream().map(Row::text).toList());
            } catch (ApiException e) {
                log.warn("Embedding rimandati: {}", e.getMessage());
                return;
            }
            for (int i = 0; i < rows.size(); i++) {
                jdbc.sql("UPDATE passage SET embedding = ?::vector, model = ? WHERE id = ?")
                        .params(Vectors.literal(vectors.get(i)), model, rows.get(i).id()).update();
            }
            done += rows.size();
        }
        if (done > 0) {
            log.info("Embedding calcolati per {} brani", done);
        }
    }

    private List<Passage> collect() {
        List<Passage> out = new ArrayList<>(pages());
        out.addAll(jdbc.sql("""
                        SELECT s.*, (SELECT x.source_keys FROM section x WHERE x.scientist_id = s.id ORDER BY x.position LIMIT 1) AS keys
                        FROM scientist s WHERE s.content_hash IS NOT NULL ORDER BY s.id""")
                .query((rs, n) -> new Passage(card(rs) + "/profilo", "SCHEDA", "scienziato:" + rs.getString("slug"), rs.getString("name") + ", profilo",
                        rs.getString("thesis") + "\nMomento chiave, " + rs.getInt("year") + ": " + rs.getString("event")
                                + ".\nNascita: " + rs.getString("born") + ". Morte: " + rs.getString("death") + ". Luoghi: " + rs.getString("places") + "."
                                + (rs.getString("nobel") == null ? "" : "\nPremio Nobel: " + rs.getString("nobel") + ".")
                                + "\nTemi: " + String.join(", ", Sources.strings(rs.getArray("concepts"))) + ".",
                        sources.of(Sources.strings(rs.getArray("keys"))), "/" + card(rs), null)).list());
        out.addAll(jdbc.sql("""
                        SELECT p.slug, p.name, s.* FROM section s JOIN scientist p ON p.id = s.scientist_id ORDER BY p.id, s.position""")
                .query((rs, n) -> new Passage(card(rs) + "/sezione/" + rs.getInt("position"), "SCHEDA", "scienziato:" + rs.getString("slug"),
                        rs.getString("name") + ": " + rs.getString("title"), rs.getString("body"), sources.of(Sources.strings(rs.getArray("source_keys"))),
                        "/" + card(rs) + "?vista=" + TABS.get(rs.getString("kind")), rs.getString("lab"))).list());
        out.addAll(jdbc.sql("""
                        SELECT p.slug, p.name, w.* FROM work w JOIN scientist p ON p.id = w.scientist_id ORDER BY p.id, w.position""")
                .query((rs, n) -> new Passage(card(rs) + "/opera/" + rs.getInt("position"), "OPERA", "scienziato:" + rs.getString("slug"),
                        rs.getString("name") + ", opera: " + rs.getString("title") + " (" + rs.getString("dating") + ")", rs.getString("summary"),
                        sources.of(Sources.strings(rs.getArray("source_keys"))), "/" + card(rs) + "?vista=opere", null)).list());
        out.addAll(jdbc.sql("""
                        SELECT p.slug, p.name, e.* FROM excerpt e JOIN scientist p ON p.id = e.scientist_id ORDER BY p.id, e.position""")
                .query((rs, n) -> new Passage(card(rs) + "/brano/" + rs.getInt("position"), "BRANO", "scienziato:" + rs.getString("slug"),
                        rs.getString("name") + ", brano: " + rs.getString("locus"), "«" + rs.getString("translation") + "»",
                        sources.of(List.of(rs.getString("source_key"))), "/" + card(rs) + "?vista=opere", null)).list());
        out.addAll(jdbc.sql("""
                        SELECT p.slug, p.name, x.*, (SELECT s.source_keys FROM section s WHERE s.scientist_id = p.id ORDER BY s.position LIMIT 1) AS keys
                        FROM exercise x JOIN scientist p ON p.id = x.scientist_id ORDER BY p.id, x.position""")
                .query((rs, n) -> new Passage(card(rs) + "/esercizio/" + rs.getInt("position"), "ESERCIZIO", "scienziato:" + rs.getString("slug"),
                        rs.getString("name") + ", esercizio svolto: " + rs.getString("title"),
                        rs.getString("question") + "\n\nSoluzione. " + rs.getString("answer"), sources.of(Sources.strings(rs.getArray("keys"))),
                        "/" + card(rs) + "?vista=esercizi", rs.getString("lab"))).list());
        out.addAll(jdbc.sql("""
                        SELECT a.slug, a.name, b.name AS other, b.slug AS other_slug, r.kind, r.description, r.source_keys
                        FROM relation r JOIN scientist a ON a.id = r.from_id JOIN scientist b ON b.id = r.to_id ORDER BY r.id""")
                .query((rs, n) -> new Passage(card(rs) + "/legame/" + rs.getString("other_slug") + "/" + rs.getString("kind"), "LEGAME",
                        "scienziato:" + rs.getString("slug"), rs.getString("name") + " e " + rs.getString("other"), rs.getString("description"),
                        sources.of(Sources.strings(rs.getArray("source_keys"))), "/" + card(rs) + "?vista=legami", null)).list());
        return out;
    }

    private static String card(java.sql.ResultSet rs) throws java.sql.SQLException {
        return "scienziati/" + rs.getString("slug");
    }

    /** Teoria, esperimenti, formule e fondamenti: scritti nell'interfaccia, esportati con "npm run indice". */
    static List<Passage> pages() {
        try (InputStream in = new ClassPathResource("content/pagine.json").getInputStream()) {
            return JSON.readValue(in, new TypeReference<List<Passage>>() {
            });
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    static String sha256(String text) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(text.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }
}
