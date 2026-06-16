package com.meridiancrest.booking.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
class OpenApiConfig {

    @Bean
    OpenAPI bookingServiceOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Meridian Crest — Booking Service API")
                        .version("1.0.0")
                        .description("Reservation orchestrator including the Conditional User Interception matrix.")
                        .contact(new Contact().name("Meridian Crest Engineering")
                                              .email("okaforrichard76@gmail.com")))
                .servers(List.of(
                        new Server().url("http://localhost:8080").description("Gateway"),
                        new Server().url("http://localhost:8083").description("Direct (dev only)")
                ));
    }
}
