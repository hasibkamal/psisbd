<?php

namespace App\Modules\Product\Services;

use App\Modules\Product\DTOs\ServiceDTO;
use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Models\Service;
use App\Modules\Product\Repositories\ServiceRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;

class ServiceService
{
    public function __construct(
        private ServiceRepository $repository,
    ) {}

    /**
     * Create a service, storing its image and OG image when given.
     */
    public function create(ServiceDTO $dto, ?UploadedFile $image = null, ?UploadedFile $ogImage = null): Service
    {
        $data = $dto->toArray();

        if ($image) {
            $data['image'] = uploadFile($image, 'services', $dto->name);
        }

        if ($ogImage) {
            $data['seo_og_image'] = uploadFile($ogImage, 'services', "{$dto->name} og image");
        }

        if ($dto->status === ServiceStatus::Published->value) {
            $data += $this->publishStamp();
        }

        return $this->repository->create($data);
    }

    /**
     * Update a service, replacing its image or OG image only when a new file is given.
     */
    public function update(Service $service, ServiceDTO $dto, ?UploadedFile $image = null, ?UploadedFile $ogImage = null): Service
    {
        $data = $dto->toArray();

        if ($image) {
            $data['image'] = replaceFile($image, $service->image, 'services', $dto->name);
        }

        if ($ogImage) {
            $data['seo_og_image'] = replaceFile($ogImage, $service->seo_og_image, 'services', "{$dto->name} og image");
        }

        if ($dto->status === ServiceStatus::Published->value && $service->status !== ServiceStatus::Published) {
            $data += $this->publishStamp();
        }

        $this->repository->update($service, $data);

        return $service->refresh();
    }

    /**
     * Soft delete a service.
     */
    public function delete(Service $service): bool
    {
        return $this->repository->delete($service);
    }

    /**
     * Permanently delete a service.
     */
    public function forceDelete(Service $service): bool
    {
        return $this->repository->forceDelete($service);
    }

    /**
     * Restore a soft-deleted service.
     */
    public function restore(Service $service): bool
    {
        return $this->repository->restore($service);
    }

    /**
     * Publish a service and record who published it and when.
     */
    public function publish(Service $service): bool
    {
        return $this->repository->update($service, [
            'status' => ServiceStatus::Published,
            ...$this->publishStamp(),
        ]);
    }

    /**
     * Flip the featured flag.
     */
    public function toggleFeatured(Service $service): bool
    {
        return $this->repository->toggleFeatured($service);
    }

    /**
     * @return array{published_at: Carbon, published_by: int|null}
     */
    private function publishStamp(): array
    {
        return ['published_at' => now(), 'published_by' => auth()->id()];
    }
}
