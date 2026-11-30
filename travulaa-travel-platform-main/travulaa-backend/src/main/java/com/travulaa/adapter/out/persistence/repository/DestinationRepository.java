package com.travulaa.adapter.out.persistence.repository;

import com.travulaa.adapter.out.persistence.entity.DestinationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Destination Repository
 */
@Repository
public interface DestinationRepository extends JpaRepository<DestinationEntity, Long> {
    
    Optional<DestinationEntity> findBySlug(String slug);
    
    List<DestinationEntity> findByIsPopularTrue();
    
    List<DestinationEntity> findByCountry(String country);
    
    List<DestinationEntity> findByState(String state);
}

