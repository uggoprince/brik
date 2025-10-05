# Brik - Job Management System

A field service management application built with React, TypeScript, and Vite. This frontend application connects to a REST API backend for managing jobs, customers, technicians, appointments, invoices, and payments.

## Tech Stack

**Frontend:**
- React 19 with TypeScript
- Vite 7 for fast development and optimized builds
- TailwindCSS 4 for styling
- React Router DOM 7 for routing
- TanStack Query (React Query) for server state management
- Axios for API requests
- date-fns for date formatting

**Developer Experience:**
- TypeScript with strict type checking
- ESLint with TypeScript and React configurations
- Fast Refresh for instant feedback during development

## Architecture & Tradeoffs

**Why Vite?**
- Extremely fast dev server with native ESM
- Optimized production builds using Rollup
- Built-in TypeScript support

**Why TanStack Query?**
- Automatic caching and background refetching
- Optimistic updates support
- Reduced boilerplate for data fetching

**Why TailwindCSS?**
- Utility-first approach for rapid UI development
- Smaller bundle sizes with purging
- Consistent design system

**API Client Design:**
- Centralized axios instance in `src/api/client.ts`
- Type-safe API calls using TypeScript interfaces
- Environment-based API URL configuration

## Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:3001/api` (or configure via `.env`)

## Setup

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create a .env file in the project root folder and add:

- `VITE_API_URL=http://localhost:3001/api`


## Run Instructions

**Development mode:**
```bash
npm run dev
```
The app will be available at `http://localhost:3000`

**Production build:**
```bash
npm run build
```
Output will be in the `dist/` directory

**Preview production build:**
```bash
npm run preview
```

**Lint code:**
```bash
npm run lint
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type check with tsc and build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint on all source files |

## API Endpoints Used

The frontend expects the following API endpoints:

**Jobs:**
- `GET /api/jobs` - List jobs (optional status filter)
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs` - Create new job
- `PATCH /api/jobs/:id/status` - Update job status
- `POST /api/jobs/:id/appointments` - Create appointment
- `POST /api/jobs/:id/invoice` - Create invoice

**Customers:**
- `GET /api/customers` - List customers
- `POST /api/customers` - Create customer

**Technicians:**
- `GET /api/technicians` - List technicians

**Payments:**
- `POST /api/invoices/:id/payments` - Create payment

## Project Structure

```
src/
├── api/           # API client and endpoints
├── components/    # Reusable React components
├── hooks/         # Custom React hooks
├── pages/         # Page components
├── types/         # TypeScript type definitions
└── utils/         # Utility functions
```

## Environment Variables

- `VITE_API_URL` - Backend API base URL (default: `http://localhost:3001/api`)
