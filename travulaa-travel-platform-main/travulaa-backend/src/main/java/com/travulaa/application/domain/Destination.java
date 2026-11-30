package com.travulaa.application.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * Destination Domain Model
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Destination {
    private Long destinationId;
    private String name;
    private String slug;
    private String description;
    private String state;
    private String country;
    private String imageUrl;
    private String thumbnailUrl;
    private Boolean isPopular;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

