<?php

namespace Tests\Feature;

use App\Models\TourPackage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TourPackagesApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_a_tour_package(): void
    {
        $admin = User::create([
            'name' => 'Travel Admin',
            'email' => 'admin@example.com',
            'password' => 'password123',
        ]);
        $admin->forceFill(['is_admin' => true])->save();

        $this->actingAs($admin)
            ->postJson('/api/admin/packages', [
                'title' => 'Goa Escape',
                'country' => 'India',
                'category' => 'Domestic',
                'days' => 5,
                'price' => 24999,
                'old_price' => 29999,
                'image_url' => 'https://example.com/goa.jpg',
                'description' => 'A relaxing five-day Goa tour.',
                'is_published' => true,
            ])
            ->assertCreated()
            ->assertJsonPath('data.category', 'Domestic');

        $this->assertDatabaseHas('tour_packages', [
            'title' => 'Goa Escape',
            'category' => 'Domestic',
            'is_published' => true,
        ]);
    }

    public function test_non_admin_cannot_create_a_tour_package(): void
    {
        $user = User::create([
            'name' => 'Website User',
            'email' => 'user@example.com',
            'password' => 'password123',
        ]);

        $this->actingAs($user)
            ->postJson('/api/admin/packages', [])
            ->assertForbidden();
    }

    public function test_public_package_list_only_contains_published_packages(): void
    {
        TourPackage::create([
            'title' => 'Published Tour',
            'country' => 'India',
            'category' => 'Domestic',
            'days' => 3,
            'price' => 12000,
            'description' => 'A published tour package.',
            'is_published' => true,
        ]);
        TourPackage::create([
            'title' => 'Draft Tour',
            'country' => 'Nepal',
            'category' => 'International',
            'days' => 4,
            'price' => 18000,
            'description' => 'A draft tour package.',
            'is_published' => false,
        ]);

        $this->getJson('/api/packages')
            ->assertOk()
            ->assertJsonCount(1)
            ->assertJsonPath('0.title', 'Published Tour');
    }
}
