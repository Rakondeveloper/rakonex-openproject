<p align="center">
  <img src="/public/images/rakonex-logo.png" alt="Rakonex Infotech Logo" height="100">
</p>

# Rakonex (Rakonex Infotech)

Rakonex is a project management tool built with Laravel and React, designed specifically for developers and development companies. It provides a comprehensive platform for managing clients, projects, time tracking, and invoice generation.

## Why Rakonex?

While numerous feature-rich project management tools exist, Rakonex stands out by being purpose-built for development teams at Rakonex Infotech. It offers seamless integration and extensive customization options, enabling teams to tailor the platform to their unique workflows.

## Features

- **User Management**: Comprehensive role-based access control (client, manager, developer, designer) with customizable permissions
- **Client Management**: Manage client companies and user access to company-specific tasks
- **Project Management**: Full project lifecycle management with granular user access control
- **Task Organization**: Group tasks by status (Todo, In Progress, QA, Done, Deployed)
- **Rich Task Features**: Assign tasks, set due dates, add custom labels, estimate time (manual or timer), attach files, subscribe users, and comment
- **Advanced Filtering**: Efficient task organization with powerful filtering options
- **Real-time Updates**: Live notifications and task updates via web sockets
- **Mentions**: Tag users in task descriptions and comments for better collaboration
- **Personal Dashboard**: Dedicated "My Tasks" page for individual users
- **Activity Tracking**: Monitor activity across all projects or specific ones
- **Invoice Generation**: Create invoices from billable tasks with logged time
- **Document Management**: Print or download invoices directly from the platform
- **Analytics Dashboard**: Track project progress, overdue tasks, recent assignments, and recent comments
- **Reports**: Generate reports for daily logged time per user, total logged time, and fixed-price totals

## Tech Stack

- **Backend**: [Laravel 13](https://laravel.com) (PHP 8.4+), [Laravel Sanctum](https://laravel.com/docs/sanctum), [Spatie Laravel Permission](https://spatie.be/docs/laravel-permission), MySQL
- **Frontend**: [React 19](https://react.dev), [Vite 8](https://vite.dev), [Mantine UI 9](https://mantine.dev), Zustand
- **Integration**: [Inertia.js 3](https://inertiajs.com) - Seamless Laravel-React integration

## Documentation

Complete technical, administrator, deployment, and end-user documentation is available in **[docs/README.md](docs/README.md)**:

- [Project Overview](docs/01-project-overview.md) & [System Architecture](docs/02-system-architecture.md)
- [Windows 11 + Wampserver Installation Guide](docs/04-installation-guide.md)
- [Modules & Features](docs/05-modules-and-features.md) & [Roles & Permissions Matrix](docs/06-roles-and-permissions.md)
- [Database Structure (with ER Diagram)](docs/07-database-structure.md)
- [Frontend Architecture](docs/08-frontend-architecture.md) & [Backend Architecture](docs/09-backend-architecture.md)
- [Hostinger Deployment Guide](docs/12-deployment-guide.md) & [Troubleshooting](docs/13-troubleshooting.md)
- [End-User Guide](docs/15-user-guide.md)

## Installation

### Prerequisites

- PHP 8.4 or higher
- Composer
- Node.js and npm
- Database (MySQL, PostgreSQL, SQLite, or SQL Server)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rakondeveloper/rakonex-openproject.git
   cd rakonex-openproject
   ```

2. **Install dependencies**
   ```bash
   composer install
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Set up database**
   - Create an empty database for the application
   - Update your `.env` file with the database credentials (variables prefixed with `DB_`)

5. **Run migrations**
   ```bash
   php artisan migrate --seed
   ```
   - You'll be prompted to seed development data
   - Choose `yes` for development/testing
   - Choose `no` for production

6. **Create storage link**
   ```bash
   php artisan storage:link
   ```

### Development

Start the development server:
```bash
npm run dev
```

### Production Deployment

1. **Install production dependencies**
   ```bash
   composer install --no-dev --optimize-autoloader
   npm run build
   ```

2. **Optimize the application**
   ```bash
   php artisan optimize
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```

3. **Set up task scheduler**
   Add the following entry to your crontab (edit with `crontab -e`):
   ```bash
   * * * * * cd /path-to-your-project && php artisan schedule:run >> /dev/null 2>&1
   ```

4. **Configure queue worker** (optional)
   - Set `QUEUE_CONNECTION=database` in your `.env` file
   - Configure [Supervisor](https://laravel.com/docs/13.x/queues#supervisor-configuration) to run the queue worker:
     ```bash
     php artisan queue:work --queue=default,email
     ```

5. **Configure email**
   Update email settings in your `.env` file (variables with `MAIL_` prefix).

## Default Credentials

After running migrations with seed, a default admin user is created:

- **Email**: admin@mail.com
- **Password**: password

> **Important**: Change the default password immediately after your first login.

## Configuration

### Web Sockets

Configure real-time notifications using [Pusher](https://pusher.com) or an [open-source alternative](https://laravel.com/docs/13.x/broadcasting#open-source-alternatives).

**To use Pusher:**

1. Sign up for a Pusher account and create a project
2. Copy your app keys to the `.env` file (variables with `PUSHER_` prefix)

### Social Login (Google)

1. Set up the [OAuth consent screen](https://console.cloud.google.com/apis/credentials/consent) on Google Cloud Console
2. Create an [OAuth Client ID](https://console.cloud.google.com/apis/credentials) and select "Web application" as the type
3. Add the generated "Client ID" and "Client secret" to your `.env` file:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`

## Roadmap

### Completed
- [x] Kanban board view
- [x] Expense and profit reporting per user
- [x] Project notes section
- [x] Multi-user time logging per task
- [x] Task change history
- [x] Comprehensive test suite

### Planned
- [ ] Granular per-user permissions
- [ ] Responsive design improvements
- [ ] Emoji support in rich text editor
- [ ] Performance optimization (frontend and backend)
- [ ] TypeScript migration

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open-sourced software licensed under the MIT license.

## Support

For issues, questions, or contributions, please visit our [GitHub repository](https://github.com/Rakondeveloper/rakonex-openproject).
