# 04. Installation and Local Setup (Windows 11 + Wampserver)

This guide walks through setting up Rakonex OpenProject locally on **Windows 11** using **Wampserver**, **PHP 8.4+**, **Composer**, **Node.js**, and **MySQL**.

---

## 1. Prerequisites & Required Software

Install the following tools before setting up the project:

1. **Wampserver (64-bit):** Provides Apache, MySQL, and PHP (`C:\wamp64\`).
   - Ensure Wampserver is running (green tray icon) and PHP **8.4** (or higher) is selected in Wampserver → PHP → Version.
   - Ensure required PHP extensions are enabled: `fileinfo`, `gd`, `mbstring`, `openssl`, `pdo_mysql`, `xml`, `ctype`, `bcmath`, `curl`.
2. **Composer:** Download and install from [getcomposer.org](https://getcomposer.org/), pointing it to your Wampserver PHP 8.4+ `php.exe`.
3. **Node.js & npm:** Install Node.js LTS (`20.x` or `22.x`) from [nodejs.org](https://nodejs.org/).
4. **Git:** Install from [git-scm.com](https://git-scm.com/).

Verify installed versions in PowerShell:

```powershell
php -v
composer -V
node -v
npm -v
```

---

## 2. Create the MySQL Database

1. Open **phpMyAdmin** via Wampserver (`http://localhost/phpmyadmin`) or use MySQL CLI.
2. Create an empty database named `Rakonex OpenProject` with collation `utf8mb4_unicode_ci`:

```sql
CREATE DATABASE Rakonex OpenProject CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

---

## 3. Project Setup & Dependencies

Place the project inside `C:\wamp64\www\rakonex-openproject` and open PowerShell in that directory:

```powershell
cd C:\wamp64\www\rakonex-openproject
```

Install PHP and JavaScript dependencies:

```powershell
composer install
npm install
```

---

## 4. Environment Configuration

Copy `.env.example` to `.env` and generate the Laravel application key:

```powershell
Copy-Item .env.example .env
php artisan key:generate
```

Open `.env` and configure your local Wampserver settings:

```dotenv
APP_NAME=Rakonex
APP_TIMEZONE=Asia/Qatar
APP_ENV=local
APP_DEBUG=true
APP_URL=http://rakonex-openproject.test

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=Rakonex OpenProject
DB_USERNAME=root
DB_PASSWORD=
```

*(By default, Wampserver MySQL uses `root` with an empty password unless you configured one.)*

---

## 5. Run Migrations and Seeders

Run database migrations and seed initial roles, permissions, labels, priorities, currencies, and countries:

```powershell
php artisan migrate --seed
```

During seeding, `DatabaseSeeder` asks:
`Seed development data?`
- Type **`yes`** for local development/testing (creates sample admin, team users, client companies, projects, task groups, and tasks).
- Type **`no`** for a clean setup with only the default admin user (`ProductionSeeder`).

Default seeded admin credentials (from `.env` / `config/auth.php`):
- **Email:** `admin@mail.com` (or whatever `ADMIN_EMAIL` is set to in `.env`)
- **Password:** `password`

---

## 6. Create Storage Symlink

Link `public/storage` to `storage/app/public` so uploaded avatars and company logos are accessible:

```powershell
php artisan storage:link
```

---

## 7. Configure Wampserver Virtual Host (Recommended)

To access the app at `http://rakonex-openproject.test`:

1. In Wampserver tray menu → **Your VirtualHosts** → **VirtualHost Management** (`http://localhost/add_vhost.php`).
2. Set:
   - **Name of the Virtual Host:** `rakonex-openproject.test`
   - **Complete absolute path of the VirtualHost folder:** `c:/wamp64/www/rakonex-openproject/public`
3. Click **Start the creation of the VirtualHost**, then restart DNS / Apache from the Wampserver tray menu.

*(Alternatively, you can run `php artisan serve` and access `http://127.0.0.1:8000`.)*

---

## 8. Compile Frontend Assets & Run Dev Servers

### Option A: Development Mode (with Hot Reload)
Run Vite's dev server in PowerShell:

```powershell
npm run dev
```

*(If not using Wampserver VirtualHost, run `php artisan serve` in a second PowerShell window.)*

### Option B: Production-Built Assets Locally
To serve pre-compiled assets directly through Wampserver Apache without keeping `npm run dev` running:

```powershell
npm run build
```

*(Note: Ensure `public/hot` does not exist when serving built assets from `public/build/`.)*

---

## 9. Access the Application

Open your browser and visit:

- **VirtualHost:** `http://rakonex-openproject.test`
- **Artisan Serve:** `http://127.0.0.1:8000`

Log in using the seeded admin email and password, then change the default password from **Account → Profile**.
