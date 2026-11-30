package com.travulaa.configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

/**
 * OpenAPI Configuration
 * Configures OpenAPI 3.0 documentation (Swagger UI disabled)
 * 
 * Access OpenAPI JSON spec at: http://localhost:8080/api/v3/api-docs
 * Access OpenAPI YAML spec at: http://localhost:8080/api/v3/api-docs.yaml
 */
@Configuration
public class OpenApiConfig {
    
    @Bean
    public OpenAPI travulaaOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Travulaa API")
                        .description("Travel Booking Platform REST API - OpenAPI 3.0 Specification\n\n" +
                                "This API allows you to:\n" +
                                "- Browse and search travel packages\n" +
                                "- View trip details and destinations\n" +
                                "- Make bookings (coming soon)\n" +
                                "- Manage user profiles (coming soon)\n\n" +
                                "**Note:** Swagger UI is disabled. Use the raw OpenAPI specification " +
                                "with tools like Postman, Insomnia, or curl.")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Travulaa Team")
                                .email("support@travulaa.com")
                                .url("https://travulaa.com"))
                        .license(new License()
                                .name("MIT License")
                                .url("https://opensource.org/licenses/MIT")))
                .servers(List.of(
                        new Server()
                                .url("http://localhost:8080/api")
                                .description("Local Development Server"),
                        new Server()
                                .url("https://api.travulaa.com")
                                .description("Production Server (when deployed)")
                ));
    }
}

