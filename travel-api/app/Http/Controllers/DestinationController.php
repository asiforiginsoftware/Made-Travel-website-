<?php

namespace App\Http\Controllers;

use App\Models\Destination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DestinationController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(
            Destination::query()
                ->where('is_published', true)
                ->latest()
                ->get()
        );
    }

    public function adminIndex(): JsonResponse
    {
        return response()->json(Destination::query()->latest()->get());
    }

    public function store(Request $request): JsonResponse
    {
        $destination = Destination::create($request->validate($this->destinationRules()));

        return response()->json([
            'success' => true,
            'message' => 'Destination created successfully.',
            'data' => $destination,
        ], 201);
    }

    public function update(Request $request, Destination $destination): JsonResponse
    {
        $destination->update($request->validate($this->destinationRules()));

        return response()->json([
            'success' => true,
            'message' => 'Destination updated successfully.',
            'data' => $destination->refresh(),
        ]);
    }

    public function destroy(Destination $destination): JsonResponse
    {
        $destination->delete();

        return response()->json([
            'success' => true,
            'message' => 'Destination deleted successfully.',
        ]);
    }

    private function destinationRules(): array
    {
        return [
            'name' => ['required', 'string', 'max:150'],
            'country' => ['required', 'string', 'max:100'],
            'category' => ['required', 'string', 'max:80'],
            'image_url' => ['required', 'url', 'max:2048'],
            'description' => ['required', 'string', 'max:2000'],
            'is_published' => ['sometimes', 'boolean'],
        ];
    }
}
