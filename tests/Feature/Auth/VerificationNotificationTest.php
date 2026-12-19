<?php

use App\Models\User;
use App\Modules\CMS\Models\ErrorLog;
use App\Modules\Notification\Mail\VerifyEmail;
use Illuminate\Support\Facades\Mail;
use Laravel\Fortify\Features;

beforeEach(function () {
    $this->skipUnlessFortifyHas(Features::emailVerification());
});

test('sends verification notification', function () {
    Mail::fake();

    $user = User::factory()->unverified()->create();

    $this->actingAs($user)
        ->post(route('verification.send'))
        ->assertRedirect(route('home'));

    Mail::assertSent(VerifyEmail::class, fn (VerifyEmail $mail) => $mail->hasTo($user->email));
});

test('does not send verification notification if email is verified', function () {
    Mail::fake();

    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('verification.send'))
        ->assertRedirect(route('dashboard', absolute: false));

    Mail::assertNothingSent();
});

test('resending the verification email sends a fresh branded verification link', function () {
    Mail::fake();

    $user = User::factory()->unverified()->create();

    $this->actingAs($user)->post(route('verification.send'))->assertSessionHas('status', 'verification-link-sent');

    Mail::assertSent(VerifyEmail::class, 1);
    Mail::assertSent(VerifyEmail::class, fn (VerifyEmail $mail) => $mail->hasTo($user->email));
});

test('a mail delivery failure on resend is recorded in the error logs without failing the request', function () {
    config([
        'mail.default' => 'smtp',
        'mail.mailers.smtp.host' => '127.0.0.1',
        'mail.mailers.smtp.port' => 1,
    ]);

    $user = User::factory()->unverified()->create();

    $this->actingAs($user)->post(route('verification.send'))->assertSessionHas('status', 'verification-link-sent');

    expect(ErrorLog::where('message', 'Verification email failed')->sole()->context['recipient'])->toBe($user->email);
});
