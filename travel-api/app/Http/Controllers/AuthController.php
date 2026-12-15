<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $email = $request->input('email');
        if (is_string($email)) {
            $request->merge(['email' => strtolower(trim($email))]);
        }

        $validated = $request->validate([
            'firstName' => ['required', 'string', 'max:100'],
            'lastName' => ['required', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:254', 'unique:users,email'],
            'mobile' => [
                'required',
                'string',
                'max:20',
                'regex:/^\+?[0-9\s().-]{7,20}$/',
                function (string $attribute, string $value, \Closure $fail): void {
                    $digits = preg_replace('/\D/', '', $value);

                    if (strlen($digits) < 7 || strlen($digits) > 15) {
                        $fail('The mobile number must contain 7 to 15 digits.');
                    }
                },
            ],
            'password' => ['required', 'string', 'min:8', 'max:72'],
        ]);

        User::create([
            'name' => trim($validated['firstName'].' '.$validated['lastName']),
            'email' => strtolower($validated['email']),
            'mobile' => trim($validated['mobile']),
            'password' => $validated['password'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Your account has been created successfully.',
        ], 201);
    }

    public function login(Request $request)
    {
        $email = $request->input('email');
        if (is_string($email)) {
            $request->merge(['email' => strtolower(trim($email))]);
        }

        $credentials = $request->validate([
            'email' => ['required', 'string', 'email', 'max:254'],
            'password' => ['required', 'string', 'max:72'],
        ]);

        if (! Auth::attempt($credentials)) {
            return response()->json([
                'success' => false,
                'message' => 'Email or password is incorrect.',
            ], 401);
        }

        $request->session()->regenerate();

        return response()->json([
            'success' => true,
            'message' => 'Welcome back, '.Auth::user()->name.'.',
            'is_admin' => Auth::user()->is_admin,
        ]);
    }

    public function logout(Request $request)
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'success' => true,
            'message' => 'You have been signed out.',
        ]);
    }
}
