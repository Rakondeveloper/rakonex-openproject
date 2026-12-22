# 14. Maintenance and Development Guide

---

## 1. Dependency Management
- **PHP Packages:** Inspect updates with `composer outdated` and update intentionally via `composer update vendor/package` (always test afterwards).
- **Node Packages:** Keep `package-lock.json` committed. Format frontend code with Prettier:
  ```powershell
  npm run format
  ```

---

## 2. Running Automated Tests

The test suite uses **Pest PHP** (`phpunit.xml`, `tests/Pest.php`, 23 Feature tests + 1 Unit test). Note that `phpunit.xml` configures `DB_DATABASE=testing` and `APP_ENV=testing`.

```powershell
php artisan test
```

Run a specific test file:

```powershell
php artisan test tests/Feature/ProjectTest.php
```

---

## 3. Building & Cache Management

- **Build frontend assets:**
  ```powershell
  npm run build
  ```
- **Clear all Laravel caches (after `.env`, route, or config changes):**
  ```powershell
  php artisan optimize:clear
  ```
- **Re-warm production caches:**
  ```powershell
  php artisan config:cache
  php artisan route:cache
  php artisan view:cache
  ```

---

## 4. Database Maintenance & Backups

- **Local Backup (Wampserver MySQL):**
  ```powershell
  C:\wamp64\bin\mysql\mysql9.7.4\bin\mysqldump.exe -h 127.0.0.1 -u root --no-tablespaces --single-transaction --set-gtid-purged=OFF Rakonex OpenProject > backup.sql
  ```
- **Production Backups:** Export the database via Hostinger **phpMyAdmin** (or `mysqldump` over SSH) and back up `storage/app/` (which holds private task attachments and generated invoice PDFs) and `storage/app/public/` (avatars and logos).

---

## 5. Git Branch & Deployment Workflow

1. Create a feature branch from `main` for new changes.
2. Make changes, run `php artisan test` and `npm run build`.
3. Never commit `.env`, `node_modules/`, `public/hot`, `storage/logs/*.log`, or `deploy/*.sql` / `deploy/*.zip` archives.
4. Merge to `main`, build production assets, upload/pull to staging or Hostinger, run `php artisan migrate --force` (if new migrations exist), and run `php artisan optimize`.
