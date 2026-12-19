<?php

namespace App\Modules\Product\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Modules\Product\DTOs\ProductDTO;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Http\Requests\Admin\StoreProductRequest;
use App\Modules\Product\Http\Requests\Admin\UpdateProductRequest;
use App\Modules\Product\Http\Resources\Admin\ProductCategoryResource;
use App\Modules\Product\Http\Resources\Admin\ProductResource;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Repositories\ProductCategoryRepository;
use App\Modules\Product\Repositories\ProductRepository;
use App\Modules\Product\Services\ProductService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function __construct(
        private ProductService $service,
        private ProductRepository $repository,
        private ProductCategoryRepository $categoryRepository,
    ) {
        // Middleware is already registered at route level
    }

    /**
     * Display a listing of products.
     */
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Product::class);

        $perPage = $request->query('per_page', 15);
        $search = $request->query('search');
        $status = $request->query('status');
        $category = $request->query('category');
        $featured = $request->query('featured');
        $isFeatured = $request->filled('featured') ? $request->boolean('featured') : null;
        $sortBy = $request->query('sort_by', 'id');
        $sortDirection = $request->query('sort_direction', 'desc');

        $products = $this->repository->paginate(
            perPage: (int) $perPage,
            sortBy: $sortBy,
            sortDirection: $sortDirection,
            search: $search,
            status: $status,
            categoryId: $category ? (int) $category : null,
            isFeatured: $isFeatured,
        );

        $products->through(fn (Product $product) => (new ProductResource($product))->resolve());

        return Inertia::render('Product/Admin/products/Index', [
            'products' => $products,
            'stats' => $this->repository->stats(
                search: $search,
                categoryId: $category ? (int) $category : null,
                isFeatured: $isFeatured,
            ),
            'filters' => [
                'search' => $search,
                'status' => $status,
                'category' => $category,
                'featured' => $featured,
                'sort_by' => $sortBy,
                'sort_direction' => $sortDirection,
            ],
            ...$this->classificationProps(),
        ]);
    }

    /**
     * Show the form for creating a new product.
     */
    public function create(): Response
    {
        $this->authorize('create', Product::class);

        return Inertia::render('Product/Admin/products/Create', [
            ...$this->classificationProps(),
            ...$this->configProps(),
        ]);
    }

    /**
     * Store a newly created product in database.
     */
    public function store(StoreProductRequest $request): RedirectResponse
    {
        $this->authorize('create', Product::class);

        $product = $this->service->create(
            ProductDTO::fromArray($request->safe()->except(['image', 'seo_og_image'])),
            $request->file('image'),
            $request->file('seo_og_image'),
        );

        return redirect()->route('admin.products.show', $product)
            ->with('success', 'Product created successfully');
    }

    /**
     * Display the specified product.
     */
    public function show(Product $product): Response
    {
        $this->authorize('view', $product);

        $product->load('category');

        return Inertia::render('Product/Admin/products/Show', [
            'product' => (new ProductResource($product))->resolve(),
        ]);
    }

    /**
     * Show the form for editing the specified product.
     */
    public function edit(Product $product): Response
    {
        $this->authorize('update', $product);

        return Inertia::render('Product/Admin/products/Edit', [
            'product' => (new ProductResource($product))->resolve(),
            ...$this->classificationProps(),
            ...$this->configProps(),
        ]);
    }

    /**
     * Update the specified product in database.
     */
    public function update(UpdateProductRequest $request, Product $product): RedirectResponse
    {
        $this->authorize('update', $product);

        $this->service->update(
            $product,
            ProductDTO::fromArray($request->safe()->except(['image', 'seo_og_image'])),
            $request->file('image'),
            $request->file('seo_og_image'),
        );

        return redirect()->route('admin.products.show', $product)
            ->with('success', 'Product updated successfully');
    }

    /**
     * Delete the specified product (soft delete).
     */
    public function destroy(Product $product): RedirectResponse
    {
        $this->authorize('delete', $product);

        $this->service->delete($product);

        return redirect()->route('admin.products.index')
            ->with('success', 'Product deleted successfully');
    }

    /**
     * Toggle the featured status of a product.
     */
    public function toggleFeatured(Product $product): RedirectResponse
    {
        $this->authorize('toggleFeatured', $product);

        $this->service->toggleFeatured($product);

        return back()->with('success', 'Product featured status updated');
    }

    /**
     * Publish a submitted or inactive product, making it visible to customers.
     */
    public function publish(Product $product): RedirectResponse
    {
        $this->authorize('publish', $product);

        if (! in_array($product->status, [ProductStatus::Submitted, ProductStatus::Inactive], true)) {
            return back()->with('error', 'Only submitted or inactive products can be published.');
        }

        $product->update(['status' => ProductStatus::Published]);

        return back()->with('success', 'Product published successfully');
    }

    /**
     * Category options for the create/edit form's classification dropdown.
     *
     * @return array<string, mixed>
     */
    private function classificationProps(): array
    {
        return [
            'categories' => ProductCategoryResource::collection($this->categoryRepository->all())->resolve(),
        ];
    }

    /**
     * Enum-driven select options for the product form dropdowns.
     *
     * @return array<string, list<array{value: string, label: string}>>
     */
    private function configProps(): array
    {
        return [
            'statuses' => ProductStatus::options(),
        ];
    }
}
