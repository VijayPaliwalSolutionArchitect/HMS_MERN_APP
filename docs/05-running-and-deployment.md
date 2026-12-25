# Running & Deployment Guide — SHIVAM ITCS HMS

**Product of SHIVAM ITCS** | **Developers:** Vijay & Ajay Paliwal

---

## 1. Environment Variables (`backend/.env`)

In `development` and `test` modes, `backend/src/config/env.ts` and `backend/src/config/secrets.ts` read configuration from environment variables. Create `backend/.env` (never commit this file to git):

```env
NODE_ENV=development
PORT=4451
CORS_ORIGINS=http://localhost:5173
LOG_LEVEL=info

# Database & Cache
MONGODB_URI=mongodb://localhost:27017/hms
REDIS_URL=redis://localhost:6379

# JWT Secrets (use strong random strings in non-dev environments)
JWT_SECRET=replace-with-strong-access-secret
JWT_REFRESH_SECRET=replace-with-strong-refresh-secret

# Optional Email (SMTP) for PDF document delivery
EMAIL_HOST=
EMAIL_PORT=587
EMAIL_USER=
EMAIL_PASS=
```

> **Production Note:** When `NODE_ENV=production`, `backend/src/config/secrets.ts` fetches `MONGODB_URI`, `REDIS_URL`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `AWS_SES_FROM_EMAIL`, and `AWS_S3_BUCKET` from **AWS Secrets Manager** (`AWS_REGION` + `AWS_SECRET_NAME`).

---

## 2. Option A: Run Locally Without Docker

### Terminal 1 — Backend
```bash
cd backend
npm install
npm run dev
```
The API server starts on `http://localhost:4451` (health check: `GET /api/v1/health`).

### Terminal 2 — Frontend
```bash
cd frontend
npm install
npm run dev
```
The Vite dev server starts on `http://localhost:5173`.

> **Demo Accounts (`npm run seed`):** In development (`AUTO_SEED_DEMO=true`), the backend automatically seeds demo accounts on startup (or run `cd backend && npm run seed`):
> - **Admin**: `admin@shivamitcs.org` / `Admin@1234`
> - **Patient**: `patient@shivamitcs.org` / `Patient@1234`
> - **Doctor**: `doctor@shivamitcs.org` / `Doctor@1234`
> - **Nurse**: `nurse@shivamitcs.org` / `Nurse@1234`
> - **Receptionist**: `reception@shivamitcs.org` / `Reception@1234`

---

## 3. Option B: Run with Docker Compose (Recommended)

Starts **MongoDB 7**, **Redis 7**, **Backend API (`:4451`)**, and **Nginx Frontend (`:5173`)**:

```bash
# Development
docker compose up --build

# Production
docker compose -f docker-compose.prod.yml up -d --build
```

---

## 4. Running Automated Tests & Quality Checks

### Backend (Jest + Supertest + `mongodb-memory-server`)
```bash
cd backend
npm run typecheck
npm run lint
npm test
npm run test:coverage
```

### Frontend (Vitest + TypeScript + Vite)
```bash
cd frontend
npm run typecheck
npm run lint
npm test
npm run build
```

---

## 5. CI/CD Pipeline (`.github/workflows/ci.yml`)

Every push to `main` or `feature/**` automatically runs:
1. **Backend job**: `npm ci` -> `lint` -> `typecheck` -> `test:coverage` -> `docker build` -> **Trivy** (`CRITICAL,HIGH` vulnerability scan).
2. **Frontend job**: `npm ci` -> `lint` -> `typecheck` -> `npm test` -> `npm run build`.
