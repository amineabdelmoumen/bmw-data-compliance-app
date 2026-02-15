package com.datacomplianceapp.api.mapper;

import com.datacomplianceapp.api.dto.AuditLogDto;
import com.datacomplianceapp.domain.entity.AuditLog;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

import java.util.List;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface AuditLogMapper {

    @Mapping(source = "dataRequest.id", target = "dataRequestId")
    AuditLogDto toDto(AuditLog auditLog);

    List<AuditLogDto> toDtoList(List<AuditLog> auditLogs);
}
