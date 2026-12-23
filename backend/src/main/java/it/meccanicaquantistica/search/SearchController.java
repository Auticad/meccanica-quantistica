package it.meccanicaquantistica.search;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** Ricerca in tutta l'app, solo per parole: nessuna chiamata a pagamento. */
@RestController
public class SearchController {

    public record Result(String kind, String heading, String body, String link) {
    }

    private final SearchService search;

    public SearchController(SearchService search) {
        this.search = search;
    }

    @GetMapping("/api/search")
    public List<Result> search(@RequestParam String q) {
        String text = q.strip();
        return text.isEmpty() || text.length() > 200 ? List.of()
                : search.words(text, 20).stream().map(h -> new Result(h.kind(), h.heading(), h.body(), h.link())).toList();
    }
}
