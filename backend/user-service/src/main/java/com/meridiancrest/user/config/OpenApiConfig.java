package com.meridiancrest.user.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

/**
 * Swagger UI lives at <code>/swagger-ui.html</code>; raw spec at
 * <code>/v3/api-docs</code>.  Reachable through the gateway at
 * <code>http://localhost:8080/users/v3/api-docs</code> after the route
 * is registered in gateway-service.
 */
@Configuration
class OpenApiConfig {

    @Bean
    OpenAPI userServiceOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Meridian Crest — User Service API")
                        .version("1.0.0")
                        .description("Authentication, identity, and the Conditional User Interception matrix.")
                        .contact(new Contact().name("Meridian Crest Engineering")
                                              .email("okaforrichard76@gmail.com"))
                        .license(new License().name("Proprietary")))
                .servers(List.of(
                        new Server().url("http://localhost:8080").description("Gateway"),
                        new Server().url("http://localhost:8081").description("Direct (dev only)")
                ));
    }
}
