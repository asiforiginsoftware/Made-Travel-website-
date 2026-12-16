<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AdminUsersApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_and_list_admin_users_who_can_log_in(): void
    {
        $admin = User::create([
            'name' => 'Travel Admin',
            'email' => 'admin@example.com',
            'password' => 'password123',
        ]);
        $admin->forceFill(['is_admin' => true])->save();
        $customer = User::create([
            'name' => 'Website Customer',
            'email' => 'customer@example.com',
            'password' => 'password123',
        ]);

        $response = $this->actingAs($admin)->postJson('/api/admin/users', [
            'name' => 'New Staff Member',
            'email' => 'STAFF@example.com',
            'mobile' => '+91 98765 43210',
            'password' => 'staff-password',
        ]);

        $response->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.name', 'New Staff Member')
            ->assertJsonPath('data.email', 'staff@example.com');

        $staffId = $response->json('data.id');
        $this->assertIsInt($staffId);
        $this->assertDatabaseHas('users', [
            'id' => $staffId,
            'email' => 'staff@example.com',
            'is_admin' => true,
        ]);
        $this->assertNotSame(
            'staff-password',
            User::findOrFail($staffId)->password
        );

        $this->getJson('/api/admin/users')
            ->assertOk()
            ->assertJsonCount(2)
            ->assertJsonFragment([
                'id' => $staffId,
                'name' => 'New Staff Member',
                'email' => 'staff@example.com',
            ])
            ->assertJsonMissing([
                'id' => $customer->id,
                'email' => 'customer@example.com',
            ]);

        Auth::shouldUse('web');

        $this->withHeader('Origin', 'http://localhost:5173')
            ->postJson('/api/login', [
                'email' => 'staff@example.com',
                'password' => 'staff-password',
            ])->assertOk()
            ->assertJsonPath('is_admin', true);
    }

    public function test_only_admins_can_create_or_list_admin_users(): void
    {
        $this->getJson('/api/admin/users')->assertUnauthorized();
        $this->postJson('/api/admin/users', [])->assertUnauthorized();

        $user = User::create([
            'name' => 'Website User',
            'email' => 'user@example.com',
            'password' => 'password123',
        ]);

        $this->actingAs($user)
            ->getJson('/api/admin/users')
            ->assertForbidden();

        $this->postJson('/api/admin/users', [
            'name' => 'Unauthorized Admin',
            'email' => 'unauthorized@example.com',
            'password' => 'password123',
        ])->assertForbidden();

        $this->assertDatabaseMissing('users', [
            'email' => 'unauthorized@example.com',
        ]);
    }

    public function test_admin_user_creation_validates_email_and_password(): void
    {
        $admin = User::create([
            'name' => 'Travel Admin',
            'email' => 'admin@example.com',
            'password' => Hash::make('password123'),
        ]);
        $admin->forceFill(['is_admin' => true])->save();

        $this->actingAs($admin)
            ->postJson('/api/admin/users', [
                'name' => 'Invalid Staff',
                'email' => 'not-an-email',
                'password' => 'short',
            ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['email', 'password']);
    }
}
