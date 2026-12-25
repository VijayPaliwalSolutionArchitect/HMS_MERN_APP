# Contributing to SHIVAM ITCS HMS

Thank you for contributing to **SHIVAM ITCS — Hospital Management System**!

## Development Workflow

1. **Fork & Branch**: Create a feature branch from `main` (e.g., `feature/lab-report-export` or `fix/billing-tax-calc`).
2. **Code Standards**:
   - Strict TypeScript (`npm run typecheck` must pass with zero errors in both `backend/` and `frontend/`).
   - Validate all API inputs with **Zod** schemas inside `backend/src/modules/<module>/schema.ts`.
   - Enforce RBAC via `authenticate` and `authorize([...])` on all protected routes.
   - Never commit `.env` files, API keys, or secrets.
3. **Testing**:
   - Add or update Jest + Supertest integration tests for backend changes (`cd backend && npm test -- --runInBand`).
   - Verify frontend build (`cd frontend && npm run build`).
4. **Pull Request**:
   - Summarize what changed, why, and how it was verified.
   - Ensure GitHub Actions CI checks pass before requesting review.

---
**SHIVAM ITCS** — Maintained by Vijay Paliwal & Ajay Paliwal.
