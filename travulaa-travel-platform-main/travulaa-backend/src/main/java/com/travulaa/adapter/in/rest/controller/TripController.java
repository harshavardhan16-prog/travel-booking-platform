package com.travulaa.adapter.in.rest.controller;

import com.travulaa.adapter.in.rest.dto.response.ApiResponse;
import com.travulaa.adapter.in.rest.dto.response.TripResponse;
import com.travulaa.adapter.out.persistence.entity.TripEntity;
import com.travulaa.adapter.out.persistence.mapper.TripMapper;
import com.travulaa.application.service.TripService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

/**
 * Trip REST Controller
 * Handles all trip-related HTTP requests
 * 
 * OpenAPI documentation available at: /api/v3/api-docs
 */
@RestController
@RequestMapping("/trips")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "Trips", description = "Trip management APIs")
@CrossOrigin(origins = "*")
public class TripController {
    
    private final TripService tripService;
    private final TripMapper tripMapper;
    
    /**
     * GET /api/trips
     * Get all active trips
     */
    @GetMapping
    @Operation(
        summary = "Get all active trips",
        description = "Retrieves a list of all active trip packages available for booking"
    )
    @ApiResponses(value = {
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "200",
            description = "Successfully retrieved trips",
            content = @Content(schema = @Schema(implementation = ApiResponse.class))
        )
    })
    public ResponseEntity<ApiResponse<List<TripResponse>>> getAllTrips() {
        log.info("GET /api/trips - Fetching all trips");
        
        List<TripEntity> trips = tripService.getAllTrips();
        List<TripResponse> response = tripMapper.toResponseList(trips);
        
        return ResponseEntity.ok(
            ApiResponse.success("Trips retrieved successfully", response)
        );
    }
    
    /**
     * GET /api/trips/{id}
     * Get trip by ID
     */
    @GetMapping("/{id}")
    @Operation(
        summary = "Get trip by ID",
        description = "Retrieves detailed information about a specific trip by its ID"
    )
    @ApiResponses(value = {
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "200",
            description = "Trip found and returned"
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "404",
            description = "Trip not found"
        )
    })
    public ResponseEntity<ApiResponse<TripResponse>> getTripById(
            @Parameter(description = "Trip ID", example = "1")
            @PathVariable Long id) {
        log.info("GET /api/trips/{} - Fetching trip by ID", id);
        
        TripEntity trip = tripService.getTripById(id);
        TripResponse response = tripMapper.toResponse(trip);
        
        return ResponseEntity.ok(
            ApiResponse.success("Trip retrieved successfully", response)
        );
    }
    
    /**
     * GET /api/trips/slug/{slug}
     * Get trip by slug
     */
    @GetMapping("/slug/{slug}")
    @Operation(
        summary = "Get trip by slug",
        description = "Retrieves trip information using URL-friendly slug"
    )
    public ResponseEntity<ApiResponse<TripResponse>> getTripBySlug(
            @Parameter(description = "Trip slug", example = "goa-beach-paradise")
            @PathVariable String slug) {
        log.info("GET /api/trips/slug/{} - Fetching trip by slug", slug);
        
        TripEntity trip = tripService.getTripBySlug(slug);
        TripResponse response = tripMapper.toResponse(trip);
        
        return ResponseEntity.ok(
            ApiResponse.success("Trip retrieved successfully", response)
        );
    }
    
    /**
     * GET /api/trips/featured
     * Get featured trips
     */
    @GetMapping("/featured")
    @Operation(
        summary = "Get featured trips",
        description = "Retrieves all featured/highlighted trip packages"
    )
    public ResponseEntity<ApiResponse<List<TripResponse>>> getFeaturedTrips() {
        log.info("GET /api/trips/featured - Fetching featured trips");
        
        List<TripEntity> trips = tripService.getFeaturedTrips();
        List<TripResponse> response = tripMapper.toResponseList(trips);
        
        return ResponseEntity.ok(
            ApiResponse.success("Featured trips retrieved successfully", response)
        );
    }
    
    /**
     * GET /api/trips/search
     * Search trips by keyword
     */
    @GetMapping("/search")
    @Operation(
        summary = "Search trips",
        description = "Search trips by keyword in title or description"
    )
    public ResponseEntity<ApiResponse<List<TripResponse>>> searchTrips(
            @Parameter(description = "Search keyword", example = "beach")
            @RequestParam(required = false) String keyword) {
        log.info("GET /api/trips/search?keyword={} - Searching trips", keyword);
        
        List<TripEntity> trips = tripService.searchTrips(keyword);
        List<TripResponse> response = tripMapper.toResponseList(trips);
        
        return ResponseEntity.ok(
            ApiResponse.success("Search completed successfully", response)
        );
    }
    
    /**
     * GET /api/trips/filter/type
     * Filter trips by type
     */
    @GetMapping("/filter/type")
    @Operation(
        summary = "Filter trips by type",
        description = "Get trips filtered by type (ONE_DAY, WEEKEND, CUSTOM, CORPORATE)"
    )
    public ResponseEntity<ApiResponse<List<TripResponse>>> getTripsByType(
            @Parameter(description = "Trip type", example = "WEEKEND")
            @RequestParam TripEntity.TripType type) {
        log.info("GET /api/trips/filter/type?type={} - Filtering trips by type", type);
        
        List<TripEntity> trips = tripService.getTripsByType(type);
        List<TripResponse> response = tripMapper.toResponseList(trips);
        
        return ResponseEntity.ok(
            ApiResponse.success("Trips filtered successfully", response)
        );
    }
    
    /**
     * GET /api/trips/filter/category/{categoryId}
     * Filter trips by category
     */
    @GetMapping("/filter/category/{categoryId}")
    @Operation(
        summary = "Filter trips by category",
        description = "Get all trips belonging to a specific category"
    )
    public ResponseEntity<ApiResponse<List<TripResponse>>> getTripsByCategory(
            @Parameter(description = "Category ID", example = "1")
            @PathVariable Long categoryId) {
        log.info("GET /api/trips/filter/category/{} - Filtering trips by category", categoryId);
        
        List<TripEntity> trips = tripService.getTripsByCategory(categoryId);
        List<TripResponse> response = tripMapper.toResponseList(trips);
        
        return ResponseEntity.ok(
            ApiResponse.success("Trips filtered by category successfully", response)
        );
    }
    
    /**
     * GET /api/trips/filter/price
     * Filter trips by price range
     */
    @GetMapping("/filter/price")
    @Operation(
        summary = "Filter trips by price range",
        description = "Get trips within a specified price range"
    )
    public ResponseEntity<ApiResponse<List<TripResponse>>> getTripsByPriceRange(
            @Parameter(description = "Minimum price", example = "3000")
            @RequestParam BigDecimal minPrice,
            @Parameter(description = "Maximum price", example = "7000")
            @RequestParam BigDecimal maxPrice) {
        log.info("GET /api/trips/filter/price?minPrice={}&maxPrice={} - Filtering by price", minPrice, maxPrice);
        
        List<TripEntity> trips = tripService.getTripsByPriceRange(minPrice, maxPrice);
        List<TripResponse> response = tripMapper.toResponseList(trips);
        
        return ResponseEntity.ok(
            ApiResponse.success("Trips filtered by price successfully", response)
        );
    }
}

