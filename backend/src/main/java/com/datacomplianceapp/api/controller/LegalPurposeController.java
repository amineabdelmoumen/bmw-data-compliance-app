package com.datacomplianceapp.api.controller;

import com.datacomplianceapp.api.dto.LegalPurposeDto;
import com.datacomplianceapp.service.LegalPurposeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * REST controller for LegalPurpose operations.
 */
@RestController
@RequestMapping("/api/legal-purposes")
@RequiredArgsConstructor
public class LegalPurposeController {

    private final LegalPurposeService legalPurposeService;

    @GetMapping
    public ResponseEntity<List<LegalPurposeDto>> getAllLegalPurposes() {
        return ResponseEntity.ok(legalPurposeService.getAllLegalPurposes());
    }
}
