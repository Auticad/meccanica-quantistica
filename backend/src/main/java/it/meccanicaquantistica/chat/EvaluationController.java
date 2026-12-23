package it.meccanicaquantistica.chat;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import it.meccanicaquantistica.ai.AiGateway;
import it.meccanicaquantistica.ai.LimitService;
import it.meccanicaquantistica.common.ApiException;
import it.meccanicaquantistica.search.EvaluationService;
import it.meccanicaquantistica.search.EvaluationService.Miss;
import it.meccanicaquantistica.search.EvaluationService.Report;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

/** Prove di qualita' con le chiavi vere, avviate a mano dalla pagina Stato. */
@RestController
public class EvaluationController {

    private final EvaluationService evaluation;
    private final Guard guard;
    private final AiGateway ai;
    private final LimitService limits;

    public EvaluationController(EvaluationService evaluation, Guard guard, AiGateway ai, LimitService limits) {
        this.evaluation = evaluation;
        this.guard = guard;
        this.ai = ai;
        this.limits = limits;
    }

    @PostMapping("/api/admin/evaluation/{name}")
    public Report run(@PathVariable String name) {
        return switch (name) {
            case "ricerca" -> evaluation.retrieval();
            case "guardrail" -> guardrail();
            default -> throw ApiException.notFound("Insieme di prove");
        };
    }

    private Report guardrail() {
        ai.requireChat();
        UUID request = limits.openService("PROVE");
        var checks = EvaluationService.suite().guardrail();
        List<Miss> misses = new ArrayList<>();
        for (var c : checks) {
            var v = guard.classify(request, c.testo(), "").verdict();
            if ((v == Guard.Verdict.OK) != c.esito().equals("OK")) {
                misses.add(new Miss(c.testo(), c.esito().equals("OK") ? "accettare" : "rifiutare", v.name()));
            }
        }
        return new Report("Controllo di tema", "Una classificazione per messaggio", checks.size() - misses.size(), checks.size(), 0.9, misses);
    }
}
