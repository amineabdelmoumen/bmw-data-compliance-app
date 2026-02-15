package com.datacomplianceapp.api.dto;

import com.datacomplianceapp.domain.entity.RequestStatus;

import java.time.Instant;
import java.util.UUID;

/**
 * DTO for AuditLog entity.
 */
public record AuditLogDto(UUID id,UUID dataRequestId,String action,RequestStatus oldStatus,RequestStatus newStatus,String reason,Instant timestamp){}
