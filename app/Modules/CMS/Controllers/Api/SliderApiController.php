<?php

// app/Modules/CMS/Controllers/Api/SliderApiController.php

namespace App\Modules\CMS\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Modules\CMS\Http\Resources\Admin\SliderResource;
use App\Modules\CMS\Models\Slider;
use App\Modules\CMS\Repositories\SliderRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SliderApiController extends Controller
{
    public function __construct(
        private SliderRepository $repository,
    ) {}

    public function index(Request $request): JsonResponse
    {
        $sliders = $this->repository->paginate(
            perPage: (int) $request->query('per_page', 15),
            search: $request->query('search'),
            status: $request->query('status'),
        );

        return response()->json(SliderResource::collection($sliders));
    }

    public function show(Slider $slider): JsonResponse
    {
        return response()->json(new SliderResource($slider));
    }
}
