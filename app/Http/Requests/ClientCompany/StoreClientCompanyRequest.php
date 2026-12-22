<?php

namespace App\Http\Requests\ClientCompany;

use App\Rules\PhoneNumber;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreClientCompanyRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', Rule::unique('client_companies', 'name')->whereNull('archived_at')],
            'address' => 'string|nullable',
            'building_number' => 'string|nullable',
            'street_name' => 'string|nullable',
            'zone_number' => 'string|nullable',
            'area' => 'string|nullable',
            'postal_code' => 'string|nullable',
            'city' => 'string|nullable',
            'country_id' => 'integer|nullable',
            'currency_id' => 'integer|nullable',
            'email' => 'email:rfc,dns|nullable',
            'phone' => ['string', 'nullable', new PhoneNumber],
            'web' => 'string|nullable',
            'iban' => 'string|nullable',
            'swift' => 'string|nullable',
            'business_id' => 'string|nullable',
            'tax_id' => 'string|nullable',
            'vat' => 'string|nullable',
            'clients' => 'array|nullable',
        ];
    }
}
