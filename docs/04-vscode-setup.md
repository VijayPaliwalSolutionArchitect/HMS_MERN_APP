# VS Code Setup Guide — SHIVAM ITCS HMS

**Product of SHIVAM ITCS** | **Developers:** Vijay & Ajay Paliwal

---

## 1. Prerequisites

- **Node.js**: v20 LTS (or v22+)
- **npm**: v10+
- **MongoDB**: Local MongoDB 7+ or MongoDB Atlas URI (or Docker Desktop)
- **Redis**: Local Redis 7+ (or Docker Desktop)
- **VS Code**: Latest stable release

---

## 2. Recommended VS Code Extensions

Install these extensions for the best TypeScript, Tailwind CSS, and ESLint experience:

| Extension | ID | Purpose |
| :--- | :--- | :--- |
| **ESLint** | `dbaeumer.vscode-eslint` | Real-time lint diagnostics for backend & frontend |
| **Tailwind CSS IntelliSense** | `bradlc.vscode-tailwindcss` | Autocomplete & hover previews for Tailwind classes |
| **Prettier - Code formatter** | `esbenp.prettier-vscode` | Consistent formatting |
| **Docker** | `ms-azuretools.vscode-docker` | Manage `docker-compose.yml` containers |
| **MongoDB for VS Code** | `mongodb.mongodb-vscode` | Inspect collections & documents directly |

---

## 3. Recommended `.vscode/settings.json`

Create `.vscode/settings.json` in the project root if you want consistent workspace formatting and TypeScript checks:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "eslint.workingDirectories": ["backend", "frontend"],
  "typescript.tsdk": "frontend/node_modules/typescript/lib",
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"],
    ["cn\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

---

## 4. Recommended `.vscode/launch.json` (Debugging)

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Backend (ts-node)",
      "type": "node",
      "request": "launch",
      "cwd": "${workspaceFolder}/backend",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "dev"],
      "console": "integratedTerminal",
      "skipFiles": ["<node_internals>/**"]
    }
  ]
}
```

---

## 5. Useful Integrated Terminal Commands

- **Backend typecheck & tests:**
  ```bash
  cd backend
  npm run typecheck
  npm run lint
  npm test
  ```
- **Frontend typecheck & build:**
  ```bash
  cd frontend
  npm run typecheck
  npm run lint
  npm run build
  ```
