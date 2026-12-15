<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Booking;

class BookingController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'phone' => 'required|string|max:20',
            'destination' => 'required|string',
            'travel_date' => 'required|date',
            'travelers' => 'required|integer|min:1',
            'package_type' => 'required|string',
        ]);

        $booking = Booking::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Booking submitted successfully!',
            'data' => $booking
        ], 201);
    }
}