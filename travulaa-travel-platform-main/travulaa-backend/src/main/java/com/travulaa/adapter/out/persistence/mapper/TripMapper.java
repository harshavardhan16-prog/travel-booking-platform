package com.travulaa.adapter.out.persistence.mapper;

import com.travulaa.adapter.in.rest.dto.response.TripResponse;
import com.travulaa.adapter.out.persistence.entity.TripEntity;
import com.travulaa.application.domain.Trip;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

/**
 * Trip Mapper
 * Converts between Entity, Domain, and DTO
 */
@Mapper(componentModel = "spring", uses = {CategoryMapper.class, DestinationMapper.class})
public interface TripMapper {
    
    // Entity to Domain
    @Mapping(target = "tripType", expression = "java(entity.getTripType() != null ? Trip.TripType.valueOf(entity.getTripType().name()) : null)")
    @Mapping(target = "difficultyLevel", expression = "java(entity.getDifficultyLevel() != null ? Trip.DifficultyLevel.valueOf(entity.getDifficultyLevel().name()) : null)")
    Trip toDomain(TripEntity entity);
    
    List<Trip> toDomainList(List<TripEntity> entities);
    
    // Domain to Entity
    @Mapping(target = "tripType", expression = "java(domain.getTripType() != null ? TripEntity.TripType.valueOf(domain.getTripType().name()) : null)")
    @Mapping(target = "difficultyLevel", expression = "java(domain.getDifficultyLevel() != null ? TripEntity.DifficultyLevel.valueOf(domain.getDifficultyLevel().name()) : null)")
    TripEntity toEntity(Trip domain);
    
    // Entity to Response
    @Mapping(target = "tripType", source = "tripType")
    @Mapping(target = "difficultyLevel", source = "difficultyLevel")
    TripResponse toResponse(TripEntity entity);
    
    List<TripResponse> toResponseList(List<TripEntity> entities);
    
    // Domain to Response
    TripResponse domainToResponse(Trip domain);
    
    List<TripResponse> domainToResponseList(List<Trip> domains);
}

