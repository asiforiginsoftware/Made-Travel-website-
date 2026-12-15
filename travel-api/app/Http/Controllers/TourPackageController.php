<?php

namespace App\Http\Controllers;

use App\Models\TourPackage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TourPackageController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(
            TourPackage::query()
                ->where('is_published', true)
                ->latest()
                ->get()
        );
    }

    public function adminIndex(): JsonResponse
    {
        return response()->json(TourPackage::query()->latest()->get());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate($this->packageRules());

        $package = TourPackage::create([
            ...$validated,
            'is_published' => $validated['is_published'] ?? true,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Tour package created successfully.',
            'data' => $package,
        ], 201);
    }

    public function update(Request $request, TourPackage $tourPackage): JsonResponse
    {
        $validated = $request->validate($this->packageRules());

        $tourPackage->update([
            ...$validated,
            'is_published' => $validated['is_published'] ?? $tourPackage->is_published,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Tour package updated successfully.',
            'data' => $tourPackage->refresh(),
        ]);
    }

    public function destroy(TourPackage $tourPackage): JsonResponse
    {
        $tourPackage->delete();

        return response()->json([
            'success' => true,
            'message' => 'Tour package deleted successfully.',
        ]);
    }

    private function packageRules(): array
    {
        return [
            'title' => ['required', 'string', 'max:150'],
            'country' => ['required', 'string', 'max:100'],
            'category' => ['required', 'string', 'max:80'],
            'days' => ['required', 'integer', 'min:1', 'max:365'],
            'price' => ['required', 'numeric', 'min:0'],
            'old_price' => ['nullable', 'numeric', 'min:0'],
            'image_url' => ['nullable', 'url', 'max:2048'],
            'description' => ['required', 'string', 'max:2000'],
            'is_published' => ['sometimes', 'boolean'],
        ];
    }
}
