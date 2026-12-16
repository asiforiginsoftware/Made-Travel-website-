<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminUserController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(
            User::query()
                ->where('is_admin', true)
                ->orderByDesc('id')
                ->get(['id', 'name', 'email', 'mobile', 'created_at'])
        );
    }

    public function store(Request $request): JsonResponse
    {
        $email = $request->input('email');
        if (is_string($email)) {
            $request->merge(['email' => strtolower(trim($email))]);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:254', 'unique:users,email'],
            'mobile' => [
                'nullable',
                'string',
                'max:20',
                'regex:/^\+?[0-9\s().-]{7,20}$/',
            ],
            'password' => ['required', 'string', 'min:8', 'max:72'],
        ]);

        $user = new User;
        $user->name = trim($validated['name']);
        $user->email = $validated['email'];
        $user->mobile = isset($validated['mobile'])
            ? trim($validated['mobile'])
            : null;
        $user->password = $validated['password'];
        $user->is_admin = true;
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Admin user created successfully.',
            'data' => $user->only(['id', 'name', 'email', 'mobile', 'created_at']),
        ], 201);
    }
}
