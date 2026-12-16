<?php

namespace App\Http\Controllers;

use App\Models\UpcomingTrip;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UpcomingTripController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(UpcomingTrip::query()->latest()->get());
    }

    public function store(Request $request): JsonResponse
    {
        $trip = UpcomingTrip::create($request->validate($this->tripRules()));

        return response()->json([
            'success' => true,
            'message' => 'Upcoming trip created successfully.',
            'data' => $trip,
        ], 201);
    }

    public function update(Request $request, UpcomingTrip $upcomingTrip): JsonResponse
    {
        $upcomingTrip->update($request->validate($this->tripRules()));

        return response()->json([
            'success' => true,
            'message' => 'Upcoming trip updated successfully.',
            'data' => $upcomingTrip->refresh(),
        ]);
    }

    public function destroy(UpcomingTrip $upcomingTrip): JsonResponse
    {
        $upcomingTrip->delete();

        return response()->json([
            'success' => true,
            'message' => 'Upcoming trip deleted successfully.',
        ]);
    }

    private function tripRules(): array
    {
        return [
            'title' => ['required', 'string', 'max:150'],
            'location' => ['required', 'string', 'max:150'],
            'price' => ['required', 'numeric', 'min:0'],
            'image_url' => ['required', 'url', 'max:2048'],
        ];
    }
}
