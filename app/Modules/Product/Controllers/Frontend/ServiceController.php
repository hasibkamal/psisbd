<?php

namespace App\Modules\Product\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Http\Resources\Admin\ServiceResource;
use App\Modules\Product\Models\Service;
use App\Modules\Product\Repositories\ServiceRepository;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    public function __construct(
        private ServiceRepository $repository,
    ) {}

    /**
     * Display every published service.
     */
    public function index(): Response
    {
        return Inertia::render('Product/Frontend/services/Index', [
            'services' => ServiceResource::collection($this->repository->getPublished())->resolve(),
        ]);
    }

    /**
     * Display a single service with a few others to explore.
     */
    public function show(Service $service): Response
    {
        // Only published, non-archived services are public.
        if ($service->status !== ServiceStatus::Published || $service->is_archive) {
            abort(404);
        }

        return Inertia::render('Product/Frontend/services/Show', [
            'service' => (new ServiceResource($service))->resolve(),
            'others' => ServiceResource::collection($this->repository->getOthers($service))->resolve(),
        ]);
    }
}
