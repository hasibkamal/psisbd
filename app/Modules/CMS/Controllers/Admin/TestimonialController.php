<?php

namespace App\Modules\CMS\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Modules\CMS\DTOs\TestimonialDTO;
use App\Modules\CMS\Http\Requests\Admin\StoreTestimonialRequest;
use App\Modules\CMS\Http\Requests\Admin\UpdateTestimonialRequest;
use App\Modules\CMS\Http\Resources\Admin\TestimonialResource;
use App\Modules\CMS\Models\Testimonial;
use App\Modules\CMS\Repositories\TestimonialRepository;
use App\Modules\CMS\Services\TestimonialService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TestimonialController extends Controller
{
    public function __construct(
        private TestimonialService $service,
        private TestimonialRepository $repository,
    ) {}

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Testimonial::class);

        $search = $request->query('search');
        $status = $request->query('status');
        $sortBy = $request->query('sort_by', 'sort_order');
        $sortDirection = $request->query('sort_direction', 'asc');

        $testimonials = $this->repository->paginate(
            perPage: (int) $request->query('per_page', 15),
            sortBy: $sortBy,
            sortDirection: $sortDirection,
            search: $search,
            status: $status,
        );

        $testimonials->through(fn (Testimonial $testimonial) => (new TestimonialResource($testimonial))->resolve());

        return Inertia::render('CMS/Admin/testimonials/Index', [
            'testimonials' => $testimonials,
            'filters' => [
                'search' => $search,
                'status' => $status,
                'sort_by' => $sortBy,
                'sort_direction' => $sortDirection,
            ],
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', Testimonial::class);

        return Inertia::render('CMS/Admin/testimonials/Create');
    }

    public function store(StoreTestimonialRequest $request): RedirectResponse
    {
        $this->authorize('create', Testimonial::class);

        $this->service->create(
            TestimonialDTO::fromArray($request->safe()->except('photo')),
            $request->file('photo'),
        );

        return redirect()->route('admin.cms.testimonials.index')
            ->with('success', 'Testimonial created successfully');
    }

    public function show(Testimonial $testimonial): Response
    {
        $this->authorize('view', $testimonial);

        return Inertia::render('CMS/Admin/testimonials/Show', [
            'testimonial' => (new TestimonialResource($testimonial))->resolve(),
        ]);
    }

    public function edit(Testimonial $testimonial): Response
    {
        $this->authorize('update', $testimonial);

        return Inertia::render('CMS/Admin/testimonials/Edit', [
            'testimonial' => (new TestimonialResource($testimonial))->resolve(),
        ]);
    }

    public function update(UpdateTestimonialRequest $request, Testimonial $testimonial): RedirectResponse
    {
        $this->authorize('update', $testimonial);

        $this->service->update(
            $testimonial,
            TestimonialDTO::fromArray($request->safe()->except('photo')),
            $request->file('photo'),
        );

        return redirect()->route('admin.cms.testimonials.index')
            ->with('success', 'Testimonial updated successfully');
    }

    public function destroy(Testimonial $testimonial): RedirectResponse
    {
        $this->authorize('delete', $testimonial);

        $this->service->delete($testimonial);

        return redirect()->route('admin.cms.testimonials.index')
            ->with('success', 'Testimonial deleted successfully');
    }

    public function toggleActive(Testimonial $testimonial): RedirectResponse
    {
        $this->authorize('toggleActive', $testimonial);

        $this->service->toggleActive($testimonial);

        return back()->with('success', 'Testimonial status updated');
    }
}
