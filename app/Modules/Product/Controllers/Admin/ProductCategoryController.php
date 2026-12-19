<?php

namespace App\Modules\Product\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Modules\Product\DTOs\ProductCategoryDTO;
use App\Modules\Product\Enums\ProductCategoryStatus;
use App\Modules\Product\Http\Requests\Admin\StoreProductCategoryRequest;
use App\Modules\Product\Http\Requests\Admin\UpdateProductCategoryRequest;
use App\Modules\Product\Http\Resources\Admin\ProductCategoryResource;
use App\Modules\Product\Models\ProductCategory;
use App\Modules\Product\Repositories\ProductCategoryRepository;
use App\Modules\Product\Services\ProductCategoryService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductCategoryController extends Controller
{
    public function __construct(
        private ProductCategoryService $service,
        private ProductCategoryRepository $repository,
    ) {}

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', ProductCategory::class);

        $categories = $this->repository->paginate(
            perPage: (int) $request->integer('per_page', 20),
            sortBy: $request->string('sort_by', 'sort_order')->value(),
            sortDirection: $request->string('sort_direction', 'asc')->value(),
            search: $request->string('search')->value(),
            active: $request->has('active')
                ? $request->boolean('active')
                : null,
            featured: $request->filled('featured')
                ? $request->boolean('featured')
                : null,
        );

        $categories->through(
            fn (ProductCategory $category) => (new ProductCategoryResource($category))->resolve()
        );

        return Inertia::render('Product/Admin/categories/Index', [
            'categories' => $categories,
            'filters' => [
                ...$request->only([
                    'search',
                    'active',
                    'featured',
                    'per_page',
                ]),
                'sort_by' => $request->string('sort_by', 'sort_order')->value(),
                'sort_direction' => $request->string('sort_direction', 'asc')->value(),
            ],
            'statuses' => $this->statusOptions(),
        ]);
    }

    public function show(ProductCategory $productCategory): Response
    {
        $this->authorize('view', $productCategory);

        $productCategory->loadCount('products');

        return Inertia::render('Product/Admin/categories/Show', [
            'category' => (new ProductCategoryResource($productCategory))->resolve(),
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', ProductCategory::class);

        return Inertia::render('Product/Admin/categories/Create', [
            'statuses' => $this->statusOptions(),
        ]);
    }

    public function store(StoreProductCategoryRequest $request): RedirectResponse
    {
        $this->authorize('create', ProductCategory::class);

        $dto = ProductCategoryDTO::fromArray($request->validated());
        $this->service->create($dto, $request->file('image'), $request->file('seo_og_image'));

        return redirect()->route('admin.product-categories.index')
            ->with('success', 'Category created successfully');
    }

    public function edit(ProductCategory $productCategory): Response
    {
        $this->authorize('update', $productCategory);

        return Inertia::render('Product/Admin/categories/Edit', [
            'category' => (new ProductCategoryResource($productCategory))->resolve(),
            'statuses' => $this->statusOptions(),
        ]);
    }

    public function update(UpdateProductCategoryRequest $request, ProductCategory $productCategory): RedirectResponse
    {
        $this->authorize('update', $productCategory);

        $dto = ProductCategoryDTO::fromArray($request->validated());
        $this->service->update($productCategory, $dto, $request->file('image'), $request->file('seo_og_image'));

        return redirect()->route('admin.product-categories.index')
            ->with('success', 'Category updated successfully');
    }

    public function destroy(ProductCategory $productCategory): RedirectResponse
    {
        $this->authorize('delete', $productCategory);

        $this->service->delete($productCategory);

        return redirect()->route('admin.product-categories.index')
            ->with('success', 'Category deleted successfully');
    }

    /**
     * @return array<int, array{value: string, label: string}>
     */
    private function statusOptions(): array
    {
        return ProductCategoryStatus::options();
    }
}
