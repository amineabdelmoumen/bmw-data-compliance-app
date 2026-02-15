package com.datacomplianceapp.api.controller;

import com.datacomplianceapp.api.dto.AuditLogDto;
import com.datacomplianceapp.api.dto.CreateDataRequestDto;
import com.datacomplianceapp.api.dto.DataRequestDto;
import com.datacomplianceapp.api.dto.UpdateDataRequestDto;
import com.datacomplianceapp.service.DataRequestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

/**
 * REST controller for DataRequest CRUD operations.
 */
@RestController
@RequestMapping("/api/data-requests")
@RequiredArgsConstructor
public class DataRequestController {

    private final DataRequestService dataRequestService;

    @GetMapping
    public ResponseEntity<List<DataRequestDto>> getAllDataRequests() {
        return ResponseEntity.ok(dataRequestService.getAllDataRequests());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DataRequestDto> getDataRequestById(@PathVariable UUID id) {
        return ResponseEntity.ok(dataRequestService.getDataRequestById(id));
    }

    @PostMapping
    public ResponseEntity<DataRequestDto> createDataRequest(@Valid @RequestBody CreateDataRequestDto dto) {
        DataRequestDto created = dataRequestService.createDataRequest(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DataRequestDto> updateDataRequestStatus(
            @PathVariable UUID id,
            @Valid @RequestBody UpdateDataRequestDto dto) {
        return ResponseEntity.ok(dataRequestService.updateDataRequestStatus(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDataRequest(@PathVariable UUID id) {
        dataRequestService.deleteDataRequest(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/audit-logs")
    public ResponseEntity<List<AuditLogDto>> getAuditLogsForRequest(@PathVariable UUID id) {
        return ResponseEntity.ok(dataRequestService.getAuditLogsForRequest(id));
    }
}
