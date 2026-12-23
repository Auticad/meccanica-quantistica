package it.meccanicaquantistica.search;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.UUID;

import it.meccanicaquantistica.ai.AiGateway;
import it.meccanicaquantistica.content.Card;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.json.JsonMapper;

/**
 * Ricerca ibrida: significato (embedding, distanza coseno) e parole (testo completo in italiano), fuse per posizione
 * con Reciprocal Rank Fusion. Senza chiave OpenAI resta la sola ricerca per parole.
 */
@Service
public class SearchService {

    /** similarity e' nulla quando il brano e' stato trovato solo con le parole. */
    public record Hit(long id, String key, String kind, String node, String heading, String body, List<Card.Source> sources,
                      String link, String lab, Double similarity) {
    }

    /** Ogni parola pesa quanto e' rara nella base: "energia" conta poco, "teletrasporto" molto. PostgreSQL da solo non lo fa. */
    private static final String WORDS = """
            lex AS (SELECT quote_literal(x)::tsquery AS q FROM unnest(tsvector_to_array(to_tsvector('italian', :text))) x),
            weighted AS (SELECT q, ln((SELECT count(*) FROM passage)::float8 / df) AS idf
                         FROM (SELECT q, (SELECT count(*) FROM passage p WHERE p.tsv @@ lex.q) AS df FROM lex) d WHERE df > 0),
            w AS (SELECT p.id, row_number() OVER (ORDER BY sum(g.idf * (1 + ts_rank(p.tsv, g.q))) DESC, p.id) AS pos
                  FROM passage p JOIN weighted g ON p.tsv @@ g.q GROUP BY p.id ORDER BY 2 LIMIT 30)
            """;

    private static final JsonMapper JSON = JsonMapper.builder().build();

    private final JdbcClient jdbc;
    private final AiGateway ai;

    public SearchService(JdbcClient jdbc, AiGateway ai) {
        this.jdbc = jdbc;
        this.ai = ai;
    }

    public boolean semantic() {
        return ai.canEmbed() && jdbc.sql("SELECT EXISTS (SELECT 1 FROM passage WHERE embedding IS NOT NULL)").query(Boolean.class).single();
    }

    public List<Hit> search(UUID request, String text, int k) {
        return semantic() ? search(text, ai.embed(request, List.of(text)).getFirst(), k) : search(text, (float[]) null, k);
    }

    /** Brani della scheda di una persona: profilo, poi idee, discussione e vita. */
    public List<Hit> person(String slug, int k) {
        return jdbc.sql("""
                        SELECT *, NULL::float8 AS similarity FROM passage WHERE node = 'scienziato:' || ? AND kind = 'SCHEDA'
                        ORDER BY key NOT LIKE '%/profilo', link LIKE '%vista=vita', link LIKE '%vista=discussione', id LIMIT ?""")
                .params(slug, k).query(SearchService::hit).list();
    }

    /** Solo parole: immediata e gratuita, per la pagina Cerca. */
    public List<Hit> words(String text, int k) {
        return search(text, (float[]) null, k);
    }

    List<Hit> search(String text, float[] vector, int k) {
        String sql = vector == null ? "WITH " + WORDS + """
                SELECT p.*, NULL::float8 AS similarity FROM w JOIN passage p ON p.id = w.id ORDER BY w.pos LIMIT :k"""
                : "WITH " + WORDS + """
                , v AS (SELECT id, 1 - (embedding <=> :vector::vector) AS similarity,
                               row_number() OVER (ORDER BY embedding <=> :vector::vector) AS pos
                        FROM passage WHERE embedding IS NOT NULL ORDER BY embedding <=> :vector::vector LIMIT 30)
                SELECT p.*, v.similarity FROM passage p LEFT JOIN w ON w.id = p.id LEFT JOIN v ON v.id = p.id
                WHERE w.id IS NOT NULL OR v.id IS NOT NULL
                ORDER BY coalesce(1.0 / (60 + v.pos), 0) + coalesce(0.5 / (60 + w.pos), 0) DESC, p.id LIMIT :k""";
        var q = jdbc.sql(sql).param("text", text).param("k", k);
        if (vector != null) {
            q = q.param("vector", Vectors.literal(vector));
        }
        return q.query(SearchService::hit).list();
    }

    private static Hit hit(ResultSet rs, int n) throws SQLException {
        return new Hit(rs.getLong("id"), rs.getString("key"), rs.getString("kind"), rs.getString("node"),
                rs.getString("heading"), rs.getString("body"), JSON.readValue(rs.getString("sources"), new TypeReference<List<Card.Source>>() {
                }), rs.getString("link"), rs.getString("lab"),
                (Double) rs.getObject("similarity"));
    }
}
