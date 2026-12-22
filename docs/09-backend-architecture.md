# 09. Backend and API Documentation

Rakonex OpenProject is built on **Laravel 13** using a controller-per-module structure. Nearly all routes serve **Inertia.js** page responses or Inertia redirects; only a small set of endpoints return JSON for asynchronous UI actions (task comments, history, timers, invoice tasks, dropdown values, notifications, and `GET /api/user`).

---

## Route Groups (`routes/`)

| File | Middleware | Purpose |
|---|---|---|
| `routes/auth.php` | `guest` / `auth` | Login, logout, password reset, Google OAuth (`AuthenticationController`, `GoogleSocialiteController`, `ResetPasswordController`, `NewPasswordController`). |
| `routes/web.php` | `auth:sanctum` | All application pages and actions (`Dashboard`, `Projects`, `TaskGroups`, `Tasks`, `Notes`, `Attachments`, `TimeLogs`, `Comments`, `History`, `MyWork`, `Clients`, `Users`, `Invoices`, `Reports`, `Settings`, `Account`, `Notifications`, `DropdownValues`). |
| `routes/api.php` | `auth:sanctum` | `GET /api/user` returning authenticated user JSON. |
| `routes/channels.php` | Broadcast auth | Authorizes `App.Models.User.{id}`, `App.Models.Project.{id}`, and `App.Models.Project.{id}.internal`. |

---

## Key Route Reference (`routes/web.php`)

### Core & Projects
- `GET /dashboard` → `DashboardController@index` (`dashboard`)
- `GET/POST/PUT/DELETE /projects` → `ProjectController` (`projects.*`)
- `POST /projects/{projectId}/restore` → `ProjectController@restore` (`projects.restore`)
- `PUT /projects/{project}/favorite/toggle` → `ProjectController@favoriteToggle` (`projects.favorite.toggle`)
- `POST /projects/{project}/user-access` → `ProjectController@userAccess` (`projects.user_access`)

### Tasks, Groups, Notes, Attachments, Time Logs & Comments
- `GET/POST/PUT/DELETE /projects/{project}/tasks...` → `TaskController` (`projects.tasks.*`) — task-specific routes use `task.visible` (`EnsureTaskIsVisible`) and `scopeBindings()`.
- `POST /projects/{project}/tasks/reorder` & `/move` → `TaskController@reorder` / `move`
- `POST /projects/{project}/tasks/{task}/complete` → `TaskController@complete`
- `POST/PUT/DELETE /projects/{project}/task-groups...` → `Task\GroupController`
- `GET/POST/PUT/DELETE /projects/{project}/notes...` → `Note\NoteController` (`lock`, `unlock`, `removeLock` rate-limited by `throttle:note-passcode`)
- `POST/DELETE /projects/{project}/tasks/{task}/attachments...` & `GET /task-attachments/{attachment}/download|thumb` → `Task\AttachmentController`
- `POST/DELETE /projects/{project}/tasks/{task}/time-log...` (`timer/start`, `timer/stop`) → `Task\TimeLogController`
- `GET/POST /projects/{project}/tasks/{task}/comment` & `GET .../history` → `Task\CommentController` & `Task\HistoryController`

### My Work, Clients, Users, Invoices, Reports & Settings
- `GET /my-work/tasks` → `MyWork\MyWorkTaskController@index`
- `GET /my-work/activity` → `MyWork\ActivityController@index`
- `clients/users` & `clients/companies` → `Client\ClientUserController` & `Client\ClientCompanyController`
- `users` → `UserController`
- `invoices` + `GET /invoices/tasks`, `PUT /invoices/{invoice}/status`, `GET /invoices/{invoice}/download|pdf` → `InvoiceController` & `Invoice\InvoiceTasksController`
- `reports/logged-time/sum`, `reports/logged-time/daily`, `reports/fixed-price/sum` → `ReportController`
- `settings/company` → `Settings\OwnerCompanyController`
- `settings/roles`, `settings/labels`, `settings/task-priorities` → `Settings\{Role,Label,TaskPriority}Controller`
- `account/profile` → `Account\ProfileController`
- `notifications` → `Account\NotificationController`
- `GET /dropdown/values` → `DropdownValuesController`

---

## Middleware & Services

- **`HandleInertiaRequests`:** Shares `auth.user` (roles & permissions cached 300s), `auth.notifications` (latest 6, cached 30s), `shared.roles` (cached 3600s), `shared.regional` (`config/regional.php` + default Qatar country/currency IDs), `flash`, and `version`.
- **`EnsureTaskIsVisible` (`task.visible`):** Ensures the task belongs to the route's project and blocks `client` users from accessing tasks with `hidden_from_clients = true`.
- **Services (`app/Services/`):**
  - `PermissionService` — Project access queries and grouped permission definitions.
  - `InvoiceService` — Generates and stores invoice PDFs using `OwnerCompany` and `ClientCompany`.
  - `TaskAttachmentService` — Validates uploads (max 20 MB), stores on private `'attachments'` disk, generates 100x100 GD thumbnails, and streams downloads.
  - `TaskHistoryService` — Paginates Owen-IT `audits` and merges consecutive edits within 10 minutes.
  - `RichTextSanitizer` — Sanitizes TipTap HTML using HTMLPurifier (`MAX_LENGTH = 50000`).
  - `NoteEncryption` — Encrypts/decrypts locked project notes using PBKDF2-SHA256 (600,000 iterations) + Laravel `Encrypter`.
  - `UserMentionService` & `UserService` — Resolves `@mentions` and stores/fetches avatars.
