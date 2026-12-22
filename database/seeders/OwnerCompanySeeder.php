<?php

namespace Database\Seeders;

use App\Models\Country;
use App\Models\Currency;
use App\Models\OwnerCompany;
use Illuminate\Database\Seeder;

class OwnerCompanySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $qatarId = Country::where('name', 'Qatar')->value('id') ?? 1;
        $qarId = Currency::where('code', 'QAR')->value('id') ?? 79;

        OwnerCompany::create([
            'name' => 'Rakonex Infotech',
            'logo' => null,
            'address' => 'Al Sadd Street',
            'building_number' => '12',
            'street_name' => 'Al Sadd Street',
            'zone_number' => '38',
            'area' => 'Al Sadd',
            'postal_code' => 'P.O. Box 12345',
            'city' => 'Doha',
            'country_id' => $qatarId,
            'currency_id' => $qarId,
            'phone' => '+974 4400 0000',
            'web' => 'https://rakonex.qa',
            'tax' => 0,
            'email' => 'info@rakonex.qa',
            'iban' => fake()->iban('QA'),
            'swift' => fake()->swiftBicNumber,
            'business_id' => '111111111',
            'tax_id' => '222222222',
            'vat' => '',
        ]);
    }
}
