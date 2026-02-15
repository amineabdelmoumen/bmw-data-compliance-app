package com.datacomplianceapp.api.dto;

import com.datacomplianceapp.domain.entity.RequestStatus;

import java.time.Instant;
import java.util.UUID;

/**
 * DTO for DataRequest entity - response format.
 */
public record DataRequestDto(UUID id,UUID signalId,String signalName,UUID legalPurposeId,String legalPurposeTitle,RequestStatus status,Instant createdAt,Instant updatedAt){}
