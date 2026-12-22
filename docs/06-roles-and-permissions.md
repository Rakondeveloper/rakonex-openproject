# 06. User Roles and Permissions

Rakonex OpenProject uses **Laravel Sanctum** for authentication and **Spatie Laravel Permission** (`^8.4`) for role-based access control (RBAC).

---

## Authentication

- **Guard:** `web` session guard backed by `auth:sanctum` middleware on all protected routes in `routes/web.php` and `routes/api.php`.
- **Login (`routes/auth.php`):**
  - Standard email/password login (`POST /login` via `AuthenticationController@store`).
  - Optional Google OAuth (`GET /auth/google`, `GET /callback/google` via `GoogleSocialiteController`).
  - Password reset flow (`GET /password/forgot`, `POST /password/forgot`, `GET /password/new/{token}`, `POST /password/new`).
- **Logout:** `DELETE /logout` invalidates the session and regenerates the CSRF token.

---

## Available Roles

`RoleSeeder` seeds **6 roles**:

1. `admin`
2. `manager`
3. `developer`
4. `designer`
5. `qa engineer`
6. `client`

> **Important Implementation Note:** In `database/seeders/PermissionSeeder.php`, permissions are automatically assigned to `admin`, `manager`, `developer`, `designer`, and `client`. Although `PermissionService::$permissionsByRole` defines a permission template for `qa engineer`, `PermissionSeeder` does not include `'qa engineer'` in `$permissionIdsByRole`. After seeding, an administrator must assign permissions to `qa engineer` via **Settings → Roles** (or update `PermissionSeeder`).

---

## Role-Permission Matrix

The matrix below reflects the exact permissions defined in `App\Services\PermissionService::$permissionsByRole` and seeded in `PermissionSeeder` / `TaskPrioritySeeder`:

| Module | Permission | Admin | Manager | Developer | Designer | QA Engineer* | Client |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Users** | `view users` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| | `view user rate` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| | `create / edit / archive / restore user` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Labels** | `view / create / edit / archive / restore label` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Task Priorities** | `view / create / edit / delete / restore task priority` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Roles** | `view / create / edit / archive / restore role` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Owner Company** | `view / edit owner company` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Client Users** | `view / create / edit / archive / restore client user` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Client Companies** | `view / create / edit / archive / restore client company` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Projects** | `view projects`, `view project` | ✅ | ✅ | ✅ | ✅ | ✅* | ✅ |
| | `create / edit / archive / restore project` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| | `edit project user access` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Task Groups** | `create / edit / archive / restore / reorder task group` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Notes** | `view notes` | ✅ | ✅ | ✅ | ✅ | ✅* | ✅ |
| | `create note`, `edit note` | ✅ | ✅ | ✅ | ✅ | ✅* | ❌ |
| | `delete note` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Tasks** | `view tasks`, `create task` | ✅ | ✅ | ✅ | ✅ | ✅* | ✅ |
| | `edit task` | ✅ | ✅ | ✅ | ✅ | ✅* | ❌ |
| | `archive task` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| | `restore task`, `reorder task`, `complete task` | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| | `add time log`, `delete time log` | ✅ | ✅ | ✅ | ✅ | ✅* | ❌ |
| | `view time logs`, `view comments` | ✅ | ✅ | ✅ | ✅ | ✅* | ✅ |
| **Invoices** | `view / create / edit / archive / restore / change status / download / print` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Reports** | `view logged time sum / daily logged time / fixed price sum report` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Activities** | `view activities` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

*\* `qa engineer` permissions are defined in `PermissionService::$permissionsByRole` but not automatically seeded by `PermissionSeeder`.*

---

## Project-Level & Client Access Control

1. **Project Access (`project_user_access` & `client_company`):**
   - `admin` users have access to all projects (`User::isAdmin()`).
   - Non-admin internal users (`manager`, `developer`, `designer`, `qa engineer`) only access projects explicitly granted in `project_user_access`.
   - `client` users only access projects belonging to their associated `client_companies` (`PermissionService::projectsThatUserCanAccess()`).
2. **Hidden Tasks (`hidden_from_clients`):**
   - `Task::scopeVisibleTo(User)` and `EnsureTaskIsVisible` middleware (`task.visible`) hide tasks marked `hidden_from_clients = true` from users with the `client` role (returning `404` on direct URL access).
   - `TaskHistoryService` also strips price-related audit fields unless the viewer has `view time logs` or `add time log`.
3. **Frontend Authorization (`useAuthorization.js`):**
   - `HandleInertiaRequests` caches the authenticated user's roles and permissions for 300 seconds and shares them as `auth.user.roles` and `auth.user.permissions` so UI buttons, menus, and fields render conditionally.
