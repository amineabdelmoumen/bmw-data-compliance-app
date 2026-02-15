# Copilot Instructions - Data Compliance Frontend

## Architecture Overview

This is a **React + TypeScript** frontend for an EU Data Act compliance portal. It manages vehicle signal data requests with approval workflows.

**Tech Stack**: React 18, TypeScript, Vite, MUI v5, RTK Query, TailwindCSS

**Key Architectural Decisions**:

- **RTK Query** handles ALL server state - no local state for API data
- **MUI + Tailwind hybrid**: MUI components for UI elements, Tailwind for layout/spacing (`className="flex items-center gap-2"`)
- API proxied through Vite dev server to `http://localhost:8080` (backend)

## Directory Structure

```
src/
├── store/           # RTK Query API + Redux store (single source of truth for API)
├── components/
│   ├── common/      # Reusable UI: LoadingSpinner, ErrorDisplay, StatusChip
│   ├── data-requests/  # CRUD components for data request workflows
│   └── signals/     # Read-only signal catalog display
├── types/           # Shared TypeScript interfaces aligned with backend DTOs
└── theme/           # MUI theme configuration
```

## Critical Patterns

### RTK Query Usage

All API interactions go through [src/store/api.ts](src/store/api.ts). Import hooks directly:

```tsx
import {
  useGetDataRequestsQuery,
  useCreateDataRequestMutation,
} from "../../store/api";
```

- Use `provideTags`/`invalidatesTags` for cache management
- Call `.unwrap()` on mutations to handle errors: `await createDataRequest(payload).unwrap()`

### Component Pattern

Components follow this structure (see [DataRequestList.tsx](src/components/data-requests/DataRequestList.tsx)):

```tsx
const { data, isLoading, isError, refetch } = useGetXxxQuery();
if (isLoading) return <LoadingSpinner message="..." />;
if (isError) return <ErrorDisplay message="..." onRetry={refetch} />;
// Render data
```

### Barrel Exports

Each component folder has an `index.ts` exporting all public components:

```tsx
export { DataRequestList } from "./DataRequestList";
```

### Styling Convention

Combine MUI component props with Tailwind classes:

```tsx
<Box className="flex items-center gap-2 mb-4">
  <Typography variant="h6">Title</Typography>
</Box>
```

## Domain Types

Core types in [src/types/index.ts](src/types/index.ts):

- `Signal`, `LegalPurpose` - Reference data from backend
- `DataRequest` - Main entity with `RequestStatus`: `'PENDING' | 'APPROVED' | 'REJECTED'`
- `AuditLog` - Status change history

## Developer Commands

```bash
npm run dev      # Start dev server (port 5173, proxies /api to :8080)
npm run build    # TypeScript check + production build
npm run lint     # ESLint with zero warnings policy
```

## Common Tasks

**Adding a new API endpoint**: Add to `endpoints` in [src/store/api.ts](src/store/api.ts), export hook at bottom
**Creating a dialog**: Follow [CreateDataRequestDialog.tsx](src/components/data-requests/CreateDataRequestDialog.tsx) pattern with controlled open/onClose props
**Adding status types**: Update `RequestStatus` union in [src/types/index.ts](src/types/index.ts) and `statusConfig` in [StatusChip.tsx](src/components/common/StatusChip.tsx)
