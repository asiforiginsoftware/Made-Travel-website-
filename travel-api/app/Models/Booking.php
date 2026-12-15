<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'full_name',
        'email',
        'phone',
        'destination',
        'travel_date',
        'travelers',
        'package_type',
    ];
}