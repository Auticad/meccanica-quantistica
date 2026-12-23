package it.meccanicaquantistica.scientist;

import java.sql.Array;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

import it.meccanicaquantistica.common.ApiException;
import it.meccanicaquantistica.content.Card;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ScientistController {

    /** rightsProtected = opere ancora protette: solo sintesi originali, nessun estratto. ready = scheda scritta. */
    public record Scientist(String slug, String name, String field, boolean rightsProtected, String thesis, boolean ready,
                            Integer year, String event, List<String> concepts) {
    }

    /** cited = fonti usate nella scheda, nell'ordine in cui compaiono. */
    public record Detail(Scientist scientist, Card card, List<Card.Source> cited) {
    }

    private static final String SELECT = """
            SELECT s.id, s.slug, s.name, f.name AS field, rights_protected(s.died) AS rights_protected, s.thesis,
                   s.content_hash IS NOT NULL AS ready, s.year, s.event, s.concepts, s.born, s.death, s.places, s.nobel
            FROM scientist s JOIN field f ON f.id = s.field_id
            """;

    private final JdbcClient jdbc;

    public ScientistController(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    @GetMapping("/api/scientists")
    public List<Scientist> list() {
        return jdbc.sql(SELECT + "ORDER BY f.id, s.position").query((rs, n) -> scientist(rs)).list();
    }

    @GetMapping("/api/scientists/{slug}")
    public Detail detail(@PathVariable String slug) {
        record Row(int id, Scientist s, String born, String death, String places, String nobel) {
        }
        Row r = jdbc.sql(SELECT + "WHERE s.slug = ?").param(slug)
                .query((rs, n) -> new Row(rs.getInt("id"), scientist(rs), rs.getString("born"), rs.getString("death"),
                        rs.getString("places"), rs.getString("nobel")))
                .optional().orElseThrow(() -> ApiException.notFound("Scienziato"));
        if (!r.s().ready()) {
            return new Detail(r.s(), null, List.of());
        }
        var sections = jdbc.sql("SELECT * FROM section WHERE scientist_id = ? ORDER BY position").param(r.id())
                .query((rs, n) -> new Card.Section(rs.getString("kind"), rs.getString("title"), rs.getString("body"),
                        rs.getString("lab"), strings(rs.getArray("source_keys")))).list();
        var works = jdbc.sql("SELECT * FROM work WHERE scientist_id = ? ORDER BY position").param(r.id())
                .query((rs, n) -> new Card.Work(rs.getString("title"), rs.getString("original_title"),
                        rs.getString("dating"), rs.getString("summary"), strings(rs.getArray("source_keys")))).list();
        var excerpts = jdbc.sql("SELECT * FROM excerpt WHERE scientist_id = ? ORDER BY position").param(r.id())
                .query((rs, n) -> new Card.Excerpt(rs.getString("locus"), rs.getString("lang"), rs.getString("original"),
                        rs.getString("translation"), rs.getString("translator"), rs.getString("source_key"))).list();
        var relations = jdbc.sql("""
                        SELECT x.*, t.slug, t.name FROM relation x JOIN scientist t ON t.id = x.to_id
                        WHERE x.from_id = ? ORDER BY x.id""").param(r.id())
                .query((rs, n) -> new Card.Relation(rs.getString("slug"), rs.getString("name"), rs.getString("kind"),
                        rs.getString("description"), strings(rs.getArray("source_keys")))).list();
        var exercises = jdbc.sql("SELECT * FROM exercise WHERE scientist_id = ? ORDER BY position").param(r.id())
                .query((rs, n) -> new Card.Exercise(rs.getString("title"), rs.getString("question"),
                        rs.getString("answer"), rs.getString("lab"))).list();
        Card card = new Card(slug, r.s().year(), r.s().event(), r.s().concepts(), r.born(), r.death(), r.places(), r.nobel(), sections, works, excerpts, relations, exercises);
        return new Detail(r.s(), card, cited(card));
    }

    private List<Card.Source> cited(Card c) {
        Set<String> keys = new LinkedHashSet<>();
        c.sections().forEach(s -> keys.addAll(s.sources()));
        c.works().forEach(w -> keys.addAll(w.sources()));
        c.excerpts().forEach(e -> keys.add(e.source()));
        c.relations().forEach(x -> keys.addAll(x.sources()));
        return keys.stream().map(k -> jdbc.sql("SELECT * FROM source WHERE key = ?").param(k)
                .query((rs, n) -> new Card.Source(rs.getString("key"), rs.getString("title"), rs.getString("author"),
                        rs.getString("url"), rs.getString("license"), rs.getString("accessed"))).single()).toList();
    }

    private static List<String> strings(Array a) throws SQLException {
        return List.of((String[]) a.getArray());
    }

    private static Scientist scientist(ResultSet rs) throws SQLException {
        return new Scientist(rs.getString("slug"), rs.getString("name"), rs.getString("field"),
                rs.getBoolean("rights_protected"), rs.getString("thesis"), rs.getBoolean("ready"),
                rs.getObject("year", Integer.class), rs.getString("event"), strings(rs.getArray("concepts")));
    }
}
