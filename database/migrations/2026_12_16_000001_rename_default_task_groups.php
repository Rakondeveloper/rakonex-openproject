<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    private const RENAMES = [
        'Backlog' => 'Planned',
        'Todo' => 'Ready to Start',
        'In progress' => 'In Progress',
        'QA' => 'Testing & Review',
        'Done' => 'Completed',
        'Deployed' => 'Live / Released',
    ];

    /**
     * Run the migrations.
     */
    public function up(): void
    {
        foreach (self::RENAMES as $oldName => $newName) {
            DB::table('task_groups')
                ->where('name', $oldName)
                ->update(['name' => $newName]);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        foreach (self::RENAMES as $oldName => $newName) {
            DB::table('task_groups')
                ->where('name', $newName)
                ->update(['name' => $oldName]);
        }
    }
};
