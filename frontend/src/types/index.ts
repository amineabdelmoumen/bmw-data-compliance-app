/**
 * Core domain types for the Data Compliance application.
 * Aligned with backend DTOs for type safety.
 */

export interface Signal {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface LegalPurpose {
  id: string;
  title: string;
  description: string;
  regulation: string;
}

export type RequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface DataRequest {
  id: string;
  signalId: string;
  signalName: string;
  legalPurposeId: string;
  legalPurposeTitle: string;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDataRequestPayload {
  signalId: string;
  legalPurposeId: string;
}

export interface UpdateDataRequestPayload {
  status: RequestStatus;
  reason?: string;
}

export interface AuditLog {
  id: string;
  dataRequestId: string;
  action: string;
  oldStatus: RequestStatus | null;
  newStatus: RequestStatus;
  reason: string;
  timestamp: string;
}

export interface ApiError {
  message: string;
  status: number;
  timestamp: string;
  errors?: Record<string, string>;
}
