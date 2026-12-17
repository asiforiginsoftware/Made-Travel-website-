<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_creates_a_laravel_user(): void
    {
        $response = $this->withHeader('Origin', 'http://localhost:5173')
            ->postJson('/api/register', [
                'firstName' => 'Asha',
                'lastName' => 'Patel',
                'email' => 'ASHA@example.com',
                'mobile' => '+91 98765 43210',
                'password' => 'password123',
            ]);

        $response->assertCreated()
            ->assertJsonPath('success', true);

        $this->assertDatabaseHas('users', [
            'name' => 'Asha Patel',
            'email' => 'asha@example.com',
            'mobile' => '+91 98765 43210',
        ]);
    }

    public function test_login_authenticates_and_exposes_the_session_user(): void
    {
        User::create([
            'name' => 'Asha Patel',
            'email' => 'asha@example.com',
            'password' => 'password123',
        ]);

        $this->withHeader('Origin', 'http://localhost:5173')
            ->postJson('/api/login', [
                'email' => 'ASHA@example.com',
                'password' => 'password123',
            ])
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->withHeader('Origin', 'http://localhost:5173')
            ->getJson('/api/user')
            ->assertOk()
            ->assertJsonPath('name', 'Asha Patel');
    }

    public function test_login_rejects_an_incorrect_password(): void
    {
        User::create([
            'name' => 'Asha Patel',
            'email' => 'asha@example.com',
            'password' => Hash::make('password123'),
        ]);

        $this->postJson('/api/login', [
            'email' => 'asha@example.com',
            'password' => 'wrong-password',
        ])->assertUnauthorized()
            ->assertJsonPath('success', false);
    }

    public function test_admin_login_includes_the_admin_status(): void
    {
        $admin = User::create([
            'name' => 'Travel Admin',
            'email' => 'admin@example.com',
            'password' => 'password123',
        ]);
        $admin->forceFill(['is_admin' => true])->save();

        $this->withHeader('Origin', 'http://localhost:5173')
            ->postJson('/api/login', [
                'email' => 'admin@example.com',
                'password' => 'password123',
            ])->assertOk()
            ->assertJsonPath('is_admin', true);
    }

    public function test_authenticated_user_can_sign_out(): void
    {
        $admin = User::create([
            'name' => 'Travel Admin',
            'email' => 'admin@example.com',
            'password' => 'password123',
        ]);
        $admin->forceFill(['is_admin' => true])->save();

        $this->withHeader('Origin', 'http://localhost:5173')
            ->postJson('/api/login', [
                'email' => 'admin@example.com',
                'password' => 'password123',
            ])
            ->assertOk();

        $this->withHeader('Origin', 'http://localhost:5173')
            ->postJson('/api/logout')
            ->assertOk()
            ->assertJsonPath('success', true);

        Auth::forgetGuards();

        $this->withHeader('Origin', 'http://localhost:5173')
            ->getJson('/api/user')
            ->assertUnauthorized();
    }
}
