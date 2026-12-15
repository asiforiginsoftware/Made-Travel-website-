<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TourPackage extends Model
{
    protected $fillable = [
        'title',
        'country',
        'category',
        'days',
        'price',
        'old_price',
        'image_url',
        'description',
        'reviews',
        'is_published',
    ];

    protected function casts(): array
    {
        return [
            'days' => 'integer',
            'price' => 'decimal:2',
            'old_price' => 'decimal:2',
            'reviews' => 'integer',
            'is_published' => 'boolean',
        ];
    }
}
