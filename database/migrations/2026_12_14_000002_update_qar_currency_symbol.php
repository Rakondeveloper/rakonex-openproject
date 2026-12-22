<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('currencies')
            ->where('code', 'QAR')
            ->update([
                'name' => 'Qatari Riyal',
                'symbol' => 'ر.ق',
                'decimals' => 2,
            ]);
    }

    public function down(): void
    {
        DB::table('currencies')
            ->where('code', 'QAR')
            ->update([
                'name' => 'Qatari Rial',
                'symbol' => '﷼',
                'decimals' => 2,
            ]);
    }
};
