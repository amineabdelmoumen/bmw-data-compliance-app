package com.datacomplianceapp.api.mapper;

import com.datacomplianceapp.api.dto.LegalPurposeDto;
import com.datacomplianceapp.domain.entity.LegalPurpose;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

import java.util.List;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface LegalPurposeMapper {

    LegalPurposeDto toDto(LegalPurpose legalPurpose);

    List<LegalPurposeDto> toDtoList(List<LegalPurpose> legalPurposes);
}
