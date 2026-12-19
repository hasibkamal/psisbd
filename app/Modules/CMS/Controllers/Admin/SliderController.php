<?php

// app/Modules/CMS/Controllers/Admin/SliderController.php

namespace App\Modules\CMS\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Modules\CMS\DTOs\SliderDTO;
use App\Modules\CMS\Http\Requests\Admin\StoreSliderRequest;
use App\Modules\CMS\Http\Requests\Admin\UpdateSliderRequest;
use App\Modules\CMS\Http\Resources\Admin\SliderResource;
use App\Modules\CMS\Models\Slider;
use App\Modules\CMS\Repositories\SliderRepository;
use App\Modules\CMS\Services\SliderService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SliderController extends Controller
{
    public function __construct(
        private SliderService $service,
        private SliderRepository $repository,
    ) {}

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Slider::class);

        $perPage = (int) $request->query('per_page', 15);
        $search = $request->query('search');
        $status = $request->query('status');
        $sortBy = $request->query('sort_by', 'sort_order');
        $sortDirection = $request->query('sort_direction', 'asc');
        $sliders = $this->repository->paginate(
            perPage: $perPage,
            sortBy: $sortBy,
            sortDirection: $sortDirection,
            search: $search,
            status: $status,
        );

        $sliders->through(fn (Slider $slider) => (new SliderResource($slider))->resolve());

        return Inertia::render('CMS/Admin/sliders/Index', [
            'sliders' => $sliders,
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
        $this->authorize('create', Slider::class);

        return Inertia::render('CMS/Admin/sliders/Create');
    }

    public function store(StoreSliderRequest $request): RedirectResponse
    {
        $this->authorize('create', Slider::class);

        $this->service->create(
            SliderDTO::fromArray($request->validated()),
            $request->file('image'),
        );

        return redirect()->route('admin.cms.sliders.index');
    }

    public function show(Slider $slider): Response
    {
        $this->authorize('view', $slider);

        return Inertia::render('CMS/Admin/sliders/Show', [
            'slider' => (new SliderResource($slider))->resolve(),
        ]);
    }

    public function edit(Slider $slider): Response
    {
        $this->authorize('update', $slider);

        return Inertia::render('CMS/Admin/sliders/Edit', [
            'slider' => (new SliderResource($slider))->resolve(),
        ]);
    }

    public function update(UpdateSliderRequest $request, Slider $slider): RedirectResponse
    {
        $this->authorize('update', $slider);

        $this->service->update(
            $slider,
            SliderDTO::fromArray($request->validated()),
            $request->file('image'),
        );

        return redirect()->route('admin.cms.sliders.index');
    }

    public function destroy(Slider $slider): RedirectResponse
    {
        $this->authorize('delete', $slider);

        $this->service->delete($slider);

        return redirect()->route('admin.cms.sliders.index');
    }

    public function toggleActive(Slider $slider): RedirectResponse
    {
        $this->authorize('toggleActive', $slider);

        $this->service->toggleActive($slider);

        return back();
    }
}
