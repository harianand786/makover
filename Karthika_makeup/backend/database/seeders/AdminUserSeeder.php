<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Create the default admin user.
     * Run: php artisan db:seed --class=AdminUserSeeder
     *
     * Login credentials:
     *   Email:    admin@karthikamakeup.com
     *   Password: Admin@1234
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@karthikamakeup.com'],
            [
                'name'     => 'Karthika Admin',
                'email'    => 'admin@karthikamakeup.com',
                'password' => Hash::make('Admin@1234'),
            ]
        );

        $this->command->info('Admin user created: admin@karthikamakeup.com / Admin@1234');
    }
}
