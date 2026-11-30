package com.travulaa.adapter.in.rest.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Destination Response DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Destination details")
public class DestinationResponse {
    
    @Schema(description = "Destination ID", example = "1")
    private Long destinationId;
    
    @Schema(description = "Destination name", example = "Goa")
    private String name;
    
    @Schema(description = "URL slug", example = "goa")
    private String slug;
    
    @Schema(description = "Destination description")
    private String description;
    
    @Schema(description = "State", example = "Goa")
    private String state;
    
    @Schema(description = "Country", example = "India")
    private String country;
    
    @Schema(description = "Image URL")
    private String imageUrl;
    
    @Schema(description = "Thumbnail URL")
    private String thumbnailUrl;
    
    @Schema(description = "Is popular destination", example = "true")
    private Boolean isPopular;
}

