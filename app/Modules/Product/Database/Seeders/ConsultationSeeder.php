<?php

namespace App\Modules\Product\Database\Seeders;

use App\Models\User;
use App\Modules\Product\Enums\ConsultationStatus;
use App\Modules\Product\Models\Consultation;
use Illuminate\Database\Seeder;

class ConsultationSeeder extends Seeder
{
    /**
     * Seed the published consultation offerings; re-running updates them by name.
     */
    public function run(): void
    {
        $userId = User::query()->orderBy('id')->value('id');

        foreach ($this->consultations() as $index => $consultation) {
            Consultation::updateOrCreate(
                ['name' => $consultation['name']],
                [
                    'description' => '<p>'.$consultation['summary'].'</p><ul><li>'.implode('</li><li>', $consultation['deliverables']).'</li></ul>',
                    'image' => config('misc.uploads.directories.consultations').'/consultation-placeholder.webp',
                    'sort_order' => $index + 1,
                    'is_featured' => $consultation['is_featured'],
                    'seo_meta_title' => $consultation['name'].' Consultation',
                    'seo_meta_keywords' => strtolower($consultation['name']).', industrial consultation, engineering consultancy',
                    'seo_meta_description' => $consultation['summary'],
                    'seo_og_title' => $consultation['name'].' Consultation',
                    'seo_og_description' => $consultation['summary'],
                    'status' => ConsultationStatus::Published,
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
     * @return list<array{name: string, summary: string, deliverables: list<string>, is_featured: bool}>
     */
    private function consultations(): array
    {
        return [
            [
                'name' => 'Factory Automation Feasibility Study',
                'summary' => 'Find out which processes are worth automating, what it will cost and how quickly it pays back, before you commit to a project.',
                'deliverables' => ['Site survey of current processes', 'Automation options with budget estimates', 'Payback and risk assessment', 'Recommended project roadmap'],
                'is_featured' => true,
            ],
            [
                'name' => 'Energy Audit & Efficiency Assessment',
                'summary' => 'Measure where your plant uses energy and get a ranked list of savings, from drives and lighting to compressed air.',
                'deliverables' => ['Load profiling and metering', 'Compressed air and motor system review', 'Savings estimate for each measure', 'Audit report with priorities'],
                'is_featured' => true,
            ],
            [
                'name' => 'Electrical Safety Audit',
                'summary' => 'An independent review of your electrical installation against safety standards, with clear actions to close any gaps.',
                'deliverables' => ['Inspection of panels, earthing and protection', 'Arc flash and shock hazard review', 'Lockout/tagout procedure check', 'Findings report with corrective actions'],
                'is_featured' => true,
            ],
            [
                'name' => 'Process Instrumentation Design Review',
                'summary' => 'Check that the instruments specified for your process will measure accurately, survive the conditions and integrate with your controls.',
                'deliverables' => ['P&ID and instrument index review', 'Instrument selection and sizing checks', 'Hook-up and installation guidance', 'Review comments and recommendations'],
                'is_featured' => false,
            ],
            [
                'name' => 'Predictive Maintenance Strategy',
                'summary' => 'Move from fixing breakdowns to predicting them, using condition monitoring matched to your critical equipment.',
                'deliverables' => ['Critical equipment ranking', 'Vibration, thermal and oil analysis plan', 'Sensor and software recommendations', 'Implementation plan and KPIs'],
                'is_featured' => false,
            ],
            [
                'name' => 'Spare Parts & Inventory Planning',
                'summary' => 'Keep the spares that prevent long stoppages without tying up cash in stock you never use.',
                'deliverables' => ['Installed equipment and spares review', 'Critical spares list with lead times', 'Minimum and reorder level setting', 'Standardisation opportunities'],
                'is_featured' => false,
            ],
            [
                'name' => 'Machine Safety Risk Assessment',
                'summary' => 'Identify machine hazards and define the guarding and safety controls needed to protect operators.',
                'deliverables' => ['Hazard identification per machine', 'Risk estimation and required performance level', 'Guarding and safety circuit recommendations', 'Risk assessment report'],
                'is_featured' => false,
            ],
            [
                'name' => 'Industrial Network & Cybersecurity Review',
                'summary' => 'Assess how your PLCs, SCADA and plant networks are connected and protect them from outages and cyber threats.',
                'deliverables' => ['Network architecture mapping', 'Vulnerability and access review', 'Segmentation and backup recommendations', 'Prioritised security action plan'],
                'is_featured' => false,
            ],
        ];
    }
}
