<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\JsonResponse;

class AdminBookingController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(
            Booking::query()
                ->orderByDesc('id')
                ->get([
                    'id',
                    'full_name',
                    'email',
                    'phone',
                    'destination',
                    'travel_date',
                    'travelers',
                    'package_type',
                ])
        );
    }
}
