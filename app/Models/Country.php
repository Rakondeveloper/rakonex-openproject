<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Country extends Model
{
    public static function dropdownValues(): array
    {
        return Cache::remember('countries.dropdown', 86400, function () {
            return self::orderBy('name')
                ->get(['id', 'name'])
                ->map(fn ($i) => ['value' => (string) $i->id, 'label' => $i->name])
                ->toArray();
        });
    }
}
