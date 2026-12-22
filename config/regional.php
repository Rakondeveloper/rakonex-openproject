<?php

return [
    'country' => env('APP_COUNTRY', 'Qatar'),
    'country_code' => env('APP_COUNTRY_CODE', 'QA'),
    'currency' => env('APP_CURRENCY', 'QAR'),
    'currency_name' => 'Qatari Riyal',
    'currency_symbol' => 'ر.ق',
    'currency_decimals' => 2,
    'phone_code' => '+974',
    'timezone' => env('APP_TIMEZONE', 'Asia/Qatar'),
    'default_language' => env('APP_LOCALE', 'en'),
    'locale' => env('APP_REGIONAL_LOCALE', 'en-QA'),
    'supported_locales' => ['en', 'ar'],
    'rtl' => env('APP_RTL', false),
    'date_format' => env('APP_DATE_FORMAT', 'DD/MM/YYYY'),
    'time_format' => env('APP_TIME_FORMAT', 'HH:mm'),
    'invoice' => [
        'payment_terms_days' => (int) env('INVOICE_PAYMENT_TERMS_DAYS', 14),
        'date_format' => 'd/m/Y',
        'currency_format' => '{CODE} {VALUE}',
    ],
];
