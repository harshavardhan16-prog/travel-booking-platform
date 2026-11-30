package com.travulaa.adapter.out.persistence.mapper;

import com.travulaa.adapter.in.rest.dto.response.DestinationResponse;
import com.travulaa.adapter.out.persistence.entity.DestinationEntity;
import com.travulaa.application.domain.Destination;
import org.mapstruct.Mapper;

import java.util.List;

/**
 * Destination Mapper
 */
@Mapper(componentModel = "spring")
public interface DestinationMapper {
    
    Destination toDomain(DestinationEntity entity);
    
    List<Destination> toDomainList(List<DestinationEntity> entities);
    
    DestinationEntity toEntity(Destination domain);
    
    DestinationResponse toResponse(DestinationEntity entity);
    
    List<DestinationResponse> toResponseList(List<DestinationEntity> entities);
}

