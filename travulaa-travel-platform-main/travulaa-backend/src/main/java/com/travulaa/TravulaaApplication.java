package com.travulaa;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * Travulaa Application - Travel Booking Platform
 * 
 * Main entry point for the Spring Boot application.
 * Enables JPA auditing, caching, async processing, and scheduling.
 * 
 * @author Travulaa Team
 * @version 1.0.0
 */
@SpringBootApplication
@EnableJpaAuditing
@EnableCaching
@EnableAsync
@EnableScheduling
public class TravulaaApplication {

    public static void main(String[] args) {
        SpringApplication.run(TravulaaApplication.class, args);
        System.out.println("Travulaa backend is running on port 8080");
            
    }
}

