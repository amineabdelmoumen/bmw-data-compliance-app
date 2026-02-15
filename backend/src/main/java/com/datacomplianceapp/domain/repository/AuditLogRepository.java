package com.datacomplianceapp.domain.repository;

import com.datacomplianceapp.domain.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog, UUID> {

    @Query("SELECT al FROM AuditLog al WHERE al.dataRequest.id = :dataRequestId ORDER BY al.timestamp DESC")
    List<AuditLog> findByDataRequestIdOrderByTimestampDesc(UUID dataRequestId);
}
