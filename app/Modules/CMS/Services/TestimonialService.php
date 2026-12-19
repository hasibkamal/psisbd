<?php

namespace App\Modules\CMS\Services;

use App\Modules\CMS\DTOs\TestimonialDTO;
use App\Modules\CMS\Enums\TestimonialStatus;
use App\Modules\CMS\Models\Testimonial;
use App\Modules\CMS\Repositories\TestimonialRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class TestimonialService
{
    public function __construct(
        private TestimonialRepository $repository,
    ) {}

    public function create(TestimonialDTO $dto, ?UploadedFile $photo = null): Testimonial
    {
        $data = $dto->toArray();

        if ($photo) {
            $data['photo'] = uploadFile($photo, 'testimonials', $dto->name);
        }

        return $this->repository->create($data);
    }

    /**
     * Update a testimonial, replacing the photo only when a new one is given.
     */
    public function update(Testimonial $testimonial, TestimonialDTO $dto, ?UploadedFile $photo = null): Testimonial
    {
        $data = $dto->toArray();

        if ($photo) {
            $data['photo'] = replaceFile($photo, $testimonial->getRawOriginal('photo'), 'testimonials', $dto->name);
        }

        $this->repository->update($testimonial, $data);

        return $testimonial->refresh();
    }

    public function delete(Testimonial $testimonial): bool
    {
        return $this->repository->delete($testimonial);
    }

    /**
     * Permanently delete a testimonial and its stored photo.
     */
    public function forceDelete(Testimonial $testimonial): bool
    {
        $photo = $testimonial->getRawOriginal('photo');
        $deleted = $this->repository->forceDelete($testimonial);

        if ($deleted && $photo) {
            Storage::disk('public')->delete($photo);
        }

        return $deleted;
    }

    public function restore(Testimonial $testimonial): bool
    {
        return $this->repository->restore($testimonial);
    }

    public function toggleActive(Testimonial $testimonial): bool
    {
        return $this->repository->update($testimonial, [
            'status' => $testimonial->status === TestimonialStatus::Active
                ? TestimonialStatus::Inactive
                : TestimonialStatus::Active,
        ]);
    }
}
