package com.datacomplianceapp.service;

import com.datacomplianceapp.api.dto.AuditLogDto;
import com.datacomplianceapp.api.dto.CreateDataRequestDto;
import com.datacomplianceapp.api.dto.DataRequestDto;
import com.datacomplianceapp.api.dto.UpdateDataRequestDto;
import com.datacomplianceapp.api.mapper.AuditLogMapper;
import com.datacomplianceapp.api.mapper.DataRequestMapper;
import com.datacomplianceapp.domain.entity.AuditLog;
import com.datacomplianceapp.domain.entity.DataRequest;
import com.datacomplianceapp.domain.entity.LegalPurpose;
import com.datacomplianceapp.domain.entity.RequestStatus;
import com.datacomplianceapp.domain.entity.Signal;
import com.datacomplianceapp.domain.repository.AuditLogRepository;
import com.datacomplianceapp.domain.repository.DataRequestRepository;
import com.datacomplianceapp.domain.repository.LegalPurposeRepository;
import com.datacomplianceapp.domain.repository.SignalRepository;
import com.datacomplianceapp.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DataRequestService {

    private final DataRequestRepository dataRequestRepository;
    private final SignalRepository signalRepository;
    private final LegalPurposeRepository legalPurposeRepository;
    private final AuditLogRepository auditLogRepository;
    private final DataRequestMapper dataRequestMapper;
    private final AuditLogMapper auditLogMapper;

    @Transactional(readOnly = true)
    public List<DataRequestDto> getAllDataRequests() {
        return dataRequestMapper.toDtoList(dataRequestRepository.findAllWithDetails());
    }

    @Transactional(readOnly = true)
    public DataRequestDto getDataRequestById(UUID id) {
        DataRequest dataRequest = dataRequestRepository.findByIdWithDetails(id)
                .orElseThrow(() -> new ResourceNotFoundException("DataRequest", id));
        return dataRequestMapper.toDto(dataRequest);
    }

    @Transactional
    public DataRequestDto createDataRequest(CreateDataRequestDto dto) {
        Signal signal = signalRepository.findById(dto.signalId())
                .orElseThrow(() -> new ResourceNotFoundException("Signal", dto.signalId()));

        LegalPurpose legalPurpose = legalPurposeRepository.findById(dto.legalPurposeId())
                .orElseThrow(() -> new ResourceNotFoundException("LegalPurpose", dto.legalPurposeId()));

        DataRequest dataRequest = DataRequest.builder()
                .signal(signal)
                .legalPurpose(legalPurpose)
                .status(RequestStatus.PENDING)
                .build();

        DataRequest savedRequest = dataRequestRepository.save(dataRequest);

        // Create audit log for creation
        createAuditLog(savedRequest, "CREATED", null, RequestStatus.PENDING, "Data request created");

        return dataRequestMapper.toDto(savedRequest);
    }

    @Transactional
    public DataRequestDto updateDataRequestStatus(UUID id, UpdateDataRequestDto dto) {
        DataRequest dataRequest = dataRequestRepository.findByIdWithDetails(id)
                .orElseThrow(() -> new ResourceNotFoundException("DataRequest", id));

        RequestStatus oldStatus = dataRequest.getStatus();
        dataRequest.setStatus(dto.status());

        DataRequest updatedRequest = dataRequestRepository.save(dataRequest);

        // Create audit log for status change
        String reason = dto.reason() != null ? dto.reason() : "Status updated";
        createAuditLog(updatedRequest, "STATUS_CHANGED", oldStatus, dto.status(), reason);

        return dataRequestMapper.toDto(updatedRequest);
    }

    @Transactional
    public void deleteDataRequest(UUID id) {
        DataRequest dataRequest = dataRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("DataRequest", id));

        // Delete associated audit logs first
        auditLogRepository.findByDataRequestIdOrderByTimestampDesc(id)
                .forEach(auditLogRepository::delete);

        dataRequestRepository.delete(dataRequest);
    }

    @Transactional(readOnly = true)
    public List<AuditLogDto> getAuditLogsForRequest(UUID dataRequestId) {
        // Verify the data request exists
        if (!dataRequestRepository.existsById(dataRequestId)) {
            throw new ResourceNotFoundException("DataRequest", dataRequestId);
        }
        return auditLogMapper.toDtoList(auditLogRepository.findByDataRequestIdOrderByTimestampDesc(dataRequestId));
    }

    private void createAuditLog(DataRequest dataRequest, String action, RequestStatus oldStatus,
            RequestStatus newStatus, String reason) {
        AuditLog auditLog = AuditLog.builder()
                .dataRequest(dataRequest)
                .action(action)
                .oldStatus(oldStatus)
                .newStatus(newStatus)
                .reason(reason)
                .build();

        auditLogRepository.save(auditLog);
    }
}
