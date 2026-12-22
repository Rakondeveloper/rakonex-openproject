<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Cache;

class Currency extends Model
{
    public function clientCompanies(): HasMany
    {
        return $this->hasMany(ClientCompany::class);
    }

    public static function dropdownValues($options = []): array
    {
        if (empty($options['with'])) {
            return Cache::remember('currencies.dropdown', 86400, function () {
                return self::orderBy('name')
                    ->get(['id', 'name', 'symbol'])
                    ->map(fn ($i) => [
                        'value' => (string) $i->id,
                        'label' => "{$i->name} ({$i->symbol})",
                    ])
                    ->toArray();
            });
        }

        return self::orderBy('name')
            ->with($options['with'])
            ->get()
            ->map(fn ($i) => array_merge([
                'value' => (string) $i->id,
                'label' => "{$i->name} ({$i->symbol})",
            ], $i->toArray()))
            ->toArray();
    }
}
