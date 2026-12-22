# 01. Project Overview

## Introduction

**Rakonex OpenProject** (branded as **Rakonex** / **Rakonex Infotech**) is a full-stack web-based Project Management System built on **Laravel 13** (PHP 8.4) and **React 19** connected via **Inertia.js**. It provides an integrated workspace for managing client companies, projects, tasks (list and Kanban board views), time tracking, team collaboration, invoicing, and financial/time reporting.

The application is tailored for software development teams and service agencies, with centralized **Qatar localization** (`QAR` currency, `Asia/Qatar` timezone, Qatar phone/address fields) and a **Workloom-inspired Light Mode UI** powered by Mantine UI and Geist typography.

---

## Purpose and Objectives

- **Centralize Project Operations:** Combine project planning, task execution, client access, time logging, notes, and invoicing into a single platform.
- **Streamline Team & Client Collaboration:** Allow internal team members (admins, managers, developers, designers, QA) and external clients to collaborate on shared projects while keeping internal tasks (`hidden_from_clients`) and rates private.
- **Track Billable & Fixed-Price Work:** Support both hourly and fixed-price billing models at the project and task levels, feeding directly into invoice generation and profitability reports.
- **Provide Fast SPA-Like Navigation:** Use Inertia.js to deliver single-page-application responsiveness while retaining Laravel's server-side routing, validation, and authorization.

---

## Problems the Application Solves

| Challenge | How Rakonex OpenProject Solves It |
|---|---|
| Fragmented tools for tasks, time, and billing | Unifies Kanban/list task boards, live timers, manual time logs, invoices, and reports in one database. |
| Exposing internal discussions or rates to clients | Supports `hidden_from_clients` tasks, internal project channels, and role-based permission checks (`view user rate`, `view time logs`). |
| Manual invoice calculation from time logs | Automatically pulls un-invoiced billable tasks and logged hours by client company and project into PDF invoices. |
| Lack of project-level expense vs. revenue visibility | *Logged Time Sum* and *Fixed Price Sum* reports calculate logged hours, user cost, project rate, expense, and profit per user/project. |
| Unstructured sensitive project credentials/notes | Includes per-project **Notes** with optional client/server passcode locking (`PBKDF2-SHA256` + Laravel `Encrypter`). |

---

## Intended Users

1. **Administrators / Owners:** Full system control—manage users, roles, permissions, client companies, projects, invoices, reports, task priorities, labels, and owner company settings.
2. **Project Managers:** Oversee projects, task groups, tasks, team assignments, notes, and time/fixed-price reports.
3. **Developers & Designers:** Manage assigned tasks, log time (via live timer or manual entry), collaborate via comments and `@mentions`, upload attachments, and create/edit project notes.
4. **QA Engineers:** View projects, create/edit tasks, log time, and comment on tasks (note: in the default `PermissionSeeder`, `qa engineer` role is created and its permission template is defined in `PermissionService`, though permissions must be assigned via Settings → Roles if not seeded automatically).
5. **Clients:** Log into a scoped view of their company's projects, view non-hidden tasks, create tasks, view comments/time logs, and view project notes.

---

## Main Capabilities

- **Dashboard:** Active focus project card, overdue/completed/assigned task counters, active projects list, overall completion progress, personal task queue, and recent comments.
- **Projects & Tasks:** Project cards with favourite toggles, progress bars, team access control, List/Kanban task views, task groups, priorities, labels, due dates, time estimation, file attachments with thumbnails, comments with `@mentions`, task audit history, and archive/restore support.
- **Project Notes:** Per-project rich-text notes with optional passcode lock/unlock protection.
- **My Work:** Personal *Tasks* view (grouped by project with priority sorting) and *Activity* timeline across accessible projects.
- **Clients & Team Management:** Client user accounts, client companies (with currency, tax/VAT, bank/IBAN, and Qatar address fields), internal users, and hourly rates.
- **Invoicing:** Create, edit, archive, restore, update status (`new`, `sent`, `paid`), download, and print PDF invoices.
- **Reports:** *Logged Time Sum*, *Daily Logged Time*, and *Fixed Price Sum* with project, user, date-range, billable, and completed filters.
- **Settings:** Owner company profile & logo, Roles & Permissions, Labels, and Task Priorities.

---

## Technology Stack Summary

| Layer | Technology |
|---|---|
| **Backend Framework** | Laravel 13 (`^13.23`) on PHP `^8.4` |
| **Frontend Framework** | React (`^19.2.0`) + Vite (`^8.3.6`) |
| **SPA Bridge** | Inertia.js (`inertiajs/inertia-laravel` `^3.0` + `@inertiajs/react` `^3.11.0`) |
| **UI Component Library** | Mantine (`^9.7.5`) + Tabler Icons (`^3.50.0`) |
| **Database** | MySQL (compatible with MariaDB) |
| **Authentication** | Laravel Sanctum (`^4.3`) + Laravel Socialite (`^5.31` for Google OAuth) |
| **Authorization** | Spatie Laravel Permission (`^8.4`) |
| **State Management** | Zustand (`^5.0.16`) + Immer (`^11.2.9`) |

See [03. Technology Stack](03-technology-stack.md) for the complete dependency breakdown.

---

## System Requirements

### Local Development (Windows 11 + Wampserver)
- **OS:** Windows 11
- **Web Server / Stack:** Wampserver (Apache + MySQL + PHP)
- **PHP:** `8.4` or higher (with extensions: `bcmath`, `ctype`, `fileinfo`, `gd`, `json`, `mbstring`, `openssl`, `pdo_mysql`, `tokenizer`, `xml`)
- **Composer:** `2.x`
- **Node.js & npm:** Node.js `18+` / `20+` / `22+` and `npm`
- **Database:** MySQL `8.0+` / `9.x` or MariaDB `10.6+`

### Production Hosting
- **PHP:** `8.4.1+` (verified in `vendor/composer/platform_check.php`)
- **Web Server:** Apache with `mod_rewrite` enabled (or Nginx configured for Laravel `public/index.php`)
- **Database:** MySQL / MariaDB
- **SSL:** HTTPS certificate (recommended for Sanctum session cookies and OAuth callbacks)
