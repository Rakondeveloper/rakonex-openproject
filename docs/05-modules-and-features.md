# 05. Application Modules and Features

This document describes every module confirmed in the Rakonex OpenProject source code, including its purpose, operations, permissions, and related modules.

---

## 1. Dashboard (`/dashboard`)
- **Controller / Page:** `DashboardController@index` → `resources/js/pages/Dashboard/Index.jsx` (`WorkloomDashboard.jsx`)
- **Purpose:** Provides an at-a-glance operational summary for the authenticated user across projects they can access.
- **Features:**
  - Active focus project card with task completion bar and overdue indicator.
  - KPI cards: Overdue tasks, Completed tasks, and Tasks assigned to the current user.
  - Active projects overview and overall completion percentage.
  - Personal task queue (Overdue & Recently assigned) and Recent comments feed.
- **Permissions:** Requires authentication (`auth:sanctum`); data is automatically scoped by `PermissionService::projectsThatUserCanAccess()`.

---

## 2. Projects (`/projects`)
- **Controller / Pages:** `ProjectController` → `resources/js/pages/Projects/{Index,Create,Edit}.jsx`
- **Purpose:** Central directory for creating, organizing, and controlling access to client projects.
- **Main Operations:**
  - List active or archived projects with search (`IsSearchable`) and pagination.
  - Create/Edit projects with name, description, requesting client company, default pricing type (`hourly` / `fixed`), hourly rate, and assigned team members.
  - Toggle project favourite status (`PUT /projects/{project}/favorite/toggle`).
  - Manage user access (`POST /projects/{project}/user-access`).
  - Archive (`DELETE /projects/{project}`) and restore (`POST /projects/{projectId}/restore`).
- **Permissions:** `view projects`, `view project`, `create project`, `edit project`, `archive project`, `restore project`, `edit project user access`.

---

## 3. Project Tasks & Task Groups (`/projects/{project}/tasks`)
- **Controllers / Pages:** `TaskController`, `Task\GroupController`, `Task\CommentController`, `Task\AttachmentController`, `Task\TimeLogController`, `Task\HistoryController` → `resources/js/pages/Projects/Tasks/`
- **Purpose:** Full task management workspace supporting both **List** and **Kanban Board** views.
- **Features:**
  - **Task Groups:** Create, rename, color-code, reorder (drag-and-drop), archive, and restore task groups (`Todo`, `In Progress`, `QA`, `Done`, etc.).
  - **Tasks:** Create, edit, complete/reopen, reorder within a group, move across groups, archive, and restore.
  - **Task Metadata:** Priority (`TaskPriority`), labels (`Label`), due date (`due_on`), estimation (hours), pricing type (`hourly` / `fixed`), fixed price, `billable` flag, `hidden_from_clients` flag, assigned user, and subscribed users.
  - **Rich Text & Mentions:** TipTap editor with `@mention` autocomplete (`UserMentionService`) and HTMLPurifier sanitization.
  - **Time Tracking:** Live start/stop timer (`startTimer`, `stopTimer`) and manual time entry (`TimeLogController`).
  - **Attachments:** Upload files up to 20 MB (`TaskAttachmentService`) stored on private disk `'attachments'`, with 100x100 GD image thumbnails and authorized download endpoints.
  - **Comments & Audit History:** Paginated comments and merged task change history (`TaskHistoryService`).
- **Permissions:** `view tasks`, `create task`, `edit task`, `archive task`, `restore task`, `reorder task`, `complete task`, `add time log`, `delete time log`, `view time logs`, `view comments`, plus task-group permissions.

---

## 4. Project Notes (`/projects/{project}/notes`)
- **Controller / Page:** `Note\NoteController` → `resources/js/pages/Projects/Notes/Index.jsx`
- **Purpose:** Stores project-specific documentation, credentials, or meeting notes.
- **Features:**
  - Create, edit, and delete rich-text notes per project.
  - **Passcode Locking:** Lock/unlock notes with a 4+ character passcode using `NoteEncryption` (`PBKDF2-SHA256`, 600,000 iterations + Laravel `Encrypter`), protected by `throttle:note-passcode` rate limiting.
- **Permissions:** `view notes`, `create note`, `edit note`, `delete note`.

---

## 5. My Work – Tasks (`/my-work/tasks`)
- **Controller / Page:** `MyWork\MyWorkTaskController@index` → `resources/js/pages/MyWork/Tasks/Index.jsx`
- **Purpose:** Personal task workspace showing all incomplete tasks assigned to the logged-in user, grouped by project.
- **Features:** Priority sorting (`High → Low` / `Low → High`), task summary counts (total, completed/in-progress/overdue), collapsible project accordions with favourite stars, and direct links into each task drawer.

---

## 6. My Work – Activity (`/my-work/activity`)
- **Controller / Page:** `MyWork\ActivityController@index` → `resources/js/pages/MyWork/Activity/Index.jsx`
- **Purpose:** Chronological activity timeline across projects accessible to the current user, with project filtering and activity overview.
- **Permissions:** Scoped by `Activity::scopeVisibleTo($user)` and `view activities` where applicable.

