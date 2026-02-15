package com.datacomplianceapp.domain.repository;

import com.datacomplianceapp.domain.entity.LegalPurpose;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface LegalPurposeRepository extends JpaRepository<LegalPurpose, UUID> {
}
