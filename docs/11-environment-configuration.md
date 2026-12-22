# 11. Environment and Configuration

All runtime environment settings are managed in `.env` (based on `.env.example`) and mapped in `config/*.php`. **Never commit `.env` or expose real passwords, `APP_KEY`, or API secrets.**

---

## Core Application Settings

| Variable | Local Example | Production Example | Purpose |
|---|---|---|---|
| `APP_NAME` | `Rakonex` | `Rakonex` | Application display name. |
| `APP_TIMEZONE` | `Asia/Qatar` | `Asia/Qatar` | Default application timezone (Qatar local time). |
| `APP_ENV` | `local` | `production` | Controls error reporting and environment checks. |
| `APP_KEY` | `base64:...` | `base64:...` | 32-byte encryption key (`php artisan key:generate`). |
| `APP_DEBUG` | `true` | `false` | Must be `false` in production to hide stack traces. |
| `CLOCKWORK_ENABLE` | `false` | `false` | Disables Clockwork profiler overhead. |
| `APP_URL` | `http://rakonex-openproject.test` | `https://your-domain.com` | Base URL for asset, route, and notification links. |

---

## Initial Admin Seeding (`ProductionSeeder`)

Used only during `php artisan db:seed` / `migrate --seed`:

```dotenv
ADMIN_NAME="Admin"
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=CHANGE_THIS_PASSWORD
```

---

## Database Configuration

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=Rakonex OpenProject
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password
```

---

## Session, Cache, Queue, Filesystem & Mail

| Variable | Default | Notes |
|---|---|---|
| `BROADCAST_DRIVER` | `log` | Set to `pusher` when configuring live WebSockets. |
| `CACHE_DRIVER` | `file` | Used for role/permission/dropdown caching (`file` or `redis`). |
| `FILESYSTEM_DISK` | `local` | Private attachments (`attachments`) and invoices (`invoices`) use local disks in `config/filesystems.php`; avatars/logos use `public`. |
| `QUEUE_CONNECTION` | `sync` | Use `database` in production with a queue worker if async email queues are enabled. |
| `SESSION_DRIVER` | `file` | `file` works on shared hosting without Redis. |
| `SESSION_LIFETIME` | `120` | Session timeout in minutes. |
| `MAIL_MAILER` | `smtp` / `log` | Configure SMTP host, port, username, password, encryption, and `MAIL_FROM_ADDRESS` for password resets and notifications. |

---

## Optional Integrations (Google OAuth, Pusher, AWS)

- **Google Social Login:** `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI=https://your-domain.com/callback/google`.
- **Pusher Real-Time Updates:** `PUSHER_APP_ID`, `PUSHER_APP_KEY`, `PUSHER_APP_SECRET`, `PUSHER_HOST`, `PUSHER_PORT=443`, `PUSHER_SCHEME=https`, `PUSHER_APP_CLUSTER=mt1`.
- **Frontend Vite Variables:** `VITE_APP_NAME` and `VITE_PUSHER_*` are embedded at build time (`npm run build`).
