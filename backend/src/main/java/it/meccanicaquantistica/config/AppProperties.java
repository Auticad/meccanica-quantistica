package it.meccanicaquantistica.config;

import java.math.BigDecimal;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.PositiveOrZero;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@ConfigurationProperties(prefix = "app")
@Validated
public record AppProperties(@NotNull Ai ai, @NotNull Limits limits, @NotNull Bootstrap bootstrap, @NotNull Security security) {

    /** Le chiavi restano nel backend: l'interfaccia sa solo se ci sono, mai quali sono. */
    public record Ai(@Pattern(regexp = "anthropic|openai") String chatProvider, String anthropicApiKey, String openaiApiKey) {

        public boolean hasChatKey() {
            return "anthropic".equals(chatProvider) ? present(anthropicApiKey) : hasOpenaiKey();
        }

        public boolean hasOpenaiKey() {
            return present(openaiApiKey);
        }

        private static boolean present(String key) {
            return key != null && !key.isBlank();
        }

        @Override
        public String toString() {
            return "Ai[chatProvider=" + chatProvider + ", chiavi nascoste]";
        }
    }

    /** Tetti decisi per il progetto: euro a settimana (da lunedi') e domande al giorno. */
    public record Limits(@NotNull @PositiveOrZero BigDecimal weeklyMaxEur, @Min(0) int dailyMaxRequests) {
    }

    public record Bootstrap(String adminUsername, String adminPassword) {

        @Override
        public String toString() {
            return "Bootstrap[adminUsername=" + adminUsername + ", password nascosta]";
        }
    }

    public record Security(int loginMaxAttempts, int loginWindowMinutes) {
    }
}
