package com.datacomplianceapp.domain.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

/**
 * Represents a legal basis or purpose under which data can be processed.
 * Aligned with EU Data Act and GDPR compliance requirements.
 */
@Entity
@Table(name = "legal_purposes")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LegalPurpose {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "id", updatable = false, nullable = false)
    private UUID id;

    @Column(name = "title", nullable = false, length = 255)
    private String title;

    @Column(name = "description", length = 1000)
    private String description;

    @Column(name = "regulation", nullable = false, length = 100)
    private String regulation;
}
