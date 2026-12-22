# 10. Application Workflows

This document outlines the core end-to-end workflows implemented in Rakonex OpenProject.

---

## 1. User & Role Assignment Workflow
1. An Admin opens **Users → Create** (`/users/create`).
2. `StoreUserRequest` validates `name`, `job_title`, `phone` (`PhoneNumber`), `rate`, `email` (`email:rfc,dns`, unique), `password` (`min:8|confirmed`), `roles` (`min:1`), and optional `avatar`.
3. `UserController@store` creates the `User`, stores the avatar via `UserService::storeOrFetchAvatar()`, and assigns Spatie roles (`syncRoles`).
4. On subsequent requests, `HandleInertiaRequests` caches the user's roles and permissions for 300 seconds.

---

## 2. Client Company & Client User Workflow
1. Admin creates a **Client Company** (`/clients/companies/create`) with Qatar/international address fields, billing currency (`currency_id`), contact details, and tax/bank fields.
2. Admin creates a **Client User** (`/clients/users/create`) and associates them with one or more `client_companies` (`client_company` pivot table).
3. When that client logs in, `PermissionService::projectsThatUserCanAccess()` automatically scopes their view to projects belonging to their linked client companies.

---

## 3. Project Creation & Team Access Workflow
1. Admin or Manager opens **Projects → Create** (`/projects/create`).
2. `StoreProjectRequest` validates unique `name`, `client_company_id`, `default_pricing_type` (`hourly` / `fixed`), `rate`, and `users`.
3. `ProjectController@store` creates the project, default task groups, and syncs `project_user_access` via `ProjectService::updateUserAccess()`.
4. Team access can be updated anytime from the project card menu (`POST /projects/{project}/user-access`).

---

## 4. Task Lifecycle & Time Tracking Workflow

```mermaid
flowchart LR
    Create["Create Task in Task Group"] --> Assign["Assign User, Priority, Labels & Due Date"]
    Assign --> Work["Work on Task (Start/Stop Timer or Manual Time Log)"]
    Work --> Collab["Add Comments (@mentions) & Attachments"]
    Collab --> Move["Drag/Move Across Task Groups (Todo -> In Progress -> QA -> Done)"]
    Move --> Complete["Mark Complete (completed_at)"]
    Complete --> Invoice["Eligible for Invoicing (if billable)"]
```

- **Creation:** `TaskController@store` assigns sequential per-project `number`, sanitizes `description`, attaches `labels`, `subscribed_users`, and initial `attachments`, and records an `Activity` entry.
- **Time Logging:** Users can click **Start Timer** (`TimeLogController@startTimer`) and **Stop Timer** (`stopTimer`) or log manual minutes (`store`).
- **Completion & Archiving:** Marking a task complete sets `completed_at`; archiving sets `archived_at` (soft-reversible via `restore`).

---

## 5. Activity Tracking Workflow
- Eloquent observers/controllers create records in `activities` with `project_id`, `user_id`, `title`, `subtitle`, and polymorphic `activity_capable`.
- **My Work → Activity** (`/my-work/activity`) filters activities via `Activity::scopeVisibleTo($user)` and optional project filter.

---

## 6. Invoice Generation & Status Workflow
1. Admin opens **Invoices → Create** (`/invoices/create`) and selects a **Client Company** and date/project filters.
2. `InvoiceTasksController@index` queries un-invoiced (`invoice_id IS NULL`) billable tasks for that client company.
3. Admin chooses **Default** (hourly/fixed task pricing) or **Fixed Amount**, enters optional notes, and submits (`InvoiceController@store`).
4. `InvoiceController` links selected tasks (`invoice_id`), computes `amount` and `amount_with_tax` (using `OwnerCompany::tax`), generates a PDF via `InvoiceService::generate()`, and saves it to the `'invoices'` disk.
5. Status transitions (`PUT /invoices/{invoice}/status`): `new` → `sent` → `paid`.

---

## 7. Report Generation Workflow
1. Admin or Manager opens **Reports** (`Logged Time Sum`, `Daily Logged Time`, or `Fixed Price Sum`).
2. User selects `projects`, `users`, `dateRange`, `billable`, and `completed` filters and submits the `GET` form.
3. `ReportController` aggregates `time_logs` or fixed-price `tasks` joined with project/user rates and returns the computed dataset via Inertia to `ReportLayout`.
