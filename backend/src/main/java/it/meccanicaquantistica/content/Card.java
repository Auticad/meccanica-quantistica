package it.meccanicaquantistica.content;

import java.util.List;

/**
 * Contenuto di una scheda, uguale nel file YAML e nella risposta dell'API.
 * year ed event sono il momento chiave per la linea del tempo, concepts le parole con cui la ricerca la trova.
 */
public record Card(String slug, Integer year, String event, List<String> concepts, String born, String death, String places, String nobel, List<Section> sections,
                   List<Work> works, List<Excerpt> excerpts, List<Relation> relations, List<Exercise> exercises) {

    /** lab = percorso di un laboratorio dell'app, facoltativo. Il testo ammette formule LaTeX tra $. */
    public record Section(String kind, String title, String body, String lab, List<String> sources) {
    }

    public record Work(String title, String originalTitle, String dating, String summary, List<String> sources) {
    }

    public record Excerpt(String locus, String lang, String original, String translation, String translator,
                          String source) {
    }

    /** toName e' vuoto nel file YAML e viene riempito dall'API. */
    public record Relation(String to, String toName, String kind, String description, List<String> sources) {
    }

    public record Exercise(String title, String question, String answer, String lab) {
    }

    /** Per i brani presi dalle pagine dell'app contano solo titolo, autore e indirizzo. */
    public record Source(String key, String title, String author, String url, String license, String accessed) {
    }
}
