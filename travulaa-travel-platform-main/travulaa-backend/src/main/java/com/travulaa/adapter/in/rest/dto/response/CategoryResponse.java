package com.travulaa.adapter.in.rest.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Category Response DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Category details")
public class CategoryResponse {
    
    @Schema(description = "Category ID", example = "1")
    private Long categoryId;
    
    @Schema(description = "Category name", example = "Beach Tours")
    private String name;
    
    @Schema(description = "URL slug", example = "beach-tours")
    private String slug;
    
    @Schema(description = "Category description")
    private String description;
    
    @Schema(description = "Icon URL or emoji", example = "🏖️")
    private String iconUrl;
}

