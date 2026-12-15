<?php

namespace Tests\Feature;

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
}
