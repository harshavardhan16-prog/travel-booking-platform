package com.travulaa.adapter.in.rest.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Trip Response DTO
 * Data Transfer Object for API responses
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Trip details response")
public class TripResponse {
    
    @Schema(description = "Trip unique identifier", example = "1")
    private Long tripId;
    
    @Schema(description = "Trip title", example = "Goa Beach Paradise - 3D/2N")
    private String title;
    
    @Schema(description = "URL-friendly slug", example = "goa-beach-paradise")
    private String slug;
    
    @Schema(description = "Full trip description")
    private String description;
    
    @Schema(description = "Short description", example = "Sun, sand, and endless fun at Goa beaches")
    private String shortDescription;
    
    @Schema(description = "Type of trip", example = "WEEKEND")
    private String tripType;
    
    @Schema(description = "Number of days", example = "3")
    private Integer durationDays;
    
    @Schema(description = "Number of nights", example = "2")
    private Integer durationNights;
    
    @Schema(description = "Price per person in INR", example = "4999.00")
    private BigDecimal pricePerPerson;
    
    @Schema(description = "Featured image URL")
    private String featuredImageUrl;
    
    @Schema(description = "Video URL if available")
    private String videoUrl;
    
    @Schema(description = "Maximum capacity", example = "40")
    private Integer maxCapacity;
    
    @Schema(description = "Minimum capacity", example = "10")
    private Integer minCapacity;
    
    @Schema(description = "Difficulty level", example = "EASY")
    private String difficultyLevel;
    
    @Schema(description = "Is trip active", example = "true")
    private Boolean isActive;
    
    @Schema(description = "Is featured trip", example = "true")
    private Boolean isFeatured;
    
    @Schema(description = "Category information")
    private CategoryResponse category;
    
    @Schema(description = "List of destinations")
    private List<DestinationResponse> destinations;
    
    @Schema(description = "Created timestamp")
    private LocalDateTime createdAt;
    
    @Schema(description = "Last updated timestamp")
    private LocalDateTime updatedAt;
}

