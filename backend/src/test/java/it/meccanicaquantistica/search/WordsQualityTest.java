package it.meccanicaquantistica.search;

import static org.assertj.core.api.Assertions.assertThat;

import it.meccanicaquantistica.TestDatabase;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

/** Qualita' della ricerca con le sole parole, cioe' senza chiave OpenAI. Il significato si misura dalla pagina Stato. */
@SpringBootTest(properties = {"app.bootstrap.admin-password=prova-admin-123", "app.ai.openai-api-key="})
class WordsQualityTest {

    @DynamicPropertySource
    static void database(DynamicPropertyRegistry r) {
        TestDatabase.register(r);
    }

    @Autowired
    PassageIndexer indexer;
    @Autowired
    EvaluationService evaluation;
    @Autowired
    JdbcClient jdbc;

    @Test
    void leParoleDaSoleTrovanoLaRispostaTraLePrimeCinque() {
        jdbc.sql("UPDATE passage SET embedding = NULL").update();
        indexer.sync();
        var r = evaluation.retrieval();
        System.out.println("RICERCA " + r.method() + ": " + r.passed() + " su " + r.total());
        r.misses().forEach(m -> System.out.println("  MANCA " + m.input() + " | " + m.got()));
        assertThat((double) r.passed() / r.total()).isGreaterThan(0.7);
    }
}
