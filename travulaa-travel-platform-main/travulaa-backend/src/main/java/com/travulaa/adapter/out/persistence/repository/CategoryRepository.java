package com.travulaa.adapter.out.persistence.repository;

import com.travulaa.adapter.out.persistence.entity.CategoryEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Category Repository
 */
@Repository
public interface CategoryRepository extends JpaRepository<CategoryEntity, Long> {
    
    Optional<CategoryEntity> findBySlug(String slug);
    
    Optional<CategoryEntity> findByName(String name);
}

