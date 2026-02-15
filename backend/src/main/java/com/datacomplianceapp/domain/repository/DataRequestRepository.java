package com.datacomplianceapp.domain.repository;

import com.datacomplianceapp.domain.entity.DataRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface DataRequestRepository extends JpaRepository<DataRequest, UUID> {

    @Query("SELECT dr FROM DataRequest dr JOIN FETCH dr.signal JOIN FETCH dr.legalPurpose")
    List<DataRequest> findAllWithDetails();

    @Query("SELECT dr FROM DataRequest dr JOIN FETCH dr.signal JOIN FETCH dr.legalPurpose WHERE dr.id = :id")
    Optional<DataRequest> findByIdWithDetails(UUID id);
}
