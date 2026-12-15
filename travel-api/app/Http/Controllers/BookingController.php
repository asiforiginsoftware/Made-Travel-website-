<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'phone' => 'required|string|max:20',
            'destination' => 'required|string|max:255',
            'travel_date' => 'required|date',
            'travelers' => 'required|integer|min:1|max:20',
            'package_type' => 'required|string|max:255',
        ]);

        $data['full_name'] = $data['name'];
        unset($data['name']);

        Booking::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Booking submitted successfully!',
        ], 201);
    }
}
