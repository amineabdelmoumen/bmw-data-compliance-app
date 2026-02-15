package com.datacomplianceapp.service;

import com.datacomplianceapp.api.dto.SignalDto;
import com.datacomplianceapp.api.mapper.SignalMapper;
import com.datacomplianceapp.domain.repository.SignalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SignalService {

    private final SignalRepository signalRepository;
    private final SignalMapper signalMapper;

    public List<SignalDto> getAllSignals() {
        return signalMapper.toDtoList(signalRepository.findAll());
    }
}
