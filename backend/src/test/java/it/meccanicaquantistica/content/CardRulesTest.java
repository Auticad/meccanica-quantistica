package it.meccanicaquantistica.content;

import static org.assertj.core.api.Assertions.assertThatCode;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.util.List;
import java.util.Set;

import org.junit.jupiter.api.Test;

/** Le regole che fermano l'avvio quando una scheda e' incompleta. */
class CardRulesTest {

    static final List<String> SOURCE = List.of("a");
    static final Card.Excerpt EXCERPT = new Card.Excerpt("p. 1", "tedesco", "x", "y", "z", "a");

    static Card card(List<String> sources, List<Card.Excerpt> excerpts, String lab, int exercises) {
        var sections = List.of("VITA", "CONTRIBUTO", "DISCUSSIONE").stream()
                .map(k -> new Card.Section(k, k, "testo", lab, sources)).toList();
        var x = new Card.Exercise("t", "d", "r", null);
        return new Card("x", 1930, "evento", List.of("a", "b", "c"), "1900", "1980", "Roma", null, sections, List.of(new Card.Work("o", null, "1930", "s", SOURCE)),
                excerpts, null, java.util.Collections.nCopies(exercises, x));
    }

    static void check(Card c, boolean rightsProtected) {
        ContentImporter.validate("x.yml", c, rightsProtected, Set.of("a"));
    }

    @Test
    void schedaCompletaAccettata() {
        assertThatCode(() -> check(card(SOURCE, null, "/dirac/energie", 2), true)).doesNotThrowAnyException();
        assertThatCode(() -> check(card(SOURCE, List.of(EXCERPT), null, 2), false)).doesNotThrowAnyException();
    }

    @Test
    void schedaIncompletaRifiutata() {
        assertThatThrownBy(() -> check(card(List.of(), null, null, 2), false)).hasMessageContaining("non ha una fonte");
        assertThatThrownBy(() -> check(card(List.of("b"), null, null, 2), false)).hasMessageContaining("fonte sconosciuta");
        assertThatThrownBy(() -> check(card(SOURCE, List.of(EXCERPT), null, 2), true)).hasMessageContaining("niente estratti");
        assertThatThrownBy(() -> check(card(SOURCE, null, "https://altrove", 2), false)).hasMessageContaining("laboratorio");
        assertThatThrownBy(() -> check(card(SOURCE, null, null, 1), false)).hasMessageContaining("due esercizi");
    }
}
