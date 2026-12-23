<?php

namespace App\Modules\Product\Database\Seeders;

use App\Models\User;
use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    /**
     * Seed the published engineering services; re-running updates them by name.
     */
    public function run(): void
    {
        $userId = User::query()->orderBy('id')->value('id');

        foreach ($this->services() as $index => $service) {
            Service::updateOrCreate(
                ['name' => $service['name']],
                [
                    'description' => '<p>'.$service['summary'].'</p><ul><li>'.implode('</li><li>', $service['scope']).'</li></ul>',
                    'image' => config('misc.uploads.directories.services').'/service-placeholder.webp',
                    'sort_order' => $index + 1,
                    'is_featured' => $service['is_featured'],
                    'seo_meta_title' => $service['name'].' Service',
                    'seo_meta_keywords' => strtolower($service['name']).', industrial service, engineering service',
                    'seo_meta_description' => $service['summary'],
                    'seo_og_title' => $service['name'].' Service',
                    'seo_og_description' => $service['summary'],
                    'status' => ServiceStatus::Published,
                    'published_at' => now(),
                    'published_by' => $userId,
                    'is_archive' => false,
                    'created_by' => $userId,
                    'updated_by' => $userId,
                ],
            );
        }
    }

    /**
     * @return list<array{name: string, summary: string, scope: list<string>, is_featured: bool}>
     */
    private function services(): array
    {
        return [
            [
                'name' => 'PLC Programming & Commissioning',
                'summary' => 'Our automation engineers write, test and commission PLC programs for new machines and upgrade logic on existing lines.',
                'scope' => ['Control philosophy and I/O list review', 'Ladder, function block and structured text programming', 'Site commissioning and loop testing', 'As-built program backup and handover documents'],
                'is_featured' => true,
            ],
            [
                'name' => 'Control Panel Design & Fabrication',
                'summary' => 'We design and build MCC, PCC and PLC control panels to your load schedule, wired and tested before they leave the workshop.',
                'scope' => ['Single-line and wiring diagrams', 'Component selection and enclosure layout', 'Factory acceptance testing', 'Delivery, installation and termination on site'],
                'is_featured' => true,
            ],
            [
                'name' => 'VFD Installation & Drive Tuning',
                'summary' => 'Correctly sized and tuned variable frequency drives cut energy use and protect motors, pumps and fans.',
                'scope' => ['Drive sizing against motor and load data', 'Installation, cabling and EMC practice', 'Parameter setup and motor auto-tuning', 'Harmonic and performance checks'],
                'is_featured' => true,
            ],
            [
                'name' => 'SCADA & HMI Development',
                'summary' => 'Clear operator screens and plant-wide monitoring so your team sees alarms, trends and production figures in one place.',
                'scope' => ['Screen design to operator workflow', 'Alarm, trend and report configuration', 'PLC and field-device communication setup', 'Operator training'],
                'is_featured' => false,
            ],
            [
                'name' => 'Preventive Maintenance Contracts',
                'summary' => 'Scheduled inspections and servicing that keep electrical and mechanical equipment running and reduce unplanned stoppages.',
                'scope' => ['Equipment survey and maintenance plan', 'Monthly or quarterly service visits', 'Thermographic and insulation checks', 'Service reports with recommended actions'],
                'is_featured' => false,
            ],
            [
                'name' => 'Electric Motor Rewinding & Repair',
                'summary' => 'Workshop repair of AC and DC motors, from bearing replacement to full rewinds, tested to original performance.',
                'scope' => ['Inspection and fault diagnosis', 'Rewinding with class F insulation', 'Bearing and shaft repair', 'No-load and load testing before return'],
                'is_featured' => false,
            ],
            [
                'name' => 'Instrument Calibration',
                'summary' => 'Calibration of pressure, temperature, flow and level instruments against traceable reference standards.',
                'scope' => ['On-site or workshop calibration', 'As-found and as-left readings', 'Adjustment and repair where needed', 'Calibration certificates for audit'],
                'is_featured' => false,
            ],
            [
                'name' => 'Power Factor Correction Installation',
                'summary' => 'Capacitor banks and controllers that raise your power factor, lower utility penalties and free up transformer capacity.',
                'scope' => ['Load and power quality measurement', 'Capacitor bank and detuned reactor sizing', 'Panel installation and controller setup', 'Post-installation performance report'],
                'is_featured' => false,
            ],
        ];
    }
}
