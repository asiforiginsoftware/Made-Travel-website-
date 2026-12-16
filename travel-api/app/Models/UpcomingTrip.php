<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UpcomingTrip extends Model
{
    protected $fillable = [
        'title',
        'location',
        'price',
        'image_url',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
        ];
    }
}
