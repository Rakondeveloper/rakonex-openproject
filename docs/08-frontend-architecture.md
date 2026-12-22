# 08. Frontend Architecture

The Rakonex OpenProject frontend is a **React 19** application bundled with **Vite 8**, connected to Laravel via **Inertia.js 3**, and styled with **Mantine UI 9** and custom Workloom Light Mode tokens.

---

## Application Entry & Vite Configuration

- **Entry File (`resources/js/app.jsx`):**
  - Imports `theme-tokens.css`, `@mantine/core/styles.css`, `@mantine/dates/styles.css`, `@mantine/notifications/styles.css`, `@mantine/tiptap/styles.css`, and `app.css`.
  - Configures `createInertiaApp` to resolve pages from `./pages/${name}.jsx` and assigns `MainLayout` automatically if a page omits `.layout`.
  - Wraps the root tree in `DirectionProvider`, `MantineProvider`, `ModalsProvider`, and `Notifications`.
- **Vite Config (`vite.config.js`):**
  - Uses `laravel-vite-plugin` with input `resources/js/app.jsx`.
  - Splits vendor chunks (`manualChunks`) into `vendor-tiptap`, `vendor-mantine`, `vendor-icons`, and `vendor-react`.

---

## Directory Structure (`resources/js/`)

| Folder | Purpose |
|---|---|
| `pages/` | Inertia page components mapped 1:1 to Laravel controller renders (`Dashboard/`, `Projects/`, `MyWork/`, `Clients/`, `Users/`, `Invoices/`, `Reports/`, `Settings/`, `Account/`, `Auth/`, `Error.jsx`). |
| `layouts/` | `MainLayout.jsx` (collapsible sidebar + notification bell + flash handler), `NavBarNested.jsx`, `NavbarLinksGroup.jsx`, `ContainerBox.jsx`, `GuestLayout.jsx`, `UserButton.jsx`, `Notifications.jsx`. |
| `components/` | Reusable UI primitives (`ActionButton`, `BackButton`, `ConfirmModal`, `Dropzone`, `EmptyWithIcon`, `Pagination`, `RichTextEditor`, `RoleBadge`, `SearchInput`, `TableHead`, `TableRowActions`, `UserInfoCard`, etc.). |
| `hooks/` | Custom hooks (`useAuthorization`, `useForm`, `usePreferences`, `useRoles`, `useSorting`, `useTimer`, `useWebSockets`) and Zustand stores (`hooks/store/`). |
| `utils/` | Pure helpers (`axios.js`, `currency.js`, `datetime.js`, `enums.js`, `file.js`, `i18n.js`, `reorder.js`, `route.js`, `sanitizeHtml.js`, `table.js`, `task.js`, `taskPriority.js`, `theme.js`, `timer.js`, `user.js`). |

---

## Routing, Navigation & Forms

- **Navigation:** Uses Inertia's `<Link>` and `router.visit()` with named Laravel routes provided by **Ziggy** (`route('projects.tasks', project.id)`).
- **Sidebar (`NavBarNested.jsx`):** Collapsible dark ink (`#15171C`) sidebar (collapsed icon rail ~90px / expanded ~250px, persisted in `localStorage`) with mobile drawer support and flyout submenus when collapsed.
- **Forms (`hooks/useForm.js`):** Wraps Inertia's `useForm` to handle validation errors, processing states, and `POST`/`PUT` submissions cleanly.

---

## State Management (Zustand)

Interactive modules that require optimistic or high-frequency UI updates use Zustand stores in `resources/js/hooks/store/`:
- `useTasksStore.js` (with slices for `TaskAttachments`, `TaskComments`, `TaskHistory`, `TaskTimeLogs`, and `TaskWebSocketUpdates`)
- `useTaskGroupsStore.js` (with `TaskGroupWebSocketUpdatesSlice`)
- `useTaskDrawerStore.js`, `useTaskFiltersStore.js`, `useNotificationsStore.js`, `useNavigationStore.js`

---

## Styling & Theme System

- **`resources/css/theme-tokens.css`:** Defines the Workloom Light Mode design tokens (`--wl-ink-900: #15171C`, `--wl-lime-300: #D4F25A`, `--wl-warm-500: #F2794B`, `--wl-stone-50: #ECEEEA`, `--wl-stone-100: #F4F5F2`, `--wl-gray-500: #676B72`, `--wl-gray-300: #9EA2A8`, `--wl-white: #FFFFFF`, `Geist` & `Geist Mono` fonts).
- **`resources/css/app.css`:** Defines Rakonex tokens and global Light Mode overrides.
- **Light Mode Lock:** Dark Mode CSS remains intact in the codebase, while the UI enforces Light Mode and hides the sidebar theme toggle.

---

## Adding a New Page or Component

1. Create a React component under `resources/js/pages/YourModule/Index.jsx`.
2. Set `YourPage.layout = page => <Layout title='Page title'>{page}</Layout>;` (from `@/layouts/MainLayout`).
3. Wrap main content in `ContainerBox` (`@/layouts/ContainerBox`) and use Mantine + `--wl-*` tokens rather than hardcoded colors.
4. Return `Inertia::render('YourModule/Index', [...])` from a Laravel controller.
5. Run `npm run dev` during development or `npm run build` for production.
