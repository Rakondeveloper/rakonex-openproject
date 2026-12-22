<?php

namespace App\Http\Middleware;

use App\Models\Country;
use App\Models\Currency;
use App\Models\Role;
use App\Models\User;
use App\Services\NotificationService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Defines the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     */
    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            'auth' => [
                'user' => function () {
                    if (! auth()->check()) {
                        return null;
                    }
                    /** @var User */
                    $user = auth()->user();

                    $acl = Cache::remember("user.{$user->id}.auth_acl", 300, function () use ($user) {
                        return [
                            'roles' => $user->getRoleNames()->values()->all(),
                            'permissions' => $user->getAllPermissions()->pluck('name')->values()->all(),
                        ];
                    });

                    return [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'avatar' => $user->avatar,
                        'job_title' => $user->job_title,
                        'roles' => $acl['roles'],
                        'permissions' => $acl['permissions'],
                    ];
                },
                'notifications' => function () {
                    if (! auth()->check()) {
                        return null;
                    }

                    $userId = auth()->id();

                    return Cache::remember("user.{$userId}.notifications.latest", 30, function () {
                        return NotificationService::getLatest(6);
                    });
                },
            ],
            'shared' => [
                'roles' => fn () => Cache::remember('shared.roles', 3600, function () {
                    return Role::orderBy('name')->get(['id', 'name'])->toArray();
                }),
                'regional' => fn () => [
                    ...config('regional'),
                    'default_country_id' => Cache::remember('regional.default_country_id', 3600, fn () => Country::where('name', config('regional.country'))->value('id')),
                    'default_currency_id' => Cache::remember('regional.default_currency_id', 3600, fn () => Currency::where('code', config('regional.currency'))->value('id')),
                ],
            ],
            'flash' => session()->get('flash'),
            'version' => config('app.version'),
        ]);
    }
}
