<?php

namespace Tests\Feature;

use App\Models\UpcomingTrip;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpcomingTripsApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_update_and_delete_public_upcoming_trips(): void
    {
        $admin = User::create([
            'name' => 'Travel Admin',
            'email' => 'admin@example.com',
            'password' => 'password123',
        ]);
        $admin->forceFill(['is_admin' => true])->save();

        $this->getJson('/api/upcoming-trips')
            ->assertOk()
            ->assertExactJson([]);

        $response = $this->actingAs($admin)->postJson('/api/admin/upcoming-trips', [
            'title' => 'Island Escape',
            'location' => 'Maldives',
            'price' => 19999,
            'image_url' => 'https://example.com/island.jpg',
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.title', 'Island Escape')
            ->assertJsonPath('data.location', 'Maldives');

        $tripId = $response->json('data.id');
        $this->assertDatabaseHas('upcoming_trips', [
            'id' => $tripId,
            'title' => 'Island Escape',
        ]);

        $this->getJson('/api/upcoming-trips')
            ->assertOk()
            ->assertJsonCount(1)
            ->assertJsonPath('0.id', $tripId);

        $this->putJson("/api/admin/upcoming-trips/{$tripId}", [
            'title' => 'Updated Island Escape',
            'location' => 'Seychelles',
            'price' => 24999,
            'image_url' => 'https://example.com/updated-island.jpg',
        ])
            ->assertOk()
            ->assertJsonPath('data.title', 'Updated Island Escape')
            ->assertJsonPath('data.location', 'Seychelles');

        $this->deleteJson("/api/admin/upcoming-trips/{$tripId}")
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->assertDatabaseMissing('upcoming_trips', ['id' => $tripId]);
        $this->getJson('/api/upcoming-trips')->assertOk()->assertExactJson([]);
    }

    public function test_only_admins_can_manage_upcoming_trips(): void
    {
        $this->getJson('/api/admin/upcoming-trips')->assertUnauthorized();

        $user = User::create([
            'name' => 'Website User',
            'email' => 'user@example.com',
            'password' => 'password123',
        ]);

        $this->actingAs($user)
            ->postJson('/api/admin/upcoming-trips', [
                'title' => 'Island Escape',
                'location' => 'Maldives',
                'price' => 19999,
                'image_url' => 'https://example.com/island.jpg',
            ])
            ->assertForbidden();
    }
}
