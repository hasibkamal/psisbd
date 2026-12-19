<?php

namespace App\Modules\Product\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Modules\Product\DTOs\ConsultationDTO;
use App\Modules\Product\Enums\ConsultationStatus;
use App\Modules\Product\Http\Requests\Admin\StoreConsultationRequest;
use App\Modules\Product\Http\Requests\Admin\UpdateConsultationRequest;
use App\Modules\Product\Http\Resources\Admin\ConsultationResource;
use App\Modules\Product\Models\Consultation;
use App\Modules\Product\Repositories\ConsultationRepository;
use App\Modules\Product\Services\ConsultationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ConsultationController extends Controller
{
    public function __construct(
        private ConsultationService $service,
        private ConsultationRepository $repository,
    ) {}

    /**
     * Display a listing of consultations.
     */
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Consultation::class);

        $search = $request->query('search');
        $status = $request->query('status');
        $featured = $request->query('featured');
        $isFeatured = $request->filled('featured') ? $request->boolean('featured') : null;
        $sortBy = $request->query('sort_by', 'id');
        $sortDirection = $request->query('sort_direction', 'desc');

        $consultations = $this->repository->paginate(
            perPage: (int) $request->query('per_page', 15),
            sortBy: $sortBy,
            sortDirection: $sortDirection,
            search: $search,
            status: $status,
            isFeatured: $isFeatured,
        );

        $consultations->through(fn (Consultation $consultation) => (new ConsultationResource($consultation))->resolve());

        return Inertia::render('Product/Admin/consultations/Index', [
            'consultations' => $consultations,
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
     * Show the form for creating a consultation.
     */
    public function create(): Response
    {
        $this->authorize('create', Consultation::class);

        return Inertia::render('Product/Admin/consultations/Create', $this->formProps());
    }

    /**
     * Store a newly created consultation.
     */
    public function store(StoreConsultationRequest $request): RedirectResponse
    {
        $this->authorize('create', Consultation::class);

        $consultation = $this->service->create(
            ConsultationDTO::fromArray($request->safe()->except(['image', 'seo_og_image'])),
            $request->file('image'),
            $request->file('seo_og_image'),
        );

        return redirect()->route('admin.consultations.show', $consultation)
            ->with('success', 'Consultation created successfully');
    }

    /**
     * Display the specified consultation.
     */
    public function show(Consultation $consultation): Response
    {
        $this->authorize('view', $consultation);

        return Inertia::render('Product/Admin/consultations/Show', [
            'consultation' => (new ConsultationResource($consultation))->resolve(),
        ]);
    }

    /**
     * Show the form for editing the specified consultation.
     */
    public function edit(Consultation $consultation): Response
    {
        $this->authorize('update', $consultation);

        return Inertia::render('Product/Admin/consultations/Edit', [
            'consultation' => (new ConsultationResource($consultation))->resolve(),
            ...$this->formProps(),
        ]);
    }

    /**
     * Update the specified consultation.
     */
    public function update(UpdateConsultationRequest $request, Consultation $consultation): RedirectResponse
    {
        $this->authorize('update', $consultation);

        $this->service->update(
            $consultation,
            ConsultationDTO::fromArray($request->safe()->except(['image', 'seo_og_image'])),
            $request->file('image'),
            $request->file('seo_og_image'),
        );

        return redirect()->route('admin.consultations.show', $consultation)
            ->with('success', 'Consultation updated successfully');
    }

    /**
     * Soft delete the specified consultation.
     */
    public function destroy(Consultation $consultation): RedirectResponse
    {
        $this->authorize('delete', $consultation);

        $this->service->delete($consultation);

        return redirect()->route('admin.consultations.index')
            ->with('success', 'Consultation deleted successfully');
    }

    /**
     * Toggle the featured flag of a consultation.
     */
    public function toggleFeatured(Consultation $consultation): RedirectResponse
    {
        $this->authorize('toggleFeatured', $consultation);

        $this->service->toggleFeatured($consultation);

        return back()->with('success', 'Consultation featured status updated');
    }

    /**
     * Publish a submitted or inactive consultation.
     */
    public function publish(Consultation $consultation): RedirectResponse
    {
        $this->authorize('publish', $consultation);

        if (! in_array($consultation->status, [ConsultationStatus::Submitted, ConsultationStatus::Inactive], true)) {
            return back()->with('error', 'Only submitted or inactive consultations can be published.');
        }

        $this->service->publish($consultation);

        return back()->with('success', 'Consultation published successfully');
    }

    /**
     * Status options for the list filters and the create/edit form.
     *
     * @return array{statuses: list<array{value: string, label: string}>}
     */
    private function formProps(): array
    {
        return [
            'statuses' => ConsultationStatus::options(),
        ];
    }
}
