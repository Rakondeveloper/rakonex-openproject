# 02. System Architecture

## Overall Application Architecture

Rakonex OpenProject uses a **monolithic Inertia.js architecture**. Instead of building a separate REST/GraphQL API and client-side router, Laravel handles routing, authentication, authorization, and database queries on the server, and returns **Inertia responses** (`Inertia::render(...)`) containing the target React page component name and serialized JSON props.

On the initial page load, Laravel serves the root Blade shell (`resources/views/app.blade.php`) with the compiled Vite React bundle. Subsequent navigations use Inertia's XHR requests (`X-Inertia: true`), receiving only JSON props and swapping the React page component without a full browser reload.

```mermaid
flowchart LR
    Browser["Browser (React 19 + Mantine UI)"]
    Inertia["Inertia.js Client (@inertiajs/react)"]
    Apache["Apache / Hostinger Web Server"]
    Laravel["Laravel 13 Router & Middleware"]
    Controllers["Controllers & FormRequests"]
    Services["Domain Services"]
    Models["Eloquent Models"]
    MySQL[("MySQL Database")]
    Storage[("Local / Private Disk Storage")]

    Browser <--> Inertia
    Inertia <-- "HTTPS / XHR (JSON Props)" --> Apache
    Apache --> Laravel
    Laravel --> Controllers
    Controllers --> Services
    Controllers --> Models
    Services --> Models
    Models <--> MySQL
    Services <--> Storage
```

---

## Frontend Architecture

- **Entry Point:** `resources/js/app.jsx` initializes Inertia (`createInertiaApp`), resolves page components dynamically from `resources/js/pages/**/*.jsx`, and wraps the app in Mantine's `DirectionProvider`, `MantineProvider`, `ModalsProvider`, and `Notifications`.
- **Layouts:**
  - `MainLayout.jsx` (`resources/js/layouts/MainLayout.jsx`): Persistent shell with collapsible dark sidebar (`NavBarNested.jsx`), notification bell (`Notifications.jsx`), flash notifications (`FlashNotification.jsx`), and global WebSocket listener (`useWebSockets`).
  - `GuestLayout.jsx`: Centered authentication layout for login and password reset pages.
- **State Management:**
  - Server-driven page props via Inertia `usePage().props`.
  - **Zustand** stores (`resources/js/hooks/store/`) for complex interactive views such as the Kanban task board (`useTasksStore`, `useTaskGroupsStore`, `useTaskDrawerStore`, `useTaskFiltersStore`, `useNotificationsStore`, `useNavigationStore`).
- **Styling:**
  - Workloom Light Mode tokens in `resources/css/theme-tokens.css` (`--wl-*` variables) and `resources/css/app.css` (`--rakonex-*` variables), plus CSS Modules (`*.module.css`) for component-scoped styles.

---

## Backend Architecture

- **Routing:** Web and Inertia routes live in `routes/web.php` and `routes/auth.php`. A minimal Sanctum token endpoint (`GET /api/user`) exists in `routes/api.php`, and broadcasting channel authorization lives in `routes/channels.php`.
- **Middleware Pipeline:**
  - `auth:sanctum` protects all authenticated application routes.
  - `HandleInertiaRequests` shares global props on every Inertia response (`auth.user` with cached roles/permissions, `auth.notifications`, `shared.roles`, `shared.regional`, `flash`, `version`).
  - `EnsureTaskIsVisible` (`task.visible`) verifies that a task belongs to the route's project and is not hidden from a client user.
  - `throttle:note-passcode` rate-limits passcode unlock/update attempts on locked project notes.
- **Controllers & Validation:** 29 controllers under `app/Http/Controllers/` delegate validation to dedicated `FormRequest` classes under `app/Http/Requests/` (including rich-text HTML sanitization via `RichTextSanitizer`) and business logic to `app/Services/`.
- **Authorization:** Spatie Laravel Permission (`HasRoles` on `User`) enforces role- and permission-based access control at both controller constructors/actions and frontend UI hooks (`useAuthorization`).

---

## Request and Response Flow

```mermaid
sequenceDiagram
    participant U as User / Browser
    participant I as Inertia Client
    participant M as Middleware (auth:sanctum, HandleInertiaRequests)
    participant C as Controller
    participant DB as MySQL

    U->>I: Clicks navigation link or submits form
    I->>M: XHR Request (X-Inertia: true)
    M->>M: Verify session & share auth/regional props
    M->>C: Dispatch to Controller method
    C->>C: Validate via FormRequest & check permissions
    C->>DB: Query / mutate via Eloquent
    DB-->>C: Result models
    C-->>I: Inertia::render('Page/Name', props) or redirect
    I-->>U: Swap React page component cleanly
```

---

## Authentication Flow

1. **Session Login (`routes/auth.php`):** `AuthenticationController` validates `LoginRequest` (`email`, `password`) against the `users` table and establishes a Sanctum/web session.
2. **Google OAuth (Optional):** `GoogleSocialiteController` redirects to Google via Laravel Socialite and matches/logs in the user on callback.
3. **Password Reset:** `ResetPasswordController` and `NewPasswordController` handle token-based password resets.
4. **Logout:** `DELETE /logout` invalidates the session and regenerates the CSRF token.

---

## Database & Real-Time Communication

- **Database:** Eloquent ORM communicates with MySQL using `config/database.php`. Heavy tables (`projects`, `task_groups`, `tasks`, `time_logs`, `comments`, `activities`) include composite indexes added in migration `2026_12_14_000001_add_performance_indexes.php`.
- **Real-Time Updates (Optional):** Laravel Echo + Pusher (`useWebSockets.js` and `routes/channels.php`) broadcast project, task, task group, and user notifications when `PUSHER_*` credentials are configured (`BROADCAST_DRIVER=pusher`).

---

## Application Directory Structure

```text
rakonex-openproject/
├── app/
│   ├── Enums/              # Backed string enums (Invoice, PricingType, Queue)
│   ├── Http/
│   │   ├── Controllers/    # 29 Inertia & action controllers
│   │   ├── Middleware/     # HandleInertiaRequests, EnsureTaskIsVisible, etc.
│   │   └── Requests/       # 29 FormRequest classes + SanitizesRichText concern
│   ├── Models/             # 18 Eloquent models + Filters/
│   └── Services/           # InvoiceService, NoteEncryption, PermissionService, etc.
├── bootstrap/              # Application bootstrap & cache
├── config/                 # Laravel, Sanctum, Permission, Regional, Filesystems, etc.
├── database/
│   ├── factories/          # Model factories for testing/seeding
│   ├── migrations/         # 42 schema & data migrations
│   └── seeders/            # Role, Permission, Label, Priority, Currency, Country, Dev/Prod seeders
├── docs/                   # Project technical & user documentation
├── public/                 # Web root (index.php, .htaccess, build/, favicons, images/)
├── resources/
│   ├── css/                # app.css, theme-tokens.css
│   ├── docs/screenshots/   # Reference application screenshots
│   ├── js/                 # React pages, layouts, components, hooks, stores, utils
│   └── views/              # Blade root template (app.blade.php) & invoice PDF views
├── routes/                 # web.php, auth.php, api.php, channels.php, console.php
├── storage/                # Private attachments, generated invoices, logs, framework cache
└── tests/                  # Pest Feature (23), Unit (1), and JS tests
```
