# 07. Database Structure

This document is derived directly from the 42 migration files in `database/migrations/` and Eloquent models in `app/Models/`.

---

## Entity Relationship Diagram

```mermaid
erDiagram
    users ||--o{ project_user_access : "assigned to"
    projects ||--o{ project_user_access : "grants access"
    users ||--o{ client_company : "belongs to"
    client_companies ||--o{ client_company : "has clients"
    countries ||--o{ client_companies : "country"
    currencies ||--o{ client_companies : "currency"
    countries ||--o{ owner_company : "country"
    currencies ||--o{ owner_company : "currency"
    client_companies ||--o{ projects : "requests"
    client_companies ||--o{ invoices : "billed to"
    users ||--o{ invoices : "created by"
    projects ||--o{ task_groups : "contains"
    projects ||--o{ tasks : "contains"
    projects ||--o{ notes : "has"
    projects ||--o{ activities : "logs"
    task_groups ||--o{ tasks : "groups"
    task_priorities ||--o{ tasks : "prioritizes"
    invoices ||--o{ tasks : "bills"
    users ||--o{ tasks : "created/assigned"
    tasks ||--o{ label_task : "tagged"
    labels ||--o{ label_task : "applied to"
    tasks ||--o{ subscribe_task : "subscribed"
    users ||--o{ subscribe_task : "watches"
    tasks ||--o{ attachments : "has"
    tasks ||--o{ time_logs : "tracks"
    tasks ||--o{ comments : "discusses"
```

---

## Core Application Tables

### `users`
- **Purpose:** Stores all internal team members and external client users.
- **Primary Key:** `id`
- **Key Columns:** `name`, `email` (unique), `password`, `avatar`, `phone`, `job_title`, `rate`, `google_id`, `remember_token`, `created_at`, `updated_at`, `archived_at`.
- **Relationships:** `belongsToMany(ClientCompany)` via `client_company`; `belongsToMany(Project)` via `project_user_access`; `belongsToMany(Task)` via `subscribe_task`; Spatie `HasRoles`.

### `client_companies` & `owner_company`
- **`client_companies`:** Stores client organizations (`id` PK, `country_id`, `currency_id`, `name`, `address`, `building_number`, `street_name`, `zone_number`, `area`, `postal_code`, `city`, `email`, `phone`, `web`, `iban`, `swift`, `business_id`, `tax_id`, `vat`, timestamps, `archived_at`).
- **`owner_company`:** Stores the owning company's profile and tax/invoice details (same address/financial columns plus `logo` and `tax`).

### `projects`
- **Purpose:** Stores projects belonging to a client company.
- **Primary Key:** `id`
- **Foreign Keys:** `client_company_id` → `client_companies.id`
- **Key Columns:** `name`, `description`, `default_pricing_type` (`hourly` / `fixed`), `rate`, timestamps, `archived_at`.
- **Indexes:** `projects_archived_name_idx` (`archived_at`, `name`).

### `task_groups`
- **Purpose:** Kanban columns / status groups per project.
- **Primary Key:** `id`
- **Key Columns:** `project_id`, `name`, `color`, `order_column`, `archived_at`.
- **Indexes:** `task_groups_project_archived_idx` (`project_id`, `archived_at`).

### `tasks`
- **Purpose:** Core work items within a project and task group.
- **Primary Key:** `id`
- **Foreign Keys:** `priority_id` → `task_priorities.id` (`nullOnDelete`); logical references to `project_id`, `group_id`, `created_by_user_id`, `assigned_to_user_id`, `invoice_id`.
- **Key Columns:** `name`, `number`, `description`, `due_on`, `estimation` (`decimal(6,2)`), `pricing_type`, `fixed_price`, `hidden_from_clients`, `billable`, `order_column`, `assigned_at`, `completed_at`, `archived_at`.
- **Indexes:**
  - `tasks_project_group_status_idx` (`project_id`, `group_id`, `completed_at`, `archived_at`)
  - `tasks_assignee_due_idx` (`assigned_to_user_id`, `completed_at`, `due_on`)
  - `tasks_assignee_assigned_idx` (`assigned_to_user_id`, `assigned_at`)
  - `tasks_invoice_idx` (`invoice_id`)

### `time_logs`, `comments`, `attachments`, `notes`
- **`time_logs`:** `id` PK, `task_id`, `user_id`, `minutes`, `timer_start`, `timer_stop`, `created_at`. Index: `time_logs_task_user_created_idx` (`task_id`, `user_id`, `created_at`).
- **`comments`:** `id` PK, `user_id`, `task_id`, `content`, timestamps. Index: `comments_task_created_idx` (`task_id`, `created_at`).
- **`attachments`:** `id` PK, `task_id`, `user_id`, `name`, `path`, `thumb`, `type`, `size`, timestamps.
- **`notes`:** `id` PK, `project_id` (FK → `projects.id` `cascadeOnDelete`), `title`, `content`, `is_locked`, `passcode_salt`, timestamps.

### `invoices`
- **Purpose:** Stores generated client invoices.
- **Primary Key:** `id`
- **Foreign Keys:** `created_by_user_id` → `users.id`
- **Key Columns:** `client_company_id`, `number`, `status` (`new`, `sent`, `paid`), `type` (`default`, `fixed_amount`), `note`, `amount`, `amount_with_tax`, `hourly_rate`, `due_date`, `filename`, `created_at`, `archived_at`.

---

## Supporting, Pivot & System Tables

| Table | Type | Purpose / Key Columns |
|---|---|---|
| `client_company` | Pivot | `client_id` (FK → `users.id`), `client_company_id` (FK → `client_companies.id`) |
| `project_user_access` | Pivot | `user_id`, `project_id` |
| `label_task` | Pivot | `label_id`, `task_id` |
| `subscribe_task` | Pivot | `user_id`, `task_id` |
| `labels` | Lookup | `id`, `name`, `color`, `archived_at`, timestamps |
| `task_priorities` | Lookup | `id`, `label`, `color`, `order`, `archived_at`, timestamps |
| `currencies` | Lookup | `id`, `name`, `code`, `symbol`, `decimals` (105 currencies including `QAR`) |
| `countries` | Lookup | `id`, `name` |
| `activities` | Polymorphic | `project_id`, `user_id`, `title`, `subtitle`, `activity_capable_id`, `activity_capable_type`, `created_at`; index `activities_project_created_idx` |
| `audits` | Polymorphic | Owen-IT audit trail (`user_id`, `event`, `auditable_type/id`, `old_values`, `new_values`) |
| `favorites` | Polymorphic | Overtrue favorites (`user_id`, `favoriteable_type`, `favoriteable_id`) |
| `notifications` | Polymorphic | Laravel database notifications (`uuid` PK, `notifiable_type/id`, `data`, `read_at`) |
| `permissions`, `roles`, `model_has_permissions`, `model_has_roles`, `role_has_permissions` | Spatie RBAC | Role & permission assignments |
| `personal_access_tokens`, `password_reset_tokens`, `jobs`, `failed_jobs` | Laravel Core | Sanctum tokens, password resets, and queue jobs |
