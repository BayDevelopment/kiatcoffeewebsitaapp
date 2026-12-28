<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Notifications\Messages\MailMessage;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        VerifyEmail::toMailUsing(fn($user, string $url) => (new MailMessage)
            ->subject('Verifikasi Email - Kiat Coffee')
            ->view('emails.action', [
                'title' => 'Verifikasi email kamu',
                'name' => $user->name,
                'intro' => 'Terima kasih sudah mendaftar. Klik tombol di bawah untuk mengaktifkan akunmu.',
                'button' => 'Verifikasi Email',
                'url' => $url,
                'expire' => config('auth.verification.expire', 60),
            ]));

        ResetPassword::toMailUsing(fn($user, string $token) => (new MailMessage)
            ->subject('Reset Password - Kiat Coffee')
            ->view('emails.action', [
                'title' => 'Reset password',
                'name' => $user->name,
                'intro' => 'Kami menerima permintaan reset password untuk akunmu.',
                'button' => 'Buat Password Baru',
                'url' => url(route('password.reset', [
                    'token' => $token,
                    'email' => $user->getEmailForPasswordReset(),
                ], false)),
                'expire' => config('auth.passwords.users.expire', 60),
            ]));

        $this->configureDefaults();
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(
            fn(): ?Password => app()->isProduction()
                ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
                : null,
        );
    }
}
