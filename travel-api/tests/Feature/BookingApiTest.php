<?php

namespace Tests\Feature;

use App\Models\Booking;
use App\Models\User;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class BookingApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('email');
            $table->string('phone');
            $table->string('destination');
            $table->date('travel_date');
            $table->integer('travelers');
            $table->string('package_type');
        });
    }

    public function test_booking_request_is_saved_to_the_database(): void
    {
        $this->postJson('/api/bookings', [
            'name' => 'Taylor Traveler',
            'email' => 'taylor@example.com',
            'phone' => '+1 555 0100',
            'destination' => 'Goa',
            'travel_date' => '2027-01-15',
            'travelers' => '2',
            'package_type' => 'Domestic',
        ])
            ->assertCreated()
            ->assertJsonPath('success', true);

        $this->assertDatabaseHas('bookings', [
            'full_name' => 'Taylor Traveler',
            'email' => 'taylor@example.com',
            'destination' => 'Goa',
            'travelers' => 2,
        ]);
    }

    public function test_admin_can_view_booking_information_newest_first(): void
    {
        $admin = User::create([
            'name' => 'Travel Admin',
            'email' => 'admin@example.com',
            'password' => 'password123',
        ]);
        $admin->forceFill(['is_admin' => true])->save();

        Booking::create([
            'full_name' => 'First Traveler',
            'email' => 'first@example.com',
            'phone' => '+91 98765 43210',
            'destination' => 'Goa',
            'travel_date' => '2027-01-15',
            'travelers' => 2,
            'package_type' => 'Domestic',
        ]);
        Booking::create([
            'full_name' => 'Latest Traveler',
            'email' => 'latest@example.com',
            'phone' => '+91 98765 43211',
            'destination' => 'Bali',
            'travel_date' => '2027-02-20',
            'travelers' => 3,
            'package_type' => 'International',
        ]);

        $this->actingAs($admin)
            ->getJson('/api/admin/bookings')
            ->assertOk()
            ->assertJsonCount(2)
            ->assertJsonPath('0.full_name', 'Latest Traveler')
            ->assertJsonPath('0.email', 'latest@example.com')
            ->assertJsonPath('0.destination', 'Bali')
            ->assertJsonPath('1.full_name', 'First Traveler');
    }

    public function test_only_admins_can_view_booking_information(): void
    {
        $this->getJson('/api/admin/bookings')->assertUnauthorized();

        $user = User::create([
            'name' => 'Website User',
            'email' => 'user@example.com',
            'password' => 'password123',
        ]);

        $this->actingAs($user)
            ->getJson('/api/admin/bookings')
            ->assertForbidden();
    }
}
