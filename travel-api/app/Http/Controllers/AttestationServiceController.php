<?php

namespace App\Http\Controllers;

use App\Models\AttestationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AttestationServiceController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(AttestationService::query()->latest()->get());
    }

    public function store(Request $request): JsonResponse
    {
        $service = AttestationService::create($request->validate($this->serviceRules()));

        return response()->json([
            'success' => true,
            'message' => 'Attestation service created successfully.',
            'data' => $service,
        ], 201);
    }

    public function update(Request $request, AttestationService $attestation): JsonResponse
    {
        $attestation->update($request->validate($this->serviceRules()));

        return response()->json([
            'success' => true,
            'message' => 'Attestation service updated successfully.',
            'data' => $attestation->refresh(),
        ]);
    }

    public function destroy(AttestationService $attestation): JsonResponse
    {
        $attestation->delete();

        return response()->json([
            'success' => true,
            'message' => 'Attestation service deleted successfully.',
        ]);
    }

    private function serviceRules(): array
    {
        return [
            'type' => ['required', 'string', 'max:150'],
            'country' => ['required', 'string', 'max:100'],
            'fee' => ['required', 'numeric', 'min:1'],
            'status' => ['required', 'string', Rule::in(['Active', 'Inactive'])],
        ];
    }
}
