<?php

namespace App\Actions\Task;

use App\Enums\PricingType;
use App\Events\Task\AttachmentsUploaded;
use App\Events\Task\TaskCreated;
use App\Models\Project;
use App\Models\Task;
use App\Services\TaskAttachmentService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class CreateTask
{
    public function create(Project $project, array $data): Task
    {
        return DB::transaction(function () use ($project, $data) {
            $pricingType = $data['pricing_type']
                ?? $project->default_pricing_type?->value
                ?? PricingType::HOURLY->value;

            $fixedPrice = null;
            if ($pricingType === PricingType::FIXED->value && isset($data['fixed_price'])) {
                $fixedPrice = (int) ($data['fixed_price'] * 100);
            }

            $priorityId = $data['priority_id'] ?? null;

            $task = $project->tasks()->create([
                'group_id' => $data['group_id'],
                'created_by_user_id' => auth()->id(),
                'assigned_to_user_id' => $data['assigned_to_user_id'] ?? null,
                'name' => $data['name'],
                'number' => $project->tasks()->withArchived()->count() + 1,
                'description' => $data['description'] ?? null,
                'due_on' => $data['due_on'] ?? null,
                'estimation' => $data['estimation'] ?? null,
                'priority_id' => $priorityId === '' ? null : $priorityId,
                'pricing_type' => $pricingType,
                'fixed_price' => $fixedPrice,
                'hidden_from_clients' => $data['hidden_from_clients'] ?? false,
                'billable' => $data['billable'] ?? true,
                'completed_at' => null,
            ]);

            $task->subscribedUsers()->attach($data['subscribed_users'] ?? []);

            $task->labels()->attach($data['labels'] ?? []);

            if (! empty($data['attachments'])) {
                $this->uploadAttachments($task, $data['attachments'], false);
            }

            TaskCreated::dispatch($task);

            return $task;
        });
    }

    public function uploadAttachments(Task $task, array $items, $dispatchEvent = true): Collection
    {
        $storage = new TaskAttachmentService;

        $rows = collect($items)
            ->map(fn (UploadedFile $item) => $storage->storeUploadedFile($task, $item));

        $attachments = $task->attachments()->createMany($rows);

        $task->activities()->create([
            'project_id' => $task->project_id,
            'user_id' => auth()->id(),
            'title' => ($attachments->count() > 1 ? 'Attachments where' : 'Attachment was').' uploaded',
            'subtitle' => "to \"{$task->name}\" by ".auth()->user()->name,
        ]);

        if ($dispatchEvent) {
            AttachmentsUploaded::dispatch($task, $attachments);
        }

        return $attachments;
    }
}
