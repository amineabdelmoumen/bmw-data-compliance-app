package com.datacomplianceapp.api.dto;

import java.util.UUID;

/**
 * DTO for LegalPurpose entity.
 */
public record LegalPurposeDto(UUID id,String title,String description,String regulation){}
