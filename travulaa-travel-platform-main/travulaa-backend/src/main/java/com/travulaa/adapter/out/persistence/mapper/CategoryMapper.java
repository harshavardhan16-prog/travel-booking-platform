package com.travulaa.adapter.out.persistence.mapper;

import com.travulaa.adapter.in.rest.dto.response.CategoryResponse;
import com.travulaa.adapter.out.persistence.entity.CategoryEntity;
import com.travulaa.application.domain.Category;
import org.mapstruct.Mapper;

import java.util.List;

/**
 * Category Mapper
 */
@Mapper(componentModel = "spring")
public interface CategoryMapper {
    
    Category toDomain(CategoryEntity entity);
    
    CategoryEntity toEntity(Category domain);
    
    CategoryResponse toResponse(CategoryEntity entity);
    
    List<CategoryResponse> toResponseList(List<CategoryEntity> entities);
}

