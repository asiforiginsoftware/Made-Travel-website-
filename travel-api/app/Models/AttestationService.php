<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AttestationService extends Model
{
    protected $fillable = [
        'type',
        'country',
        'fee',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'fee' => 'decimal:2',
        ];
    }
}
