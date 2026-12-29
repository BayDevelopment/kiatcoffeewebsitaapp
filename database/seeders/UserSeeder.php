<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $accounts = [
            ['role' => 'kasir', 'name' => 'Kasir Kiat', 'email' => 'kasir@kiat.test', 'phone' => '081200000001'],
            ['role' => 'customer', 'name' => 'Customer Contoh', 'email' => 'customer@kiat.test', 'phone' => '081200000002'],
        ];

        foreach ($accounts as $account) {
            Role::findOrCreate($account['role'], 'web');

            $user = User::firstOrNew(['email' => $account['email']]);

            $user->forceFill([
                'name' => $account['name'],
                'phone' => $account['phone'],
                'password' => Hash::make('password'), // hanya untuk development
                'email_verified_at' => now(),
            ])->save();

            $user->syncRoles($account['role']);
        }
    }
}
