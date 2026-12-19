<?php

namespace App\Modules\CMS\Services;

use App\Modules\CMS\DTOs\SliderDTO;
use App\Modules\CMS\Enums\SliderStatus;
use App\Modules\CMS\Models\Slider;
use App\Modules\CMS\Repositories\SliderRepository;
use Illuminate\Http\UploadedFile;

class SliderService
{
    public function __construct(
        private SliderRepository $repository,
    ) {}

    public function create(SliderDTO $dto, ?UploadedFile $imageFile = null): Slider
    {
        $data = $dto->toArray();

        if ($imageFile) {
            $data['image'] = uploadFile($imageFile, 'sliders', $dto->title);
        }

        return $this->repository->create($data);
    }

    public function update(Slider $slider, SliderDTO $dto, ?UploadedFile $imageFile = null): Slider
    {
        $data = $dto->toArray();

        if ($imageFile) {
            $data['image'] = replaceFile($imageFile, $slider->getRawOriginal('image'), 'sliders', $dto->title);
        } else {
            unset($data['image']);
        }

        $this->repository->update($slider, $data);

        return $slider->refresh();
    }

    public function delete(Slider $slider): bool
    {
        return $this->repository->delete($slider);
    }

    public function forceDelete(Slider $slider): bool
    {
        return $this->repository->forceDelete($slider);
    }

    public function restore(Slider $slider): bool
    {
        return $this->repository->restore($slider);
    }

    public function toggleActive(Slider $slider): bool
    {
        $status = $slider->status === SliderStatus::Active
            ? SliderStatus::Inactive
            : SliderStatus::Active;

        return $this->repository->update($slider, [
            'status' => $status,
            'is_active' => $status === SliderStatus::Active,
        ]);
    }
}
