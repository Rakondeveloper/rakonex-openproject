# 15. User Guide

This guide explains how team members, managers, and administrators use **Rakonex OpenProject** day to day.

---

## 1. Logging In
1. Open the application URL (e.g., `https://openproject.rakonex.cc/` or `http://rakonex-openproject.test`).
2. Enter your **Email** and **Password**, then click **Login** (or click **Continue with Google** if Google OAuth is configured).
3. Use **Forgot password?** on the login screen if you need a reset link.

---

## 2. Navigating the Dashboard
- **Sidebar:** Use the left navigation bar to switch between **Dashboard**, **Projects**, **My Work**, **Clients**, **Users**, **Invoices**, **Reports**, and **Settings**. Click the collapse/expand button at the top of the sidebar to switch between compact icon mode and full labels.
- **Dashboard Overview:** View your **Active focus** project, **Overdue / Completed / Assigned** task counts, **Active projects** progress bars, **My task queue**, and **Recent comments**.

---

## 3. Managing Projects & Tasks
1. Go to **Projects** to view all accessible projects. Click the star icon to favourite a project, or use the search bar and **Create** button to add a new project.
2. Click a project card to open its **Tasks** workspace:
   - Switch between **List** and **Kanban Board** views.
   - Drag and drop tasks across groups (`Planned`, `Ready to Start`, `In Progress`, `Testing & Review`, `Completed`, `Live / Released`) or reorder them.
   - Click any task to open the **Task Drawer**:
   - Inside the task drawer, you can assign a team member, set due date/priority/labels, write rich-text descriptions with `@mentions`, upload attachments, post comments, start/stop the **Timer** or log hours manually, and inspect the **History** tab.
3. Open a project's **Notes** tab to create or lock/unlock sensitive project notes with a 4+ character passcode.

---

## 4. My Work (Tasks & Activity)
- **My Work → Tasks:** Shows tasks assigned to you grouped by project, with priority sorting (`High → Low` / `Low → High`).
- **My Work → Activity:** Shows a chronological timeline of project events, filterable by project.

---

## 5. Managing Clients & Users (Admin / Manager)
- **Clients → Companies:** Add client companies with Qatar or international addresses, currency, email, phone, and tax/bank details.
- **Clients → Users:** Create client portal logins and link them to one or more client companies.
- **Users:** Add internal team members, set job titles and hourly rates, and assign roles.

---

## 6. Working with Invoices (Admin)
1. Go to **Invoices → Create**.
2. Select a **Client Company**, choose un-invoiced billable tasks, select **Default** or **Fixed Amount**, and save.
3. From the Invoices table, update status (`New`, `Sent`, `Paid`), view PDF, or download/print the invoice.

---

## 7. Viewing Reports (Admin / Manager)
Open **Reports** from the sidebar:
- **Logged Time Sum:** Select projects, users, and date range to inspect hours, project/user rates, expenses, and profit.
- **Daily Logged Time:** View day-by-day logged hours per team member with column totals.
- **Fixed Price Sum:** Review fixed-price task counts and amounts per user.

---

## 8. Settings (Admin)
- **Settings → Company:** Update company name, Qatar address fields, default currency, tax rate, and company logo.
- **Settings → Roles:** Create or edit roles and toggle permissions per module.
- **Settings → Labels / Priorities:** Manage color-coded task labels and priority levels.
