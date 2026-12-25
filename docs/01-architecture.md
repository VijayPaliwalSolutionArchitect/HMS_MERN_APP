# System Architecture — SHIVAM ITCS HMS

**Product of SHIVAM ITCS** | **Developers:** Vijay Paliwal & Ajay Paliwal

---

## 1. High-Level Architecture

SHIVAM ITCS HMS follows a **decoupled client–server architecture** with a modular Express 5 TypeScript REST + WebSocket backend and a React 18 TypeScript SPA frontend.

```mermaid
flowchart LR
    Client["React 18 + Vite SPA<br/>(Redux Toolkit + TanStack Query)"]
    Nginx["Nginx / Reverse Proxy"]
    API["Express 5 API Server<br/>(TypeScript + Zod)"]
    WS["Socket.IO Server<br/>(@socket.io/redis-adapter)"]
    Mongo[("MongoDB 7<br/>(Mongoose 8)")]
    Redis[("Redis 7<br/>(Rate Limit / Pub-Sub)")]
    Cron["Background Cron Jobs<br/>(Appointments & Inventory)"]

    Client -->|"HTTPS / REST (/api/v1)"| Nginx
    Client <-->|"WSS / Socket.IO"| Nginx
    Nginx --> API
    Nginx --> WS
    API --> Mongo
    API --> Redis
    WS --> Redis
    Cron --> Mongo
```

---

## 2. Backend Architecture (`backend/src/`)

Each business domain is isolated inside `backend/src/modules/<domain>/` using a consistent 4-file pattern:

1. **`router.ts`** — Express route definitions + `authenticate` and `authorize(roles)` middleware.
2. **`schema.ts`** — Zod request/query validation schemas.
3. **`controller.ts`** — HTTP request parsing, response formatting (`{ success, data }`), and error forwarding.
4. **`service.ts`** — Business logic, Mongoose queries, audit logging, and side effects (PDF/email/Socket.IO).

### Security & Middleware Pipeline (`backend/src/app.ts`)
1. `helmet` — Strict Content Security Policy and HTTP security headers.
2. `cors` — Origin allowlist driven by `CORS_ORIGINS` with `credentials: true`.
3. `express.json` / `express.urlencoded` (10 MB limit) + `cookie-parser`.
4. `requestLogger` — Structured Winston HTTP request logging.
5. `rateLimiter` — Request throttling.
6. `authenticate` — JWT Bearer access token verification + refresh token rotation (`RefreshToken` model).
7. `authorize` — Role-based access control (`admin`, `doctor`, `nurse`, `patient`, `receptionist`).
8. `auditLog` — Records sensitive state-changing actions to `AuditLog`.
9. `errorHandler` — Centralized error normalization (Zod validation errors, Mongoose errors, HTTP errors).

### Background Jobs & Services
- **`jobs/appointments.ts` & `jobs/inventory.ts`** — Scheduled `node-cron` tasks for appointment reminders/status checks and low-stock inventory alerts.
- **`services/pdfService.ts`** — Generates A4 medical documents and invoices using `pdf-lib`.
- **`services/emailService.ts`** — Dispatches transactional emails with PDF attachments via `nodemailer` (gracefully no-ops in local dev if SMTP env vars are unset).
- **`config/secrets.ts`** — Loads secrets from environment variables in `development`/`test` and from AWS Secrets Manager in `production`.

---

## 3. Frontend Architecture (`frontend/src/`)

- **State Management**:
  - **Server State**: `@tanstack/react-query` v5 (`lib/queryClient.ts`) handles caching, background refetching, and mutations.
  - **Auth / Client State**: Redux Toolkit (`store/authSlice.ts`) + `AuthInitializer.tsx` manages user session and JWT access token.
- **Routing & RBAC**:
  - `App.tsx` defines public routes (`/sign-in`, `/sign-up`, `/unauthorized`) and role-guarded nested routes (`/admin/*`, `/doctor/*`, `/nurse/*`, `/patient/*`) via `ProtectedRoute.tsx` and `usePermissions.ts`.
- **UI & Design System**:
  - Tailwind CSS + `class-variance-authority` + `clsx` + `tailwind-merge`.
  - Reusable primitives in `components/ui/` and domain widgets in `components/Shared/` (`DataTable`, `KpiCard`, `StatusBadge`, `AppointmentCard`, `AlertItem`, `StatBar`).
  - Dark mode toggle persisted in `localStorage` via `Topbar.tsx`.
