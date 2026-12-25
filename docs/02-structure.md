# Project Structure — SHIVAM ITCS HMS

**Product of SHIVAM ITCS** | **Developers:** Vijay Paliwal & Ajay Paliwal

---

## Root Directory

```text
HMSMern/
├── .github/
│   └── workflows/
│       ├── ci.yml                  # Lint, typecheck, Jest/Vitest tests, Docker build, Trivy scan
│       └── deploy.yml              # Production deployment workflow
├── backend/                        # Express 5 + TypeScript + Mongoose + Socket.IO API
├── frontend/                       # React 18 + Vite 5 + TypeScript + Tailwind CSS SPA
├── docs/                           # Architecture, structure, features, setup, and runbooks
├── screens/                        # UI screenshots & capture guide
├── docker-compose.yml              # Local development stack (API, Frontend, MongoDB, Redis)
├── docker-compose.prod.yml         # Production container orchestration
├── LICENSE                         # Apache 2.0 License
└── README.md                       # Project overview & quick start
```

---

## Backend Structure (`backend/`)

```text
backend/
├── src/
│   ├── app.ts                      # Express app, Helmet, CORS, rate limiter, health check
│   ├── server.ts                   # HTTP + Socket.IO bootstrap, DB/Redis init, cron jobs
│   ├── config/
│   │   ├── env.ts                  # Zod-validated environment variables
│   │   └── secrets.ts              # Local env vs AWS Secrets Manager loader
│   ├── db/
│   │   ├── mongoose.ts             # MongoDB connection & lifecycle
│   │   └── redis.ts                # ioredis client setup
│   ├── jobs/
│   │   ├── appointments.ts         # Scheduled appointment maintenance
│   │   └── inventory.ts            # Scheduled low-stock checks
│   ├── middleware/
│   │   ├── auditLog.ts             # Audit trail middleware
│   │   ├── authenticate.ts         # JWT verification
│   │   ├── authorize.ts            # Role-based access control (+ authorize.test.ts)
│   │   ├── errorHandler.ts         # Global error formatter
│   │   ├── rateLimiter.ts          # Rate limiting
│   │   └── requestLogger.ts        # Winston logger
│   ├── migrations/
│   │   └── 001-consolidate-auth.ts # Auth schema migration script
│   ├── models/                     # Mongoose schemas (16 models)
│   │   ├── Appointment.ts
│   │   ├── AuditLog.ts             (+ AuditLog.test.ts)
│   │   ├── Department.ts
│   │   ├── Doctor.ts
│   │   ├── Document.ts
│   │   ├── Drug.ts
│   │   ├── InventoryItem.ts
│   │   ├── Invoice.ts
│   │   ├── LabOrder.ts
│   │   ├── LabResult.ts
│   │   ├── Nurse.ts
│   │   ├── Patient.ts
│   │   ├── Prescription.ts
│   │   ├── Receptionist.ts
│   │   ├── RefreshToken.ts
│   │   ├── Settings.ts
│   │   ├── StockMovement.ts
│   │   └── User.ts
│   ├── modules/                    # Domain modules (router, controller, service, schema, tests)
│   │   ├── analytics/
│   │   ├── appointments/
│   │   ├── auth/
│   │   ├── billing/
│   │   ├── documents/
│   │   ├── inventory/
│   │   ├── lab/
│   │   ├── patients/
│   │   ├── pharmacy/
│   │   ├── settings/
│   │   └── staff/
│   ├── routes/
│   │   └── index.ts                # Mounts all 11 modules under /api/v1
│   ├── services/
│   │   ├── emailService.ts         # Nodemailer PDF attachment sender
│   │   └── pdfService.ts           # A4 PDF generator via pdf-lib
│   ├── socket/
│   │   └── index.ts                # Socket.IO server & Redis adapter
│   ├── tests/
│   │   └── health.test.ts          # Health endpoint integration test
│   └── types/
│       └── api.ts                  # Shared API response types
├── Dockerfile
├── jest.config.js
├── package.json
├── tsconfig.json
└── tsconfig.test.json
```

---

## Frontend Structure (`frontend/`)

```text
frontend/
├── public/
│   ├── favicon.ico                 # SHIVAM ITCS brand favicon
│   └── logo.png                    # SHIVAM ITCS brand logo
├── src/
│   ├── App.tsx                     # Root providers + role-based routing
│   ├── main.tsx                    # React entry point
│   ├── components/
│   │   ├── Auth/
│   │   │   └── AuthInitializer.tsx # Session restoration on app load
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx       # Sidebar + Topbar shell
│   │   │   ├── ProtectedRoute.tsx  # Role & auth route guard
│   │   │   ├── Sidebar.tsx         # Collapsible role-filtered navigation
│   │   │   └── Topbar.tsx          # Search, theme toggle, user status
│   │   ├── Shared/                 # Reusable domain components
│   │   │   ├── AlertItem.tsx
│   │   │   ├── AppointmentCard.tsx
│   │   │   ├── AppointmentRow.tsx
│   │   │   ├── DataTable.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── KpiCard.tsx
│   │   │   ├── LoadingSkeleton.tsx
│   │   │   ├── StatBar.tsx
│   │   │   └── StatusBadge.tsx
│   │   └── ui/                     # Base UI primitives (button, card, dialog, input, etc.)
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useEntitySelectData.ts
│   │   └── usePermissions.ts
│   ├── lib/
│   │   ├── api.ts                  # Axios instance with token refresh interceptors
│   │   ├── format.ts               # Date & currency formatters
│   │   ├── queryClient.ts          # TanStack Query client config
│   │   ├── socket.ts               # Socket.IO client wrapper
│   │   └── utils.ts                # Tailwind class merge helper
│   ├── pages/
│   │   ├── admin/                  # Dashboard, Patients, Staff, Billing, Lab, Pharmacy, Inventory, Documents, Analytics, Settings
│   │   ├── doctor/                 # Dashboard, Schedule, LabOrders, Prescriptions, Documents
│   │   ├── nurse/                  # Dashboard, DispensingQueue, InventoryView
│   │   ├── patient/                # Dashboard, BookAppointment, Appointments, Billing, InvoiceDetail, LabResults, LabResultDetail, Prescriptions, Documents
│   │   └── public/                 # SignIn, SignUp, Unauthorized, NotFound
│   ├── store/                      # Redux Toolkit auth store & typed hooks
│   ├── styles/
│   │   └── globals.css             # Tailwind base & CSS design tokens
│   └── types/                      # TypeScript interfaces (billing, documents, inventory, lab, pharmacy)
├── Dockerfile
├── index.html
├── nginx.conf
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```
