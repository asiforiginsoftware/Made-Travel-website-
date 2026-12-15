<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class DemoAdminSeeder extends Seeder
{
    public function run(): void
    {
        if (! app()->environment('local')) {
            throw new RuntimeException('The demo admin account can only be seeded locally.');
        }

        $name = env('DEMO_ADMIN_NAME');
        $email = env('DEMO_ADMIN_EMAIL');
        $password = env('DEMO_ADMIN_PASSWORD');

        if (
            ! is_string($name) || trim($name) === ''
            || ! is_string($email) || ! filter_var($email, FILTER_VALIDATE_EMAIL)
            || ! is_string($password) || strlen($password) < 16
        ) {
            throw new RuntimeException(
                'Set a name, valid email, and password of at least 16 characters for the demo admin.'
            );
        }

        $admin = User::firstOrNew(['email' => strtolower(trim($email))]);
        $admin->name = trim($name);
        $admin->mobile = null;
        $admin->password = $password;
        $admin->is_admin = true;
        $admin->save();

        $this->command?->info("Demo admin account ready for {$admin->email}.");
    }
}
