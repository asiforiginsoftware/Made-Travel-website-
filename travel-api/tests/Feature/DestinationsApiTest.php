<?php

namespace Tests\Feature;

use App\Models\Destination;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DestinationsApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_update_and_delete_destinations(): void
    {
        $admin = User::create([
            'name' => 'Travel Admin',
            'email' => 'admin@example.com',
            'password' => 'password123',
        ]);
        $admin->forceFill(['is_admin' => true])->save();

        $this->getJson('/api/destinations')
            ->assertOk()
            ->assertJsonCount(6)
            ->assertJsonPath('0.name', 'Bali');

        $response = $this->actingAs($admin)->postJson('/api/admin/destinations', [
            'name' => 'Goa',
            'country' => 'India',
            'category' => 'Beaches',
            'image_url' => 'https://example.com/goa.jpg',
            'description' => 'Relax on the coast.',
            'is_published' => true,
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.name', 'Goa')
            ->assertJsonPath('data.is_published', true);

        $destinationId = $response->json('data.id');
        $this->getJson('/api/destinations')
            ->assertOk()
            ->assertJsonCount(7)
            ->assertJsonFragment(['id' => $destinationId]);

        $this->putJson("/api/admin/destinations/{$destinationId}", [
            'name' => 'Updated Goa',
            'country' => 'India',
            'category' => 'Coast',
            'image_url' => 'https://example.com/updated-goa.jpg',
            'description' => 'Explore the updated coast.',
            'is_published' => false,
        ])
            ->assertOk()
            ->assertJsonPath('data.name', 'Updated Goa')
            ->assertJsonPath('data.is_published', false);

        $this->getJson('/api/destinations')->assertOk()->assertJsonCount(6);

        $this->deleteJson("/api/admin/destinations/{$destinationId}")
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->assertDatabaseMissing('destinations', ['id' => $destinationId]);
    }

    public function test_only_admins_can_manage_destinations(): void
    {
        $this->getJson('/api/admin/destinations')->assertUnauthorized();

        $user = User::create([
            'name' => 'Website User',
            'email' => 'user@example.com',
            'password' => 'password123',
        ]);

        $this->actingAs($user)
            ->postJson('/api/admin/destinations', [
                'name' => 'Goa',
                'country' => 'India',
                'category' => 'Beaches',
                'image_url' => 'https://example.com/goa.jpg',
                'description' => 'Relax on the coast.',
            ])
            ->assertForbidden();
    }

    public function test_public_destination_list_only_contains_published_destinations(): void
    {
        Destination::create([
            'name' => 'Published Place',
            'country' => 'India',
            'category' => 'Beaches',
            'image_url' => 'https://example.com/published.jpg',
            'description' => 'A public destination.',
            'is_published' => true,
        ]);
        Destination::create([
            'name' => 'Hidden Place',
            'country' => 'India',
            'category' => 'Mountains',
            'image_url' => 'https://example.com/hidden.jpg',
            'description' => 'A hidden destination.',
            'is_published' => false,
        ]);

        $this->getJson('/api/destinations')
            ->assertOk()
            ->assertJsonCount(7)
            ->assertJsonFragment(['name' => 'Published Place'])
            ->assertJsonMissing(['name' => 'Hidden Place']);
    }
}