---

## 7. Clients – Client Users (`/clients/users`)
- **Controller / Pages:** `Client\ClientUserController` → `resources/js/pages/Clients/Users/{Index,Create,Edit}.jsx`
- **Purpose:** Manages external client user accounts who can log in to view their assigned companies' projects.
- **Features:** Create/edit client users (name, phone, email, password, avatar), associate them with one or more client companies, search, archive, and restore.
- **Permissions:** `view client users`, `create client user`, `edit client user`, `archive client user`, `restore client user`.

---

## 8. Clients – Client Companies (`/clients/companies`)
- **Controller / Pages:** `Client\ClientCompanyController` → `resources/js/pages/Clients/Companies/{Index,Create,Edit}.jsx`
- **Purpose:** Manages client organizations for project association and invoicing.
- **Features:** Company name, Qatar-ready address fields (`building_number`, `street_name`, `zone_number`, `area`, `city`, `postal_code`, `country_id`), billing currency (`currency_id`), contact details (`email`, `phone`, `web`), financial/tax identifiers (`iban`, `swift`, `business_id`, `tax_id`, `vat`), and associated client users.
- **Permissions:** `view client companies`, `create client company`, `edit client company`, `archive client company`, `restore client company`.

---

## 9. Users (`/users`)
- **Controller / Pages:** `UserController` → `resources/js/pages/Users/{Index,Create,Edit}.jsx`
- **Purpose:** Manages internal team members (Admins, Managers, Developers, Designers, QA Engineers).
- **Features:** Profile avatar, full name, job title, phone, hourly rate (visible only with `view user rate`), email, password, role assignment, search, archive, and restore.
- **Permissions:** `view users`, `view user rate`, `create user`, `edit user`, `archive user`, `restore user`.

---

## 10. Invoices (`/invoices`)
- **Controllers / Pages:** `InvoiceController`, `Invoice\InvoiceTasksController` → `resources/js/pages/Invoices/{Index,Create,Edit}.jsx`
- **Purpose:** Generates and tracks client invoices from un-invoiced billable tasks.
- **Features:**
  - Supports **Default** (hourly/fixed per task) and **Fixed Amount** invoice types (`App\Enums\Invoice`).
  - Automatic sequential invoice numbering (`Invoice::getNextNumber()`).
  - Status workflow: `new` → `sent` → `paid`.
  - PDF generation via `InvoiceService`, plus direct PDF view (`/invoices/{invoice}/pdf`) and download (`/invoices/{invoice}/download`).
  - Archive and restore support.
- **Permissions:** `view invoices`, `create invoice`, `edit invoice`, `archive invoice`, `restore invoice`, `change invoice status`, `download invoice`, `print invoice`.

---

## 11. Reports (`/reports/*`)
- **Controller / Pages:** `ReportController` → `resources/js/pages/Reports/{LoggedTimeSum,DailyLoggedTime,FixedPriceSum}.jsx`
- **Purpose:** Financial and productivity analytics filterable by projects, users, date range, billable flag, and completed flag.
- **Reports:**
  1. **Logged Time Sum (`/reports/logged-time/sum`):** Per-project table showing logged hours, project rate, user rate, expense, and profit per team member.
  2. **Daily Logged Time (`/reports/logged-time/daily`):** Matrix of logged hours per date and per user, with column `SUM` totals.
  3. **Fixed Price Sum (`/reports/fixed-price/sum`):** Summary of completed/filtered fixed-price tasks and total amounts per user.
- **Permissions:** `view logged time sum report`, `view daily logged time report`, `view fixed price sum report`.

---

## 12. Settings (`/settings/*`)
- **Company Settings (`/settings/company`):** `Settings\OwnerCompanyController` — Updates the owner organization's name, Qatar address fields, default currency, tax rate, IBAN/SWIFT, and company logo (`15:4` aspect ratio). Requires `view owner company` / `edit owner company`.
- **Roles (`/settings/roles`):** `Settings\RoleController` — Create, edit, archive, and restore Spatie roles and toggle grouped permissions (`PermissionService::allPermissionsGrouped()`). Requires `view roles`, `create role`, `edit role`, `archive role`, `restore role`.
- **Labels (`/settings/labels`):** `Settings\LabelController` — Manage color-coded task labels. Requires `view labels`, `create label`, `edit label`, `archive label`, `restore label`.
- **Task Priorities (`/settings/task-priorities`):** `Settings\TaskPriorityController` — Manage ordered task priority levels (`label`, `color`, `order`). Requires `view task priority`, `create task priority`, `edit task priority`, `delete task priority`, `restore task priority`.

---

## 13. Account & Notifications (`/account/profile`, `/notifications`)
- **Profile (`Account\ProfileController`):** Update own name, job title, phone, email, password, and avatar.
- **Notifications (`Account\NotificationController`):** View unread/all notifications, mark individual or all notifications as read.
