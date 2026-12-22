<?php

namespace App\Http\Controllers\Account;

use App\Http\Controllers\Controller;
use App\Http\Resources\Notification\NotificationGroupedByDateCollection;
use Illuminate\Notifications\DatabaseNotification;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;
use Inertia\Response;

class NotificationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Account/Notifications/Index', [
            'groups' => new NotificationGroupedByDateCollection(
                auth()
                    ->user()
                    ->notifications()
                    ->latest()
                    ->get()
            ),
        ]);
    }

    public function read(DatabaseNotification $notification)
    {
        if ($notification->notifiable_type !== auth()->user()->getMorphClass()
            || $notification->notifiable_id !== auth()->id()) {
            abort(403);
        }

        $notification->markAsRead();
        Cache::forget('user.'.auth()->id().'.notifications.latest');

        return response()->json();
    }

    public function readAll()
    {
        auth()->user()->unreadNotifications()->update(['read_at' => now()]);
        Cache::forget('user.'.auth()->id().'.notifications.latest');

        return response()->json();
    }
}
