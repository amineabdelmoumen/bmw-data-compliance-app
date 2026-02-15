package com.datacomplianceapp.api.dto;

import com.datacomplianceapp.domain.entity.RequestStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * DTO for updating a DataRequest status.
 */
public record UpdateDataRequestDto(@NotNull(message="Status is required")RequestStatus status,

@Size(max=500,message="Reason cannot exceed 500 characters")String reason){}
