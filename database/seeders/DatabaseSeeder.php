<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        Role::findOrCreate('kasir');
        Role::findOrCreate('customer');

        $kasir = User::forceCreate([
            'name' => 'Kasir',
            'email' => 'kasir@kiat.test',
            'password' => bcrypt('password123'),
            'email_verified_at' => now(),
        ]);

        $kasir->assignRole('kasir');
    }
}
