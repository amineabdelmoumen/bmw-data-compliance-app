# Data Compliance Application

A full-stack application for EU Data Act compliance management, featuring vehicle signal metadata, legal purpose tracking, and data request workflows with audit trails.

## Architecture Overview

### Backend (Java 21 + Spring Boot 3.x)

- **Spring Boot 3.2.2** with Jakarta EE APIs
- **Spring Data JPA** for persistence
- **H2 Database** in PostgreSQL compatibility mode
- **Liquibase** for database migrations
- **MapStruct** for DTO mapping

### Frontend (React + TypeScript + Vite)

- **React 18** with TypeScript
- **Redux Toolkit (RTK Query)** for state management and API calls
- **Material UI (MUI)** for components
- **Tailwind CSS** for utility styling

## Project Structure

```
data-compliance-app/
├── backend/
│   ├── src/main/java/com/datacomplianceapp/
│   │   ├── api/
│   │   │   ├── controller/       # REST controllers
│   │   │   ├── dto/              # Data Transfer Objects (Java Records)
│   │   │   └── mapper/           # MapStruct mappers
│   │   ├── config/               # Configuration classes
│   │   ├── domain/
│   │   │   ├── entity/           # JPA entities
│   │   │   └── repository/       # Spring Data repositories
│   │   ├── exception/            # Custom exceptions
│   │   └── service/              # Business logic
│   └── src/main/resources/
│       ├── db/changelog/         # Liquibase migrations
│       └── application.yml       # Application configuration
├── frontend/
│   ├── src/
│   │   ├── components/           # React components
│   │   ├── store/                # Redux store + RTK Query API
│   │   ├── theme/                # MUI theme configuration
│   │   └── types/                # TypeScript type definitions
│   └── package.json
└── README.md
```

## Data Model

### Entities

1. **Signal** - Vehicle telemetry data points
   - `id` (UUID), `name`, `category`, `description`

2. **LegalPurpose** - Legal basis for data processing
   - `id` (UUID), `title`, `description`, `regulation`

3. **DataRequest** - Links Signal to LegalPurpose
   - `id` (UUID), `signalId` (FK), `legalPurposeId` (FK)
   - `status` (PENDING | APPROVED | REJECTED)
   - `createdAt`, `updatedAt`

4. **AuditLog** - Compliance tracking
   - `id` (UUID), `dataRequestId` (FK)
   - `action`, `oldStatus`, `newStatus`, `reason`, `timestamp`

## API Endpoints

| Method | Endpoint                             | Description               |
| ------ | ------------------------------------ | ------------------------- |
| GET    | `/api/signals`                       | List all signals          |
| GET    | `/api/legal-purposes`                | List all legal purposes   |
| GET    | `/api/data-requests`                 | List all data requests    |
| GET    | `/api/data-requests/{id}`            | Get specific data request |
| POST   | `/api/data-requests`                 | Create new data request   |
| PUT    | `/api/data-requests/{id}`            | Update request status     |
| DELETE | `/api/data-requests/{id}`            | Delete data request       |
| GET    | `/api/data-requests/{id}/audit-logs` | Get audit trail           |

## Getting Started

### Prerequisites

- Java 21
- Node.js 18+
- Maven 3.8+

### Backend Setup

```bash
cd backend

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend will start at `http://localhost:8080`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start at `http://localhost:5173`

## Features

### Signal Catalog

- Browse available vehicle signals (telemetry, diagnostics, metadata)
- View signal categories and descriptions

### Data Requests

- Create new data requests by selecting a signal and legal purpose
- Track request status (Pending, Approved, Rejected)
- Edit request status with reason tracking
- Delete requests when needed

### Audit Trail (EU Data Act Compliance)

- View complete history of each data request
- Track all status changes with timestamps
- Record reasons for approval/rejection decisions
- Full traceability for compliance reporting

## Technology Choices

- **Java Records** for DTOs - immutable, concise data carriers
- **Jakarta namespace** - modern Java EE compliance
- **Liquibase** - version-controlled database schema
- **RTK Query** - type-safe API calls with automatic caching
- **MUI + Tailwind** - consistent design with utility flexibility

## License

Internal use only.
