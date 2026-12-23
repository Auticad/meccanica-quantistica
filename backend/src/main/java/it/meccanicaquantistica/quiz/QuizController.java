package it.meccanicaquantistica.quiz;

import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import it.meccanicaquantistica.common.ApiException;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.yaml.snakeyaml.LoaderOptions;
import org.yaml.snakeyaml.Yaml;
import org.yaml.snakeyaml.constructor.SafeConstructor;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

/** Quiz di autovalutazione. Domande dal file, risposte nel database; pescaggio e correzione avvengono nella pagina. */
@RestController
public class QuizController {

    /** options: la prima e' quella giusta, la pagina le mescola. node: brano che contiene la spiegazione e la fonte. */
    public record Question(String id, String area, String question, List<String> options, String explanation, String node, String lab) {
    }

    public record Cited(String title, String author, String url) {
    }

    /** last = ultimo esito, nullo se la domanda non e' mai stata vista. */
    public record Item(String id, String area, String question, List<String> options, String explanation, String lab,
                       String link, List<Cited> sources, Boolean last) {
    }

    public record Attempt(boolean correct) {
    }

    private static final JsonMapper JSON = JsonMapper.builder().build();

    private final JdbcClient jdbc;
    private final List<Question> questions = questions();

    public QuizController(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    static List<Question> questions() {
        try (InputStream in = new ClassPathResource("content/quiz.yml").getInputStream()) {
            List<Object> tree = new Yaml(new SafeConstructor(new LoaderOptions())).load(in);
            return JSON.convertValue(tree, new TypeReference<List<Question>>() {
            });
        } catch (IOException e) {
            throw new java.io.UncheckedIOException(e);
        }
    }

    @GetMapping("/api/quiz")
    public List<Item> all() {
        Map<String, Boolean> last = new HashMap<>();
        jdbc.sql("SELECT DISTINCT ON (question_id) question_id, correct FROM quiz_attempt ORDER BY question_id, id DESC")
                .query((rs, n) -> last.put(rs.getString(1), rs.getBoolean(2))).list();
        record Place(String link, List<Cited> sources) {
        }
        Map<String, Place> places = new HashMap<>();
        jdbc.sql("SELECT DISTINCT ON (node) node, link, sources FROM passage WHERE sources <> '[]' ORDER BY node, id")
                .query((rs, n) -> places.put(rs.getString(1), new Place(rs.getString(2), cited(JSON.readTree(rs.getString(3)))))).list();
        return questions.stream().map(q -> {
            Place p = places.getOrDefault(q.node(), new Place(null, List.of()));
            return new Item(q.id(), q.area(), q.question(), q.options(), q.explanation(), q.lab(), p.link(), p.sources(), last.get(q.id()));
        }).toList();
    }

    private static List<Cited> cited(JsonNode sources) {
        return sources.valueStream().map(s -> new Cited(s.path("title").asString(""), s.path("author").asString(""), s.path("url").asString(""))).toList();
    }

    @PostMapping("/api/quiz/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void answer(@PathVariable String id, @RequestBody Attempt a) {
        if (questions.stream().noneMatch(q -> q.id().equals(id))) {
            throw ApiException.notFound("Quesito");
        }
        jdbc.sql("INSERT INTO quiz_attempt (question_id, correct) VALUES (?, ?)").params(id, a.correct()).update();
    }

    @DeleteMapping("/api/quiz")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void reset() {
        jdbc.sql("DELETE FROM quiz_attempt").update();
    }
}
