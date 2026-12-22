# Rakonex OpenProject Documentation Index

Welcome to the complete technical and user documentation for **Rakonex OpenProject** (branded as **Rakonex** / **Rakonex Infotech**). All documentation in this directory is derived directly from the project source code, migrations, routes, controllers, and React components.

---

## Documentation Directory

| # | Document | Audience | Summary |
|---|---|---|---|
| 01 | [Project Overview](01-project-overview.md) | All | Purpose, capabilities, user roles, and system requirements. |
| 02 | [System Architecture](02-system-architecture.md) | Developers | Inertia.js monolith, request lifecycle, auth flow, directory structure. |
| 03 | [Technology Stack](03-technology-stack.md) | Developers | Exact PHP/Laravel & React/Vite/Mantine dependencies and roles. |
| 04 | [Installation Guide](04-installation-guide.md) | Developers | Windows 11 + Wampserver local setup with PowerShell commands. |
| 05 | [Modules & Features](05-modules-and-features.md) | All | Detailed breakdown of all 13 application modules. |
| 06 | [Roles & Permissions](06-roles-and-permissions.md) | Admins / Devs | Sanctum auth, Spatie roles, and full role-permission matrix. |
| 07 | [Database Structure](07-database-structure.md) | Developers | ER diagram, tables, columns, FKs, pivots, and indexes. |
| 08 | [Frontend Architecture](08-frontend-architecture.md) | Frontend Devs | React 19, Vite 8, Mantine 9, Zustand stores, and CSS tokens. |
| 09 | [Backend Architecture](09-backend-architecture.md) | Backend Devs | Routes, controllers, FormRequests, middleware, and services. |
| 10 | [Application Workflows](10-application-workflows.md) | All | End-to-end flows for projects, tasks, invoicing, and reports. |
| 11 | [Environment & Configuration](11-environment-configuration.md) | Admins / Devs | `.env` settings, mail, storage, queues, and integrations. |
| 12 | [Deployment Guide](12-deployment-guide.md) | Admins / DevOps | Production build, Hostinger deployment, SSL, and rollback. |
| 13 | [Troubleshooting](13-troubleshooting.md) | All | Common Composer, npm, Vite, MySQL, Inertia, and hosting fixes. |
| 14 | [Maintenance Guide](14-maintenance-guide.md) | Developers | Testing (`php artisan test`), backups, cache, and Git workflow. |
| 15 | [User Guide](15-user-guide.md) | End Users | Step-by-step usage manual with application screenshots. |

---

## Recommended Reading Order

### For New Developers
1. [01. Project Overview](01-project-overview.md)
2. [04. Installation Guide](04-installation-guide.md)
3. [02. System Architecture](02-system-architecture.md) & [03. Technology Stack](03-technology-stack.md)
4. [07. Database Structure](07-database-structure.md)
5. [08. Frontend Architecture](08-frontend-architecture.md) & [09. Backend Architecture](09-backend-architecture.md)
6. [14. Maintenance Guide](14-maintenance-guide.md)

### For Project Administrators & Stakeholders
1. [01. Project Overview](01-project-overview.md)
2. [05. Modules & Features](05-modules-and-features.md)
3. [06. Roles & Permissions](06-roles-and-permissions.md)
4. [15. User Guide](15-user-guide.md)
5. [12. Deployment Guide](12-deployment-guide.md) & [11. Environment & Configuration](11-environment-configuration.md)

---

## Technology Stack Summary
- **Backend:** PHP `^8.4`, Laravel `^13.23`, Laravel Sanctum `^4.3`, Spatie Permission `^8.4`, MySQL
- **Frontend:** React `^19.2.0`, Vite `^8.3.6`, Inertia.js `^3.11.0`, Mantine UI `^9.7.5`, Zustand `^5.0.16`
