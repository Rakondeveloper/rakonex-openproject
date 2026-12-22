<?php

namespace App\Services;

use App\Models\Invoice;
use App\Models\OwnerCompany;
use App\Models\Task;
use App\Services\Invoice\Invoice as InvoiceGenerator;
use App\Services\Invoice\InvoiceItem;
use LaravelDaily\Invoices\Classes\Party;

class InvoiceService
{
    public static function generate(Invoice $invoice): void
    {
        $ownerCompany = OwnerCompany::with(['country'])->first();
        $clientCompany = $invoice->clientCompany;

        $invoice->load([
            'tasks' => fn ($query) => $query->withSum('timeLogs AS total_minutes', 'minutes'),
        ]);

        $formatAddress = function ($company) {
            $parts = array_filter([
                $company->building_number ? "Bldg {$company->building_number}" : null,
                $company->street_name ?: $company->address,
                $company->zone_number ? "Zone {$company->zone_number}" : null,
                $company->area,
                $company->city,
                $company->postal_code ? "P.O. Box {$company->postal_code}" : null,
                $company->country?->name,
            ]);

            return implode(', ', $parts);
        };

        $owner = new Party([
            'name' => $ownerCompany->name,
            'phone' => $ownerCompany->phone,
            'address' => $formatAddress($ownerCompany),
            'custom_fields' => [
                'business id' => $ownerCompany->business_id,
                'tax id' => $ownerCompany->tax_id,
                'vat' => $ownerCompany->tax > 0 ? $ownerCompany->vat : null,
            ],
        ]);

        $client = new Party([
            'name' => $clientCompany->name,
            'address' => $formatAddress($clientCompany),
            'custom_fields' => [
                'business id' => $clientCompany->business_id,
                'tax id' => $clientCompany->tax_id,
                'vat' => $clientCompany->vat,
            ],
        ]);

        $items = [];

        // Fixed amount invoice
        // dd($invoice->toArray());
        if ($invoice->isFixedAmount()) {
            foreach ($invoice->tasks as $index => $task) {
                $items[] = InvoiceItem::make($task->name)
                    ->pricePerUnit($index === 0 ? $invoice->amount / 100 : 0)
                    ->quantity(1);
            }
        } else {
            // Default invoice
            $items = $invoice->tasks->map(function (Task $task) use ($invoice) {
                if ($task->isFixedPrice()) {
                    // Fixed price task
                    return InvoiceItem::make($task->name)
                        ->pricingType($task->pricing_type->value)
                        ->pricePerUnit($task->price / 100)
                        ->quantity(1);
                } else {
                    // Hourly task
                    return InvoiceItem::make($task->name)
                        ->pricingType($task->pricing_type->value)
                        ->pricePerUnit($invoice->hourly_rate / 100)
                        ->quantity(round($task->total_minutes / 60, 2))
                        ->units('hours');
                }
            });
        }

        $filename = today()->year.'/'.$invoice->number.' - '.trim($client->name);

        $pdf = InvoiceGenerator::make('invoice');

        if ($ownerCompany->tax > 0) {
            $pdf->taxRate($ownerCompany->tax / 100);
        }
        if (! empty($ownerCompany->logo)) {
            $pdf->logo(public_path($ownerCompany->logo));
        }
        if (! empty($invoice->note)) {
            $pdf->notes($invoice->note);
        }

        $pdf->sequence($invoice->number)
            ->serialNumberFormat('{SEQUENCE}')
            ->type($invoice->type)
            ->seller($owner)
            ->buyer($client)
            ->date($invoice->created_at)
            ->dateFormat(config('regional.invoice.date_format', 'd/m/Y'))
            ->payUntilDays(config('regional.invoice.payment_terms_days', 14))
            ->currencySymbol($clientCompany->currency?->symbol ?? config('regional.currency_symbol', 'ر.ق'))
            ->currencyCode($clientCompany->currency?->code ?? config('regional.currency', 'QAR'))
            ->currencyDecimals($clientCompany->currency?->decimals ?? config('regional.currency_decimals', 2))
            ->currencyFormat(config('regional.invoice.currency_format', '{CODE} {VALUE}'))
            ->setCustomData([
                'iban' => $ownerCompany->iban,
                'swift' => $ownerCompany->swift,
            ])
            ->filename($filename)
            ->addItems($items)
            ->save('invoices');

        $invoice->update(['filename' => $filename.'.pdf']);
    }
}
