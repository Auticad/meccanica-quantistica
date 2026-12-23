package it.meccanicaquantistica;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class MeccanicaQuantisticaApplication {

    public static void main(String[] args) {
        SpringApplication.run(MeccanicaQuantisticaApplication.class, args);
    }
}
