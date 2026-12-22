<?php

namespace App\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

class PhoneNumber implements ValidationRule
{
    /**
     * Validate Qatar phone numbers (+974 XXXX XXXX / 8-digit local) and international E.164 formats.
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if ($value === null || $value === '') {
            return;
        }

        $normalized = preg_replace('/[\s\-\(\)]+/', '', (string) $value);

        // Qatar local 8-digit mobile (3,5,6,7) or landline (4) or +974 / 00974 prefixed
        $isQatar = preg_match('/^(\+974|00974)?[34567]\d{7}$/', $normalized) === 1;
        // Standard international E.164 format (+ followed by 7 to 15 digits)
        $isInternational = preg_match('/^\+[1-9]\d{6,14}$/', $normalized) === 1;

        if (! $isQatar && ! $isInternational) {
            $fail('The :attribute must be a valid Qatar (+974 XXXX XXXX) or international phone number.');
        }
    }
}
