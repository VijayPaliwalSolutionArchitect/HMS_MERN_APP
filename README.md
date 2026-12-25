# SHIVAM ITCS — Hospital Management System (HMS)

**Product of SHIVAM ITCS**  
**Developers:** Vijay Paliwal & Ajay Paliwal

A full-stack, production-ready **Hospital Management System** built on the **MERN + TypeScript** stack with real-time Socket.IO events, Redis caching/pub-sub, role-based access control (RBAC), automated PDF generation, and Dockerized deployment.

---

## Key Highlights

- **5 Role-Based Portals**: Dedicated dashboards and workflows for **Admin**, **Doctor**, **Nurse**, **Patient**, and **Receptionist**.
- **11 Backend Domain Modules**: Auth, Staff, Patients, Appointments, Billing & Invoicing (PDF), Lab Orders & Results, Pharmacy & Dispensing, Inventory & Stock Movements, Medical Documents, Analytics, and Hospital Settings.
- **End-to-End Type Safety**: Strict TypeScript (`tsc --noEmit`) + Zod schema validation across both backend and frontend.
- **Modern Frontend**: React 18, Vite 5, Tailwind CSS, TanStack Query v5, Redux Toolkit, React Hook Form, Recharts, and Framer Motion.
- **Production Infrastructure**: Docker Compose (API, Nginx Frontend, MongoDB 7, Redis 7), GitHub Actions CI/CD, Trivy container scanning, Jest + `mongodb-memory-server` integration tests, and Vitest.

---

## Documentation

| Document | Description |
| :--- | :--- |
| [Architecture](docs/01-architecture.md) | System design, request lifecycle, RBAC, real-time Socket.IO + Redis, and security controls |
| [Project Structure](docs/02-structure.md) | Complete directory layout for `backend/`, `frontend/`, `docs/`, and `screens/` |
| [Features & Functionality](docs/03-features-and-functionality.md) | Detailed breakdown of modules, user roles, and API endpoints |
| [VS Code Setup](docs/04-vscode-setup.md) | Recommended extensions, TypeScript/ESLint configuration, and debugging |
| [Running & Deployment](docs/05-running-and-deployment.md) | Local development, Docker Compose, environment variables, and testing |
| [Screens Index](screens/README.md) | UI screenshot gallery & capture guide by role |

---

## Quick Start (Docker Compose)

```bash
# 1. Start MongoDB, Redis, Backend API (port 4451), and Frontend (port 5173)
docker compose up --build
```

- **Frontend Portal:** `http://localhost:5173`
- **Backend Health Check:** `http://localhost:4451/api/v1/health`

For manual local development without Docker, see [docs/05-running-and-deployment.md](docs/05-running-and-deployment.md).

---

## License

Licensed under the [Apache License 2.0](LICENSE).  
© SHIVAM ITCS — Developed by Vijay Paliwal & Ajay Paliwal.
