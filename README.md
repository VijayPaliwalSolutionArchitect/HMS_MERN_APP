<div align="center">
  <img src="frontend/public/logo.png" alt="SHIVAM ITCS Logo" width="88" />
  <h1>SHIVAM ITCS — Hospital Management System (HMS)</h1>
  <p>
    <strong>Enterprise-Grade Full-Stack MERN + TypeScript Healthcare Operations Platform</strong>
  </p>
  <p>
    <em>A Product of <strong>SHIVAM ITCS</strong> &bull; Engineered by <strong>Vijay Paliwal</strong> &amp; <strong>Ajay Paliwal</strong></em>
  </p>

  <p>
    <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
    <img src="https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express 5" />
    <img src="https://img.shields.io/badge/MongoDB-7-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB 7" />
    <img src="https://img.shields.io/badge/Redis-7-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis 7" />
    <img src="https://img.shields.io/badge/Socket.IO-4.7-010101?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.IO" />
    <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
    <img src="https://img.shields.io/badge/License-Apache%202.0-blue?style=for-the-badge" alt="Apache 2.0" />
  </p>
</div>

---

## Overview

**SHIVAM ITCS HMS** is a full-stack, production-ready Hospital Management System built with **MongoDB, Express 5, React 18 (Vite), Node.js, TypeScript, Tailwind CSS, Redis, and Socket.IO**. It unifies clinical, operational, financial, and inventory workflows into a single secure, role-based platform.

### Why This Platform Stands Out
- **End-to-End Type Safety**: Strict TypeScript (`tsc --noEmit`) + **Zod** schema validation across both API and UI.
- **Modular Domain Architecture**: 11 isolated backend modules (`router → schema → controller → service`) with Mongoose 8 models and audit logging.
- **Real-Time & Event-Driven**: Socket.IO with `@socket.io/redis-adapter` for live updates plus `node-cron` background jobs for appointments and low-stock monitoring.
- **Automated Document & Email Pipeline**: Server-side A4 PDF generation (`pdf-lib`) and SMTP attachment delivery (`nodemailer`).
- **Production Infrastructure**: Multi-stage Dockerfiles, Nginx reverse proxy, `docker-compose.yml` / `docker-compose.prod.yml`, and GitHub Actions CI with **Trivy** vulnerability scanning.
- **Verified Quality**: 13 Jest + Supertest + `mongodb-memory-server` integration suites (**199 passing tests**).

---

## Role-Based Portals

| Role | Workspace | Core Capabilities |
| :--- | :--- | :--- |
| **Admin** | `/admin/*` | Executive KPIs, revenue MTD, patient & staff CRUD, billing, lab & pharmacy management, inventory control, documents, Recharts analytics, system settings |
| **Receptionist** | `/admin/*` | Front-desk patient onboarding, appointment coordination, and billing/invoicing |
| **Doctor** | `/doctor/*` | Daily schedule, clinical appointments, lab test ordering, prescription writing, and medical document issuance |
| **Nurse** | `/nurse/*` & `/admin/lab` | Clinical care dashboard, **pharmacy dispensing queue**, lab sample/result updates, and ward inventory monitoring |
| **Patient** | `/patient/*` | Self-service portal: appointment booking, invoice & payment tracking, lab result reports, prescriptions, and downloadable PDF documents |

---

## Architecture & Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite 5, Tailwind CSS, Redux Toolkit, TanStack Query v5, React Hook Form + Zod, Recharts, Framer Motion, Lucide Icons |
| **Backend** | Node.js, Express 5, TypeScript, Mongoose 8, Zod, JWT + Refresh Token Rotation (`bcryptjs`), Winston, `pdf-lib`, `nodemailer`, `node-cron` |
| **Data & Real-Time** | MongoDB 7, Redis 7 (`ioredis`), Socket.IO 4.7 (`@socket.io/redis-adapter`) |
| **Security** | Helmet CSP headers, strict CORS allowlist, rate limiting, RBAC `authorize()` middleware, `AuditLog` trail, AWS Secrets Manager (production) |
| **Testing & DevOps** | Jest 30, Supertest, `mongodb-memory-server`, Vitest, ESLint, Docker Compose, GitHub Actions CI/CD, Trivy |

---

## Quick Start

### Option 1: Docker Compose (Recommended)
Starts **MongoDB 7**, **Redis 7**, **Backend API (`:4451`)**, and **Frontend (`:5173`)**:
```bash
git clone https://github.com/VijayPaliwalSolutionArchitect/HMS_MERN_APP.git
cd HMS_MERN_APP
docker compose up --build
```
- **Web Portal:** `http://localhost:5173`
- **API Health Check:** `http://localhost:4451/api/v1/health`

### Option 2: Local Development (Without Docker)
1. Ensure **MongoDB** (`localhost:27017`) and **Redis** (`localhost:6379`) are running.
2. Copy `backend/.env.example` to `backend/.env` and configure your secrets.
3. Start backend & frontend in separate terminals:
```bash
# Terminal 1 — Backend
cd backend
npm ci
npm run dev

# Terminal 2 — Frontend
cd frontend
npm ci
npm run dev
```

---

## Verification & Testing

```bash
# Backend: Typecheck, Lint, Build, and 199 Integration Tests
cd backend
npm run typecheck && npm run lint && npm run build && npm test -- --runInBand

# Frontend: Typecheck, Lint, Build
cd frontend
npm run typecheck && npm run lint && npm run build
```

---

## Documentation & Screens

| Document | Description |
| :--- | :--- |
| [System Architecture](docs/01-architecture.md) | Mermaid architecture diagram, middleware pipeline, Socket.IO + Redis, and frontend state |
| [Project Structure](docs/02-structure.md) | Complete directory tree for `backend/`, `frontend/`, `docs/`, and `screens/` |
| [Features & Functionality](docs/03-features-and-functionality.md) | Role access matrix and all 11 domain module specifications |
| [VS Code Setup](docs/04-vscode-setup.md) | Recommended extensions, workspace settings, and debug configurations |
| [Running & Deployment](docs/05-running-and-deployment.md) | Environment variables, local/Docker runbooks, and CI/CD pipeline |
| [UI Screens Guide](screens/README.md) | Screenshot gallery index and capture guidelines |
| [Contributing](CONTRIBUTING.md) | Development workflow and code quality standards |
| [Security Policy](SECURITY.md) | Security architecture and vulnerability reporting |

---

<div align="center">
  <p>
    <strong>SHIVAM ITCS</strong> &bull; Built with precision by <strong>Vijay Paliwal</strong> &amp; <strong>Ajay Paliwal</strong>
  </p>
  <p>
    Licensed under the <a href="LICENSE">Apache License 2.0</a>
  </p>
</div>
