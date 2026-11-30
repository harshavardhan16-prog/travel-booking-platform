package com.travulaa.adapter.out.persistence.repository;

import com.travulaa.adapter.out.persistence.entity.TripEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

/**
 * Trip Repository
 * Data access layer for Trip entity
 */
@Repository
public interface TripRepository extends JpaRepository<TripEntity, Long> {
    
    /**
     * Find trip by slug
     */
    Optional<TripEntity> findBySlug(String slug);
    
    /**
     * Find all active trips
     */
    List<TripEntity> findByIsActiveTrue();
    
    /**
     * Find all featured trips
     */
    List<TripEntity> findByIsFeaturedTrue();
    
    /**
     * Find trips by type
     */
    List<TripEntity> findByTripType(TripEntity.TripType tripType);
    
    /**
     * Find trips by category
     */
    List<TripEntity> findByCategoryId(Long categoryId);
    
    /**
     * Find trips within price range
     */
    @Query("SELECT t FROM TripEntity t WHERE t.pricePerPerson BETWEEN :minPrice AND :maxPrice AND t.isActive = true")
    List<TripEntity> findByPriceRange(@Param("minPrice") BigDecimal minPrice, @Param("maxPrice") BigDecimal maxPrice);
    
    /**
     * Search trips by title or description
     */
    @Query("SELECT t FROM TripEntity t WHERE (LOWER(t.title) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "OR LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND t.isActive = true")
    List<TripEntity> searchTrips(@Param("keyword") String keyword);
    
    /**
     * Find trips with destinations eagerly loaded
     */
    @Query("SELECT DISTINCT t FROM TripEntity t LEFT JOIN FETCH t.destinations WHERE t.isActive = true")
    List<TripEntity> findAllWithDestinations();
    
    /**
     * Check if slug exists
     */
    boolean existsBySlug(String slug);
}

