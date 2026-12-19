<?php

namespace App\Modules\Product\Services;

use App\Modules\Product\DTOs\ProductDTO;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Repositories\ProductRepository;
use Illuminate\Http\UploadedFile;

class ProductService
{
    public function __construct(
        private ProductRepository $repository,
    ) {}

    /**
     * Create a product, storing its image and OG image when given.
     */
    public function create(ProductDTO $dto, ?UploadedFile $image = null, ?UploadedFile $ogImage = null): Product
    {
        $data = $dto->toArray();

        if ($image) {
            $data['image'] = uploadFile($image, 'products', $dto->name);
        }

        if ($ogImage) {
            $data['seo_og_image'] = uploadFile($ogImage, 'products', "{$dto->name} og image");
        }

        return $this->repository->create($data);
    }

    /**
     * Update a product, replacing its image or OG image only when a new file is given.
     */
    public function update(Product $product, ProductDTO $dto, ?UploadedFile $image = null, ?UploadedFile $ogImage = null): Product
    {
        $data = $dto->toArray();
        unset($data['seo_og_image']);

        if ($image) {
            $data['image'] = replaceFile($image, $product->image, 'products', $dto->name);
        }

        if ($ogImage) {
            $data['seo_og_image'] = replaceFile($ogImage, $product->seo_og_image, 'products', "{$dto->name} og image");
        }

        $this->repository->update($product, $data);

        return $product->refresh();
    }

    /**
     * Delete a product.
     */
    public function delete(Product $product): bool
    {
        return $this->repository->delete($product);
    }

    /**
     * Permanently delete a product.
     */
    public function forceDelete(Product $product): bool
    {
        return $this->repository->forceDelete($product);
    }

    /**
     * Restore a soft-deleted product.
     */
    public function restore(Product $product): bool
    {
        return $this->repository->restore($product);
    }

    /**
     * Publish a product.
     */
    public function publish(Product $product): bool
    {
        return $product->update([
            'status' => ProductStatus::Published,
        ]);
    }

    /**
     * Archive a product.
     */
    public function archive(Product $product): bool
    {
        return $product->update([
            'status' => ProductStatus::Inactive,
        ]);
    }

    /**
     * Toggle product featured status.
     */
    public function toggleFeatured(Product $product): bool
    {
        return $this->repository->toggleFeatured($product);
    }
}
