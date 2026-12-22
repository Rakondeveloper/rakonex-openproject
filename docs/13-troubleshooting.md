# 13. Troubleshooting

Common installation, development, and production issues and how to resolve them.

---

## 1. PHP & Composer Errors
- **Error:** `Composer detected issues in your platform: Your Composer dependencies require a PHP version ">= 8.4.1"`
  - **Fix:** Switch Wampserver or Hostinger PHP version to **8.4.1+** (`php -v`).
- **Error:** Missing PHP extensions (`gd`, `fileinfo`, `mbstring`, `pdo_mysql`)
  - **Fix:** Enable the extension in Wampserver → PHP → PHP Extensions (or Hostinger PHP Configuration) and restart Apache.
- **Error:** `composer install` fails due to memory limit on Windows/shared hosting
  - **Fix:** Run `php -d memory_limit=-1 C:\ProgramData\ComposerSetup\bin\composer.phar install`.

---

## 2. npm & Vite Build Errors
- **Error:** `EPERM: operation not permitted, mkdir ...` on Windows
  - **Fix:** Close running Node/Vite processes or editors locking `node_modules`, and re-run `npm install` or `npm run build`.
- **Error:** `npm audit` reports vulnerabilities in transitive dev dependencies
  - **Fix:** Review with `npm audit`; avoid blindly running `npm audit fix --force` as it may introduce breaking major upgrades to Mantine 9 or Vite 8.
- **Error:** Page loads unstyled HTML or tries to connect to `http://[::1]:5173` in production
  - **Fix:** Delete `public/hot` and run `npm run build` so Laravel loads compiled assets from `public/build/manifest.json`.

---

## 3. Database & Migration Errors
- **Error:** `SQLSTATE[HY000] [1045] Access denied` or `[2002] Connection refused`
  - **Fix:** Verify MySQL is running in Wampserver, check `DB_HOST=127.0.0.1`, `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` in `.env`, then run `php artisan config:clear`.
- **Error:** Hostinger phpMyAdmin import fails on `GTID_PURGED` or `utf8mb4_0900_ai_ci`
  - **Fix:** Re-export from local MySQL using `--set-gtid-purged=OFF --no-tablespaces` and ensure collations are compatible (`utf8mb4_unicode_ci`).

---

## 4. Inertia.js & React Rendering Errors
- **Error:** `419 Page Expired` on form submit or logout
  - **Fix:** Check `APP_URL`, `SESSION_DRIVER=file`, and `storage/framework/sessions/` write permissions; clear browser cookies and retry.
- **Error:** `Uncaught TypeError: Cannot read properties of null (reading 'style')` from `nprogress`
  - **Fix:** Ensure `nprogress` DOM elements are only updated while mounted and run `npm run build` to refresh `public/build/`.
- **Error:** Newly added React page not found (`Page not found: ./pages/...`)
  - **Fix:** Confirm the file path and exact casing under `resources/js/pages/` match `Inertia::render('Folder/File')`.

---

## 5. File Permissions, Storage & Auth Issues
- **Avatars or company logos return 404:**
  - **Fix:** Run `php artisan storage:link` on the target server (do not copy a Windows junction to Linux).
- **403 / 500 errors on Hostinger:**
  - **Fix:** Check `storage/logs/laravel.log`, ensure `storage/` and `bootstrap/cache/` are writable, and clear stale caches (`php artisan optimize:clear`).
- **Client user cannot view a specific task (404):**
  - **Cause:** Expected behavior when `hidden_from_clients = true` (`EnsureTaskIsVisible` middleware).
