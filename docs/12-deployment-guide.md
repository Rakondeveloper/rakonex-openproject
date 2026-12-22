# 12. Deployment Guide

This guide covers deploying Rakonex OpenProject to production, including the Hostinger shared-hosting configuration prepared for `https://openproject.rakonex.cc/`.

---

## 1. Production Requirements
- **PHP:** `8.4.1` or higher (verified in `vendor/composer/platform_check.php`).
- **PHP Extensions:** `bcmath`, `ctype`, `fileinfo`, `gd`, `mbstring`, `openssl`, `pdo_mysql`, `tokenizer`, `xml`.
- **Database:** MySQL `8.0+` or MariaDB `10.6+`.
- **Web Server:** Apache with `mod_rewrite` enabled (or Nginx) + valid **HTTPS/SSL** certificate.

---

## 2. Build Preparation (Local Machine)

1. Install production PHP dependencies (or ensure `vendor/` is up to date):
   ```powershell
   composer install --no-dev --optimize-autoloader
   ```
2. Compile production frontend assets (`public/build/`):
   ```powershell
   npm run build
   ```
3. Ensure `public/hot` is **not** present (so Laravel serves `public/build/` instead of looking for Vite's dev server).
4. Remove stale local cache files before packaging (`bootstrap/cache/*.php`, `storage/logs/*.log`), and do **not** include the Windows `public/storage` junction in archives.

---

## 3. Hostinger Subdomain Deployment (`public_html/openproject`)

On Hostinger shared hosting where the subdomain `https://openproject.rakonex.cc/` maps to `public_html/openproject/`:

1. **Upload & Extract:**
   - Remove default placeholder files (`default.php`, `index.html`) inside `public_html/openproject/`.
   - Upload the production archive (excluding `node_modules/`, `.git/`, and Windows junctions) and extract it into `public_html/openproject/`.
2. **Root `.htaccess` (when document root is the project root):**
   Place a root `.htaccess` inside `public_html/openproject/` to route requests into `public/` while blocking sensitive files:
   ```apache
   <IfModule mod_rewrite.c>
       RewriteEngine On

       # Block direct access to sensitive files and directories
       RewriteRule ^(\.env|composer\.(json|lock)|package(-lock)?\.json|vite\.config\.js|artisan|phpunit\.xml) - [F,L,NC]
       RewriteRule ^(app|bootstrap|config|database|resources|routes|tests|vendor)(/.*)?$ - [F,L,NC]
       RewriteRule ^storage/(app|framework|logs)(/.*)?$ - [F,L,NC]

       # Route all requests to public/
       RewriteCond %{REQUEST_URI} !^/public/
       RewriteRule ^(.*)$ public/$1 [L]
   </IfModule>
   ```
3. **Production `.env`:**
   Configure `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL=https://openproject.rakonex.cc`, and your Hostinger MySQL `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD`.
4. **Database Setup:**
   - Either import an exported SQL dump (exported with `--set-gtid-purged=OFF --no-tablespaces`) via **phpMyAdmin**, **or** run:
     ```bash
     php artisan migrate --seed --force
     ```
5. **Storage Symlink & Laravel Optimization:**
   In Hostinger **Terminal** / SSH inside `public_html/openproject`:
   ```bash
   php artisan storage:link
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```
6. **File Permissions:**
   Ensure `storage/` and `bootstrap/cache/` are writable by the web server (`755` for directories, `644` for files on Hostinger).

---

## 4. Items Requiring Hostinger Environment Confirmation
- **SSH / Cron Access:** Confirm whether Hostinger hPanel **Cron Jobs** is configured to run `* * * * * cd /path/to/openproject && php artisan schedule:run >> /dev/null 2>&1` if scheduled tasks are used.
- **Queue Worker:** Shared hosting typically uses `QUEUE_CONNECTION=sync` because persistent Supervisor daemons (`php artisan queue:work`) are not available on standard shared plans; confirm plan support before switching to `database` queues.
- **SMTP Mail:** Configure production `MAIL_*` credentials in `.env` and test password reset emails.

---

## 5. Verification & Rollback
- **Verify:** Open `https://openproject.rakonex.cc/`, log in, check browser DevTools console/network for `200` responses on `/build/assets/*`, test file upload/avatar display, and test PDF invoice download.
- **Rollback:** Keep a dated backup of the previous `.zip` release and a `mysqldump` / phpMyAdmin SQL backup before every deployment so you can restore both files and database immediately if needed.
