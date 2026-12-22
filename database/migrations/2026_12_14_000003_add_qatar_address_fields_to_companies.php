<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('owner_company', function (Blueprint $table) {
            $table->string('building_number')->nullable()->after('address');
            $table->string('street_name')->nullable()->after('building_number');
            $table->string('zone_number')->nullable()->after('street_name');
            $table->string('area')->nullable()->after('zone_number');
        });

        Schema::table('client_companies', function (Blueprint $table) {
            $table->string('building_number')->nullable()->after('address');
            $table->string('street_name')->nullable()->after('building_number');
            $table->string('zone_number')->nullable()->after('street_name');
            $table->string('area')->nullable()->after('zone_number');
        });
    }

    public function down(): void
    {
        Schema::table('owner_company', function (Blueprint $table) {
            $table->dropColumn(['building_number', 'street_name', 'zone_number', 'area']);
        });

        Schema::table('client_companies', function (Blueprint $table) {
            $table->dropColumn(['building_number', 'street_name', 'zone_number', 'area']);
        });
    }
};
