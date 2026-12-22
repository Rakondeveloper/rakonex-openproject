# 03. Technology Stack

This document lists the core technologies and packages verified in `composer.json` and `package.json`.

---

## Backend Stack (`composer.json`)

| Technology | Version Constraint | Purpose in Rakonex OpenProject |
|---|---|---|
| **PHP** | `^8.4` (`>= 8.4.1` in `platform_check.php`) | Server-side runtime executing Laravel and Composer packages. |
| **Laravel Framework** | `^13.23` | Core MVC framework: routing, Eloquent ORM, validation, queues, mail, caching, and Artisan CLI. |
| **Inertia.js Laravel** | `^3.0` | Server-side adapter returning `Inertia::render()` responses and shared props to React. |
| **Laravel Sanctum** | `^4.3` | Session/SPA authentication (`auth:sanctum` middleware) and API token support (`HasApiTokens`). |
| **Spatie Laravel Permission** | `^8.4` | Role-based access control (`roles`, `permissions`, `role_has_permissions`, `model_has_roles`). |
| **Laravel Socialite** | `^5.31` | Optional Google OAuth authentication (`GoogleSocialiteController`). |
| **LaravelDaily Invoices** | `^4.2` | PDF invoice generation extended by `App\Services\Invoice\Invoice` and `InvoiceService`. |
| **Intervention Image** | `^4.4` | Generates `100x100` thumbnails for image task attachments (`TaskAttachmentService` using `GdDriver`). |
| **HTMLPurifier** | `^4.19` | Sanitizes rich-text HTML from TipTap in task descriptions, comments, and notes (`RichTextSanitizer`). |
| **Owen-IT Laravel Auditing** | `^14.0` | Tracks model changes in `audits` for task change history (`TaskHistoryService`). |
| **Overtrue Laravel Favorite** | `^6.0` | Project favouriting (`Favoriteable` on `Project`, `Favoriter` on `User`). |
| **JoelButcher Laravel Archivable** | `^1.13` | Soft-archiving (`archived_at`) and restoring across projects, tasks, users, clients, roles, labels, and invoices. |
| **Lacodix Laravel Model Filter** | `^4.11` | Declarative query filtering on `Task` and `Activity` (`app/Models/Filters/`). |
| **Spatie Eloquent Sortable** | `^5.0` | Drag-and-drop ordering (`order_column`) for `Task` and `TaskGroup`. |
| **Tightenco Ziggy** | `^2.6` | Exposes named Laravel routes (`route(...)`) to the React frontend. |
| **Pusher PHP Server** | `^7.3` | Broadcasts real-time events to Laravel Echo / Pusher channels. |
| **Clockwork** | `^5.3` | Local profiling/debugging tool (disabled in production via `CLOCKWORK_ENABLE=false`). |

### Backend Testing & Dev Tools (`require-dev`)
- **Pest PHP** (`^5.3`) & `pestphp/pest-plugin-laravel` (`^5.0`)
- **Laravel Pint** (`^1.32`) — PHP code style fixer
- **FakerPHP** (`^1.24`) & **Mockery** (`^1.6`)

---

## Frontend Stack (`package.json`)

| Technology | Version Constraint | Purpose in Rakonex OpenProject |
|---|---|---|
| **React & React DOM** | `^19.2.0` | Component-based UI rendering for all pages, drawers, modals, and forms. |
| **Vite** | `^8.3.6` | Frontend dev server with HMR and production asset bundler (`laravel-vite-plugin` `^3.2.1`). |
| **Inertia.js React** | `^3.11.0` | Client-side navigation (`Link`, `router`), form helpers, and page prop hydration. |
| **Mantine UI** | `^9.7.5` | Primary UI library (`@mantine/core`, `@mantine/dates`, `@mantine/dropzone`, `@mantine/hooks`, `@mantine/modals`, `@mantine/notifications`, `@mantine/tiptap`). |
| **Tabler Icons React** | `^3.50.0` | Consistent outline icon set across navigation, actions, empty states, and cards. |
| **TipTap** | `^3.32.3` | Rich-text editor for task descriptions, comments, and project notes, including `@mention` suggestions. |
| **@hello-pangea/dnd** | `^18.0.1` | Drag-and-drop reordering for Kanban task groups and tasks. |
| **Zustand** | `^5.0.16` | Lightweight store for Kanban tasks, filters, drawers, notifications, and sidebar state. |
| **Immer** | `^11.2.9` | Immutable state updates inside Zustand stores. |
| **DOMPurify** | `^3.4.18` | Client-side HTML sanitization (`resources/js/utils/sanitizeHtml.js`). |
| **Day.js** | `^1.11.23` | Date/time formatting and timezone handling (`Asia/Qatar`). |
| **Axios** | `^1.21.0` | Asynchronous HTTP requests (comments, history, timers, attachments, invoice tasks). |
| **Laravel Echo & Pusher JS** | `^2.6.3` / `^8.6.0` | Real-time WebSocket subscriptions for notifications and task updates. |
| **NProgress** | `^0.2.0` | Top progress bar during Inertia page transitions. |
| **Print.js & JS File Downloader** | `^1.6.0` / `^1.1.25` | Invoice printing and attachment/invoice downloading. |

---

## Database & Infrastructure

- **MySQL:** Primary relational database storing all 26+ application tables, Spatie permission tables, audit logs, and Pivot relations.
- **Vite Code Splitting (`vite.config.js`):** Configured with `rolldownOptions.output.manualChunks` splitting `vendor-tiptap`, `vendor-mantine`, `vendor-icons`, and `vendor-react` for efficient caching and faster page loads.
