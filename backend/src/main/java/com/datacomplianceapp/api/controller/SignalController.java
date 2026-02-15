package com.datacomplianceapp.api.controller;

import com.datacomplianceapp.api.dto.SignalDto;
import com.datacomplianceapp.service.SignalService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * REST controller for Signal operations.
 */
@RestController
@RequestMapping("/api/signals")
@RequiredArgsConstructor
public class SignalController {

    private final SignalService signalService;

    @GetMapping
    public ResponseEntity<List<SignalDto>> getAllSignals() {
        return ResponseEntity.ok(signalService.getAllSignals());
    }
}
