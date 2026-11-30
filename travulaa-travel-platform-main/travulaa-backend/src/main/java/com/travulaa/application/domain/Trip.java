package com.travulaa.application.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Trip Domain Model
 * Core business entity representing a travel package
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Trip {
    private Long tripId;
    private String title;
    private String slug;
    private String description;
    private String shortDescription;
    private TripType tripType;
    private Integer durationDays;
    private Integer durationNights;
    private BigDecimal pricePerPerson;
    private Long categoryId;
    private String featuredImageUrl;
    private String videoUrl;
    private Integer maxCapacity;
    private Integer minCapacity;
    private DifficultyLevel difficultyLevel;
    private Boolean isActive;
    private Boolean isFeatured;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    // Related entities
    private List<Destination> destinations;
    private Category category;
    
    public enum TripType {
        ONE_DAY,
        WEEKEND,
        CUSTOM,
        CORPORATE
    }
    
    public enum DifficultyLevel {
        EASY,
        MODERATE,
        DIFFICULT
    }
}

