import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  Signal,
  LegalPurpose,
  DataRequest,
  CreateDataRequestPayload,
  UpdateDataRequestPayload,
  AuditLog,
} from '../types';

/**
 * RTK Query API for the Data Compliance application.
 * Provides type-safe endpoints for all CRUD operations.
 */
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:8088/api',
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['Signal', 'LegalPurpose', 'DataRequest', 'AuditLog'],
  endpoints: (builder) => ({
    // Signals
    getSignals: builder.query<Signal[], void>({
      query: () => '/signals',
      providesTags: ['Signal'],
    }),

    // Legal Purposes
    getLegalPurposes: builder.query<LegalPurpose[], void>({
      query: () => '/legal-purposes',
      providesTags: ['LegalPurpose'],
    }),

    // Data Requests
    getDataRequests: builder.query<DataRequest[], void>({
      query: () => '/data-requests',
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'DataRequest' as const, id })),
              { type: 'DataRequest', id: 'LIST' },
            ]
          : [{ type: 'DataRequest', id: 'LIST' }],
    }),

    getDataRequestById: builder.query<DataRequest, string>({
      query: (id) => `/data-requests/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'DataRequest', id }],
    }),

    createDataRequest: builder.mutation<DataRequest, CreateDataRequestPayload>({
      query: (body) => ({
        url: '/data-requests',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'DataRequest', id: 'LIST' }],
    }),

    updateDataRequest: builder.mutation<
      DataRequest,
      { id: string; payload: UpdateDataRequestPayload }
    >({
      query: ({ id, payload }) => ({
        url: `/data-requests/${id}`,
        method: 'PUT',
        body: payload,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'DataRequest', id },
        { type: 'DataRequest', id: 'LIST' },
        { type: 'AuditLog', id: `REQUEST-${id}` },
      ],
    }),

    deleteDataRequest: builder.mutation<void, string>({
      query: (id) => ({
        url: `/data-requests/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'DataRequest', id: 'LIST' }],
    }),

    // Audit Logs
    getAuditLogs: builder.query<AuditLog[], string>({
      query: (dataRequestId) => `/data-requests/${dataRequestId}/audit-logs`,
      providesTags: (_result, _error, dataRequestId) => [
        { type: 'AuditLog', id: `REQUEST-${dataRequestId}` },
      ],
    }),
  }),
});

export const {
  useGetSignalsQuery,
  useGetLegalPurposesQuery,
  useGetDataRequestsQuery,
  useGetDataRequestByIdQuery,
  useCreateDataRequestMutation,
  useUpdateDataRequestMutation,
  useDeleteDataRequestMutation,
  useGetAuditLogsQuery,
} = api;
