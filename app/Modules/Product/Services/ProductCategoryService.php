<?php

namespace App\Modules\Product\Services;

use App\Modules\Product\DTOs\ProductCategoryDTO;
use App\Modules\Product\Models\ProductCategory;
use App\Modules\Product\Repositories\ProductCategoryRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class ProductCategoryService
{
    public function __construct(
        private ProductCategoryRepository $repository,
    ) {}

    public function create(ProductCategoryDTO $dto, ?UploadedFile $imageFile = null, ?UploadedFile $ogImageFile = null): ProductCategory
    {
        $data = $dto->toArray();

        if ($imageFile) {
            $data['image'] = uploadFile($imageFile, 'product_categories', $dto->name);
        }

        if ($ogImageFile) {
            $data['seo_og_image'] = uploadFile($ogImageFile, 'product_categories', "{$dto->name} og image");
        }

        return $this->repository->create($data);
    }

    public function update(ProductCategory $category, ProductCategoryDTO $dto, ?UploadedFile $imageFile = null, ?UploadedFile $ogImageFile = null): ProductCategory
    {
        $data = $dto->toArray();

        if ($imageFile) {
            $data['image'] = replaceFile($imageFile, $category->image, 'product_categories', $dto->name);
        } else {
            unset($data['image']);
        }

        if ($ogImageFile) {
            $data['seo_og_image'] = replaceFile($ogImageFile, $category->seo_og_image, 'product_categories', "{$dto->name} og image");
        } else {
            unset($data['seo_og_image']);
        }

        $this->repository->update($category, $data);

        return $category->refresh();
    }

    public function delete(ProductCategory $category): bool
    {
        if ($category->image) {
            Storage::disk('public')->delete($category->image);
        }

        return $this->repository->delete($category);
    }
}
