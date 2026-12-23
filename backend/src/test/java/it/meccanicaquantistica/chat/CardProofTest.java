package it.meccanicaquantistica.chat;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;

import it.meccanicaquantistica.external.ExternalSearch;
import org.junit.jupiter.api.Test;

class CardProofTest {

    static final List<ExternalSearch.Found> PAGES = List.of(
            new ExternalSearch.Found("A", "it.wikipedia.org", "https://it.wikipedia.org/wiki/A", "Nacque a Vienna. Studiò a lungo la radioattività con un collega chimico a Berlino, fino alla fuga in Svezia."),
            // la scoperta sta molto oltre l'inizio, come nelle voci inglesi lunghe
            new ExternalSearch.Found("A", "en.wikipedia.org", "https://en.wikipedia.org/wiki/A", "Intro. ".repeat(6000) + "In 1939 they explained how the uranium nucleus could split into two smaller nuclei, releasing energy."));

    @Test
    void trovaLaProvaAncheLontanoDallInizioEIndicaLaVoceGiusta() {
        assertThat(CardGenerator.proof("they explained how the uranium nucleus could split into two smaller nuclei", PAGES)).isEqualTo(2);
        assertThat(CardGenerator.proof("Studio a lungo la «radioattività», con un collega chimico", PAGES)).isEqualTo(1);
    }

    @Test
    void tolleraUnaParolaDiversaMaNonUnaFraseInventata() {
        assertThat(CardGenerator.proof("Studiò a lungo la radioattività con un collega chimico a Berlino, fino alla partenza in Svezia", PAGES)).isEqualTo(1);
        assertThat(CardGenerator.proof("Studiò a lungo la gravità quantistica con un gruppo di matematici a Berlino e poi a Roma", PAGES)).isZero();
        assertThat(CardGenerator.proof("Nacque a Vienna", PAGES)).as("troppo corta per provare qualcosa").isZero();
    }
}
