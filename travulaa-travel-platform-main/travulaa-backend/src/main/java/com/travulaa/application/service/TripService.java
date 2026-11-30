package com.travulaa.application.service;

import com.travulaa.adapter.out.persistence.entity.TripEntity;
import com.travulaa.adapter.out.persistence.mapper.TripMapper;
import com.travulaa.adapter.out.persistence.repository.TripRepository;
import com.travulaa.common.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

/**
 * Trip Service
 * Business logic for trip operations
 */
@Service
@Slf4j
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TripService {
    
    private final TripRepository tripRepository;
    private final TripMapper tripMapper;
    
    /**
     * Get all active trips
     */
    public List<TripEntity> getAllTrips() {
        log.info("Fetching all active trips");
        return tripRepository.findByIsActiveTrue();
    }
    
    /**
     * Get trip by ID
     */
    public TripEntity getTripById(Long tripId) {
        log.info("Fetching trip with ID: {}", tripId);
        return tripRepository.findById(tripId)
                .orElseThrow(() => new ResourceNotFoundException("Trip not found with ID: " + tripId));
    }
    
    /**
     * Get trip by slug
     */
    public TripEntity getTripBySlug(String slug) {
        log.info("Fetching trip with slug: {}", slug);
        return tripRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Trip not found with slug: " + slug));
    }
    
    /**
     * Get featured trips
     */
    public List<TripEntity> getFeaturedTrips() {
        log.info("Fetching featured trips");
        return tripRepository.findByIsFeaturedTrue();
    }
    
    /**
     * Get trips by type
     */
    public List<TripEntity> getTripsByType(TripEntity.TripType tripType) {
        log.info("Fetching trips of type: {}", tripType);
        return tripRepository.findByTripType(tripType);
    }
    
    /**
     * Get trips by category
     */
    public List<TripEntity> getTripsByCategory(Long categoryId) {
        log.info("Fetching trips for category ID: {}", categoryId);
        return tripRepository.findByCategoryId(categoryId);
    }
    
    /**
     * Search trips by keyword
     */
    public List<TripEntity> searchTrips(String keyword) {
        log.info("Searching trips with keyword: {}", keyword);
        if (keyword == null || keyword.trim().isEmpty()) {
            return getAllTrips();
        }
        return tripRepository.searchTrips(keyword.trim());
    }
    
    /**
     * Get trips by price range
     */
    public List<TripEntity> getTripsByPriceRange(BigDecimal minPrice, BigDecimal maxPrice) {
        log.info("Fetching trips with price range: {} - {}", minPrice, maxPrice);
        return tripRepository.findByPriceRange(minPrice, maxPrice);
    }
    
    /**
     * Get all trips with destinations
     */
    public List<TripEntity> getAllTripsWithDestinations() {
        log.info("Fetching all trips with destinations");
        return tripRepository.findAllWithDestinations();
    }
    
    /**
     * Create new trip (Admin only)
     */
    @Transactional
    public TripEntity createTrip(TripEntity trip) {
        log.info("Creating new trip: {}", trip.getTitle());
        
        // Check if slug already exists
        if (tripRepository.existsBySlug(trip.getSlug())) {
            throw new IllegalArgumentException("Trip with slug '" + trip.getSlug() + "' already exists");
        }
        
        return tripRepository.save(trip);
    }
    
    /**
     * Update trip (Admin only)
     */
    @Transactional
    public TripEntity updateTrip(Long tripId, TripEntity updatedTrip) {
        log.info("Updating trip with ID: {}", tripId);
        
        TripEntity existingTrip = getTripById(tripId);
        
        // Update fields
        existingTrip.setTitle(updatedTrip.getTitle());
        existingTrip.setDescription(updatedTrip.getDescription());
        existingTrip.setShortDescription(updatedTrip.getShortDescription());
        existingTrip.setPricePerPerson(updatedTrip.getPricePerPerson());
        existingTrip.setDurationDays(updatedTrip.getDurationDays());
        existingTrip.setDurationNights(updatedTrip.getDurationNights());
        existingTrip.setFeaturedImageUrl(updatedTrip.getFeaturedImageUrl());
        existingTrip.setMaxCapacity(updatedTrip.getMaxCapacity());
        existingTrip.setMinCapacity(updatedTrip.getMinCapacity());
        existingTrip.setIsActive(updatedTrip.getIsActive());
        existingTrip.setIsFeatured(updatedTrip.getIsFeatured());
        
        return tripRepository.save(existingTrip);
    }
    
    /**
     * Delete trip (Admin only)
     */
    @Transactional
    public void deleteTrip(Long tripId) {
        log.info("Deleting trip with ID: {}", tripId);
        
        TripEntity trip = getTripById(tripId);
        tripRepository.delete(trip);
    }
}

