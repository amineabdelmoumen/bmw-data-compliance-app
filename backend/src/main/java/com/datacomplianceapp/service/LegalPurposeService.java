package com.datacomplianceapp.service;

import com.datacomplianceapp.api.dto.LegalPurposeDto;
import com.datacomplianceapp.api.mapper.LegalPurposeMapper;
import com.datacomplianceapp.domain.repository.LegalPurposeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LegalPurposeService {

    private final LegalPurposeRepository legalPurposeRepository;
    private final LegalPurposeMapper legalPurposeMapper;

    public List<LegalPurposeDto> getAllLegalPurposes() {
        return legalPurposeMapper.toDtoList(legalPurposeRepository.findAll());
    }
}
