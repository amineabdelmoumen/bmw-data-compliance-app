package com.datacomplianceapp.api.mapper;

import com.datacomplianceapp.api.dto.SignalDto;
import com.datacomplianceapp.domain.entity.Signal;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

import java.util.List;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface SignalMapper {

    SignalDto toDto(Signal signal);

    List<SignalDto> toDtoList(List<Signal> signals);
}
