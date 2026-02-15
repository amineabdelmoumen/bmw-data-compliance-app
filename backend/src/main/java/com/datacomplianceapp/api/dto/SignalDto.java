package com.datacomplianceapp.api.dto;

import java.util.UUID;

/**
 * DTO for Signal entity.
 */
public record SignalDto(UUID id,String name,String category,String description){}
