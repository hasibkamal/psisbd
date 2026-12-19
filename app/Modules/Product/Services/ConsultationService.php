<?php

namespace App\Modules\Product\Services;

use App\Modules\Product\DTOs\ConsultationDTO;
use App\Modules\Product\Enums\ConsultationStatus;
use App\Modules\Product\Models\Consultation;
use App\Modules\Product\Repositories\ConsultationRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;

class ConsultationService
{
    public function __construct(
        private ConsultationRepository $repository,
    ) {}

    /**
     * Create a consultation, storing its image and OG image when given.
     */
    public function create(ConsultationDTO $dto, ?UploadedFile $image = null, ?UploadedFile $ogImage = null): Consultation
    {
        $data = $dto->toArray();

        if ($image) {
            $data['image'] = uploadFile($image, 'consultations', $dto->name);
        }

        if ($ogImage) {
            $data['seo_og_image'] = uploadFile($ogImage, 'consultations', "{$dto->name} og image");
        }

        if ($dto->status === ConsultationStatus::Published->value) {
            $data += $this->publishStamp();
        }

        return $this->repository->create($data);
    }

    /**
     * Update a consultation, replacing its image or OG image only when a new file is given.
     */
    public function update(Consultation $consultation, ConsultationDTO $dto, ?UploadedFile $image = null, ?UploadedFile $ogImage = null): Consultation
    {
        $data = $dto->toArray();

        if ($image) {
            $data['image'] = replaceFile($image, $consultation->image, 'consultations', $dto->name);
        }

        if ($ogImage) {
            $data['seo_og_image'] = replaceFile($ogImage, $consultation->seo_og_image, 'consultations', "{$dto->name} og image");
        }

        if ($dto->status === ConsultationStatus::Published->value && $consultation->status !== ConsultationStatus::Published) {
            $data += $this->publishStamp();
        }

        $this->repository->update($consultation, $data);

        return $consultation->refresh();
    }

    /**
     * Soft delete a consultation.
     */
    public function delete(Consultation $consultation): bool
    {
        return $this->repository->delete($consultation);
    }

    /**
     * Permanently delete a consultation.
     */
    public function forceDelete(Consultation $consultation): bool
    {
        return $this->repository->forceDelete($consultation);
    }

    /**
     * Restore a soft-deleted consultation.
     */
    public function restore(Consultation $consultation): bool
    {
        return $this->repository->restore($consultation);
    }

    /**
     * Publish a consultation and record who published it and when.
     */
    public function publish(Consultation $consultation): bool
    {
        return $this->repository->update($consultation, [
            'status' => ConsultationStatus::Published,
            ...$this->publishStamp(),
        ]);
    }

    /**
     * Flip the featured flag.
     */
    public function toggleFeatured(Consultation $consultation): bool
    {
        return $this->repository->toggleFeatured($consultation);
    }

    /**
     * @return array{published_at: Carbon, published_by: int|null}
     */
    private function publishStamp(): array
    {
        return ['published_at' => now(), 'published_by' => auth()->id()];
    }
}
