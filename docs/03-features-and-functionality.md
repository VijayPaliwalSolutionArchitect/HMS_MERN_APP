# Features & Functionality — SHIVAM ITCS HMS

**Product of SHIVAM ITCS** | **Developers:** Vijay Paliwal & Ajay Paliwal

---

## 1. User Roles & Access Matrix

| Role | Primary Workspace | Capabilities |
| :--- | :--- | :--- |
| **Admin** | `/admin/*` | Full hospital oversight: KPI dashboard, patient & staff CRUD, billing, lab & pharmacy management, inventory control, document management, analytics, and system settings. |
| **Receptionist** | `/admin/*` | Front-desk operations: patient registration/management, appointment coordination, and billing/invoicing. |
| **Doctor** | `/doctor/*` | Clinical workflow: daily schedule & appointments, ordering lab tests, issuing prescriptions, and generating/issuing patient medical documents. |
| **Nurse** | `/nurse/*` & `/admin/lab` | Care & dispensing: nurse dashboard, pharmacy dispensing queue, lab sample/result management, and inventory stock monitoring. |
| **Patient** | `/patient/*` | Self-service portal: book/view appointments, view & pay/track invoices, view lab results, view prescriptions, and download medical documents. |

---

## 2. Core Functional Modules

### A. Authentication & Security (`/api/v1/auth`)
- JWT access tokens + HTTP-only/stored refresh token rotation (`RefreshToken` model).
- Password hashing via `bcryptjs`.
- Role-based route protection on both backend (`authorize(['admin', ...])`) and frontend (`ProtectedRoute`).
- Automatic session restoration via `AuthInitializer`.

### B. Patient & Staff Management (`/api/v1/patients`, `/api/v1/`)
- Unified `User` identity linked to role-specific profiles (`Patient`, `Doctor`, `Nurse`, `Receptionist`) and `Department`.
- Searchable, paginated `DataTable` views for Admin and clinical staff.

### C. Appointment Scheduling (`/api/v1/appointments`)
- Patients can book appointments with available doctors.
- Doctors manage their schedule (`/doctor/schedule`).
- Automated background maintenance via `jobs/appointments.ts`.

### D. Billing & Invoicing (`/api/v1/billing`)
- Create and manage itemized patient invoices (`Invoice` model).
- Track payment statuses (`StatusBadge`), revenue MTD metrics on Admin Dashboard, and patient invoice detail views (`/patient/billing/:id`).

### E. Laboratory Management (`/api/v1/lab`)
- Doctors place lab orders (`/doctor/lab` -> `LabOrder`).
- Admin & Nurses process lab orders and record results (`/admin/lab` -> `LabResult`).
- Patients view their lab results and detailed reports (`/patient/lab/:id`).

### F. Pharmacy & Dispensing (`/api/v1/pharmacy`)
- Drug catalog management (`Drug` model) by Admin (`/admin/pharmacy`).
- Doctors write prescriptions (`/doctor/prescriptions` -> `Prescription`).
- Nurses fulfill medications through a dedicated **Dispensing Queue** (`/nurse/dispensing`).
- Patients view active and past prescriptions (`/patient/prescriptions`).

### G. Inventory & Stock Control (`/api/v1/inventory`)
- Track medical supplies & equipment (`InventoryItem`) and every stock change (`StockMovement`).
- Low-stock alerts surfaced on Admin & Nurse dashboards and checked periodically by `jobs/inventory.ts`.

### H. Medical Documents & PDF Generation (`/api/v1/documents`)
- Doctors and Admins issue official medical documents (`Document` model).
- Server-side A4 PDF generation (`pdf-lib`) and optional email delivery with PDF attachments (`nodemailer`).

### I. Analytics & Settings (`/api/v1/analytics`, `/api/v1/settings`)
- Visualized hospital KPIs and trends using `recharts` (`/admin/analytics`).
- Configurable hospital-wide settings (`Settings` model) and `AuditLog` tracking.
