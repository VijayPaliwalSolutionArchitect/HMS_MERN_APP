# Security Policy — SHIVAM ITCS HMS

## Built-In Security Controls

- **HTTP Hardening**: `helmet` Content Security Policy and security headers enabled in `backend/src/app.ts`.
- **CORS**: Origin allowlist controlled by `CORS_ORIGINS` with `credentials: true`.
- **Authentication & RBAC**: Short-lived JWT access tokens, refresh token rotation (`RefreshToken` model), `bcryptjs` password hashing, and route-level `authorize(roles)` guards.
- **Input Validation**: Strict **Zod** validation on all environment variables and API payloads.
- **Audit Trail**: Sensitive operations are recorded in `AuditLog`.
- **Production Secrets**: Loaded from **AWS Secrets Manager** when `NODE_ENV=production`.
- **Container Scanning**: Automated **Trivy** vulnerability scanning (`CRITICAL,HIGH`) in `.github/workflows/ci.yml`.

## Reporting a Vulnerability

If you discover a security issue, please do **not** open a public GitHub issue. Contact the **SHIVAM ITCS** maintainers (**Vijay Paliwal & Ajay Paliwal**) directly via GitHub security advisories or private repository contact.
