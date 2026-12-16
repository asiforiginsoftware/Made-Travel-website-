<?php

namespace Tests\Feature;

use App\Models\AttestationService;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AttestationServicesApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_list_update_and_delete_attestation_services(): void
    {
        $admin = User::create([
            'name' => 'Travel Admin',
            'email' => 'admin@example.com',
            'password' => 'password123',
        ]);
        $admin->forceFill(['is_admin' => true])->save();

        $this->actingAs($admin)
            ->getJson('/api/admin/attestations')
            ->assertOk()
            ->assertExactJson([]);

        $response = $this->postJson('/api/admin/attestations', [
            'type' => 'Degree Attestation',
            'country' => 'United Arab Emirates',
            'fee' => 3500,
            'status' => 'Active',
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.type', 'Degree Attestation')
            ->assertJsonPath('data.country', 'United Arab Emirates');

        $serviceId = $response->json('data.id');
        $this->assertDatabaseHas('attestation_services', [
            'id' => $serviceId,
            'type' => 'Degree Attestation',
            'fee' => 3500,
        ]);

        $this->getJson('/api/admin/attestations')
            ->assertOk()
            ->assertJsonCount(1)
            ->assertJsonPath('0.id', $serviceId);

        $this->putJson("/api/admin/attestations/{$serviceId}", [
            'type' => 'Updated Degree Attestation',
            'country' => 'Saudi Arabia',
            'fee' => 4200,
            'status' => 'Inactive',
        ])
            ->assertOk()
            ->assertJsonPath('data.type', 'Updated Degree Attestation')
            ->assertJsonPath('data.status', 'Inactive');

        $this->deleteJson("/api/admin/attestations/{$serviceId}")
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->assertDatabaseMissing('attestation_services', ['id' => $serviceId]);
    }

    public function test_only_admins_can_manage_attestation_services(): void
    {
        $this->getJson('/api/admin/attestations')->assertUnauthorized();

        $user = User::create([
            'name' => 'Website User',
            'email' => 'user@example.com',
            'password' => 'password123',
        ]);

        $this->actingAs($user)
            ->getJson('/api/admin/attestations')
            ->assertForbidden();

        $this->postJson('/api/admin/attestations', [
            'type' => 'Degree Attestation',
            'country' => 'United Arab Emirates',
            'fee' => 3500,
            'status' => 'Active',
        ])->assertForbidden();
    }
}
