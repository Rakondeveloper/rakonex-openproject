<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tasks', function (Blueprint $table) {
            $table->index(['project_id', 'group_id', 'completed_at', 'archived_at'], 'tasks_project_group_status_idx');
            $table->index(['assigned_to_user_id', 'completed_at', 'due_on'], 'tasks_assignee_due_idx');
            $table->index(['assigned_to_user_id', 'assigned_at'], 'tasks_assignee_assigned_idx');
            $table->index(['invoice_id'], 'tasks_invoice_idx');
        });

        Schema::table('task_groups', function (Blueprint $table) {
            $table->index(['project_id', 'archived_at'], 'task_groups_project_archived_idx');
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->index(['archived_at', 'name'], 'projects_archived_name_idx');
        });

        Schema::table('time_logs', function (Blueprint $table) {
            $table->index(['task_id', 'user_id', 'created_at'], 'time_logs_task_user_created_idx');
        });

        Schema::table('comments', function (Blueprint $table) {
            $table->index(['task_id', 'created_at'], 'comments_task_created_idx');
        });

        Schema::table('activities', function (Blueprint $table) {
            $table->index(['project_id', 'created_at'], 'activities_project_created_idx');
        });
    }

    public function down(): void
    {
        Schema::table('tasks', function (Blueprint $table) {
            $table->dropIndex('tasks_project_group_status_idx');
            $table->dropIndex('tasks_assignee_due_idx');
            $table->dropIndex('tasks_assignee_assigned_idx');
            $table->dropIndex('tasks_invoice_idx');
        });

        Schema::table('task_groups', function (Blueprint $table) {
            $table->dropIndex('task_groups_project_archived_idx');
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->dropIndex('projects_archived_name_idx');
        });

        Schema::table('time_logs', function (Blueprint $table) {
            $table->dropIndex('time_logs_task_user_created_idx');
        });

        Schema::table('comments', function (Blueprint $table) {
            $table->dropIndex('comments_task_created_idx');
        });

        Schema::table('activities', function (Blueprint $table) {
            $table->dropIndex('activities_project_created_idx');
        });
    }
};
