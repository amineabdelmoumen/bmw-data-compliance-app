package com.datacomplianceapp.api.mapper;

import com.datacomplianceapp.api.dto.DataRequestDto;
import com.datacomplianceapp.domain.entity.DataRequest;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

import java.util.List;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface DataRequestMapper {

    @Mapping(source = "signal.id", target = "signalId")
    @Mapping(source = "signal.name", target = "signalName")
    @Mapping(source = "legalPurpose.id", target = "legalPurposeId")
    @Mapping(source = "legalPurpose.title", target = "legalPurposeTitle")
    DataRequestDto toDto(DataRequest dataRequest);

    List<DataRequestDto> toDtoList(List<DataRequest> dataRequests);
}
