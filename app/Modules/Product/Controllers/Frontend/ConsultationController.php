<?php

namespace App\Modules\Product\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Modules\Product\Enums\ConsultationStatus;
use App\Modules\Product\Http\Resources\Admin\ConsultationResource;
use App\Modules\Product\Models\Consultation;
use App\Modules\Product\Repositories\ConsultationRepository;
use Inertia\Inertia;
use Inertia\Response;

class ConsultationController extends Controller
{
    public function __construct(
        private ConsultationRepository $repository,
    ) {}

    /**
     * Display every published consultation.
     */
    public function index(): Response
    {
        return Inertia::render('Product/Frontend/consultations/Index', [
            'consultations' => ConsultationResource::collection($this->repository->getPublished())->resolve(),
        ]);
    }

    /**
     * Display a single consultation with a few others to explore.
     */
    public function show(Consultation $consultation): Response
    {
        // Only published, non-archived consultations are public.
        if ($consultation->status !== ConsultationStatus::Published || $consultation->is_archive) {
            abort(404);
        }

        return Inertia::render('Product/Frontend/consultations/Show', [
            'consultation' => (new ConsultationResource($consultation))->resolve(),
            'others' => ConsultationResource::collection($this->repository->getOthers($consultation))->resolve(),
        ]);
    }
}
