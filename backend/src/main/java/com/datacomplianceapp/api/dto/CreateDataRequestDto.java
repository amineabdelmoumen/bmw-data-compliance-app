package com.datacomplianceapp.api.dto;

import jakarta.validation.constraints.NotNull;

import java.util.UUID;

/**
 * DTO for creating a new DataRequest.
 */
public record CreateDataRequestDto(@NotNull(message="Signal ID is required")UUID signalId,

@NotNull(message="Legal Purpose ID is required")UUID legalPurposeId){}
