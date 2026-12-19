<?php

namespace App\Modules\Product\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Modules\Product\DTOs\ServiceDTO;
use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Http\Requests\Admin\StoreServiceRequest;
use App\Modules\Product\Http\Requests\Admin\UpdateServiceRequest;
use App\Modules\Product\Http\Resources\Admin\ServiceResource;
use App\Modules\Product\Models\Service;
use App\Modules\Product\Repositories\ServiceRepository;
use App\Modules\Product\Services\ServiceService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    public function __construct(
        private ServiceService $serviceService,
        private ServiceRepository $repository,
    ) {}

    /**
     * Display a listing of services.
     */
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Service::class);

        $search = $request->query('search');
        $status = $request->query('status');
        $featured = $request->query('featured');
        $isFeatured = $request->filled('featured') ? $request->boolean('featured') : null;
        $sortBy = $request->query('sort_by', 'id');
        $sortDirection = $request->query('sort_direction', 'desc');

        $services = $this->repository->paginate(
            perPage: (int) $request->query('per_page', 15),
            sortBy: $sortBy,
            sortDirection: $sortDirection,
            search: $search,
            status: $status,
            isFeatured: $isFeatured,
        );

        $services->through(fn (Service $service) => (new ServiceResource($service))->resolve());

        return Inertia::render('Product/Admin/services/Index', [
            'services' => $services,
            'stats' => $this->repository->stats(search: $search, isFeatured: $isFeatured),
            'filters' => [
                'search' => $search,
                'status' => $status,
                'featured' => $featured,
                'sort_by' => $sortBy,
                'sort_direction' => $sortDirection,
            ],
            ...$this->formProps(),
        ]);
    }

    /**
     * Show the form for creating a service.
     */
    public function create(): Response
    {
        $this->authorize('create', Service::class);

        return Inertia::render('Product/Admin/services/Create', $this->formProps());
    }

    /**
     * Store a newly created service.
     */
    public function store(StoreServiceRequest $request): RedirectResponse
    {
        $this->authorize('create', Service::class);

        $service = $this->serviceService->create(
            ServiceDTO::fromArray($request->safe()->except(['image', 'seo_og_image'])),
            $request->file('image'),
            $request->file('seo_og_image'),
        );

        return redirect()->route('admin.services.show', $service)
            ->with('success', 'Service created successfully');
    }

    /**
     * Display the specified service.
     */
    public function show(Service $service): Response
    {
        $this->authorize('view', $service);

        return Inertia::render('Product/Admin/services/Show', [
            'service' => (new ServiceResource($service))->resolve(),
        ]);
    }

    /**
     * Show the form for editing the specified service.
     */
    public function edit(Service $service): Response
    {
        $this->authorize('update', $service);

        return Inertia::render('Product/Admin/services/Edit', [
            'service' => (new ServiceResource($service))->resolve(),
            ...$this->formProps(),
        ]);
    }

    /**
     * Update the specified service.
     */
    public function update(UpdateServiceRequest $request, Service $service): RedirectResponse
    {
        $this->authorize('update', $service);

        $this->serviceService->update(
            $service,
            ServiceDTO::fromArray($request->safe()->except(['image', 'seo_og_image'])),
            $request->file('image'),
            $request->file('seo_og_image'),
        );

        return redirect()->route('admin.services.show', $service)
            ->with('success', 'Service updated successfully');
    }

    /**
     * Soft delete the specified service.
     */
    public function destroy(Service $service): RedirectResponse
    {
        $this->authorize('delete', $service);

        $this->serviceService->delete($service);

        return redirect()->route('admin.services.index')
            ->with('success', 'Service deleted successfully');
    }

    /**
     * Toggle the featured flag of a service.
     */
    public function toggleFeatured(Service $service): RedirectResponse
    {
        $this->authorize('toggleFeatured', $service);

        $this->serviceService->toggleFeatured($service);

        return back()->with('success', 'Service featured status updated');
    }

    /**
     * Publish a submitted or inactive service.
     */
    public function publish(Service $service): RedirectResponse
    {
        $this->authorize('publish', $service);

        if (! in_array($service->status, [ServiceStatus::Submitted, ServiceStatus::Inactive], true)) {
            return back()->with('error', 'Only submitted or inactive services can be published.');
        }

        $this->serviceService->publish($service);

        return back()->with('success', 'Service published successfully');
    }

    /**
     * Status options for the list filters and the create/edit form.
     *
     * @return array{statuses: list<array{value: string, label: string}>}
     */
    private function formProps(): array
    {
        return [
            'statuses' => ServiceStatus::options(),
        ];
    }
}
