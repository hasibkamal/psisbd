<?php

use App\Modules\Product\Database\Seeders\ConsultationSeeder;
use App\Modules\Product\Database\Seeders\ServiceSeeder;
use App\Modules\Product\Enums\ConsultationStatus;
use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Models\Consultation;
use App\Modules\Product\Models\Service;

test('service seeder seeds published services once', function () {
    $this->seed(ServiceSeeder::class);
    $this->seed(ServiceSeeder::class);

    $service = Service::where('slug', 'plc-programming-commissioning')->firstOrFail();

    expect(Service::count())->toBe(8)
        ->and(Service::where('status', '!=', ServiceStatus::Published->value)->count())->toBe(0)
        ->and($service->is_featured)->toBeTrue()
        ->and($service->published_at)->not->toBeNull()
        ->and($service->image)->toBe('uploads/services/service-placeholder.webp');
});

test('consultation seeder seeds published consultations once', function () {
    $this->seed(ConsultationSeeder::class);
    $this->seed(ConsultationSeeder::class);

    $consultation = Consultation::where('slug', 'energy-audit-efficiency-assessment')->firstOrFail();

    expect(Consultation::count())->toBe(8)
        ->and(Consultation::where('status', '!=', ConsultationStatus::Published->value)->count())->toBe(0)
        ->and($consultation->is_featured)->toBeTrue()
        ->and($consultation->image)->toBe('uploads/consultations/consultation-placeholder.webp');
});
