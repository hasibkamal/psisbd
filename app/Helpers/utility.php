<?php

use App\Modules\CMS\Models\Configuration;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;
use App\Modules\Product\Models\Service;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Mpdf\HTMLParserMode;
use Mpdf\Mpdf;
use Mpdf\Output\Destination;

if (! function_exists('uploadFile')) {
    /**
     * Store the file as "{slug}.{extension}", derived from $name. If that
     * filename already exists in the target directory, a numeric suffix is
     * appended until it doesn't.
     */
    function uploadFile(UploadedFile $file, string $type, string $name): string
    {
        $directory = config("misc.uploads.directories.{$type}")
            ?? throw new InvalidArgumentException("Invalid upload type [{$type}]");

        $slug = preg_replace('/[^a-zA-Z0-9-]/', '', Str::slug($name)) ?: Str::random(20);
        $extension = $file->getClientOriginalExtension();

        $filename = "{$slug}.{$extension}";
        $count = 1;

        while (Storage::disk('public')->exists("{$directory}/{$filename}")) {
            $filename = "{$slug}-{$count}.{$extension}";
            $count++;
        }

        return $file->storeAs($directory, $filename, 'public');
    }
}

if (! function_exists('replaceFile')) {
    function replaceFile(
        ?UploadedFile $newFile,
        ?string $oldPath,
        string $type,
        string $name
    ): ?string {
        if (! $newFile) {
            return $oldPath;
        }

        if ($oldPath) {
            Storage::disk('public')->delete($oldPath);
        }

        return uploadFile($newFile, $type, $name);
    }
}

if (! function_exists('generateSlug')) {
    function generateSlug($value, $modelInstance, $column = 'slug'): string
    {
        $slug = Str::slug($value);

        $slug = preg_replace('/[^a-z0-9\-]/', '', $slug);
        $slug = preg_replace('/-+/', '-', $slug);
        $slug = trim($slug, '-');

        $original = $slug;
        $count = 1;

        while (true) {
            $query = $modelInstance->newQuery()->withTrashed();

            if ($modelInstance->exists) {
                $query->where($modelInstance->getKeyName(), '!=', $modelInstance->getKey());
            }

            if (! $query->where($column, $slug)->exists()) {
                break;
            }

            $slug = "{$original}-{$count}";
            $count++;
        }

        return $slug;
    }
}

if (! function_exists('bootModel')) {
    function bootModel(string $model): void
    {
        $model::creating(function ($model) {
            if (auth()->check()) {
                $model->created_by = auth()->id();
                $model->updated_by = auth()->id();
            }
        });

        $model::updating(function ($model) {
            if (auth()->check()) {
                $model->updated_by = auth()->id();
            }
        });

        $model::deleting(function ($model) {
            if (auth()->check() && method_exists($model, 'trashed')) {
                $model->forceFill([
                    'deleted_by' => auth()->id(),
                    'is_archive' => true,
                ])->saveQuietly();
            }
        });
    }
}

if (! function_exists('categoryMenu')) {
    /**
     * @return list<array{id: int, name: string, slug: string, image: ?string, is_featured: bool}>
     */
    function categoryMenu(): array
    {
        return cache()->remember('category_menu', 3600, function () {
            return ProductCategory::active()
                ->withoutArchived()
                ->sorted()
                ->get()
                ->map(fn ($category) => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'slug' => $category->slug,
                    'image' => $category->image,
                    'is_featured' => (bool) $category->is_featured,
                ])
                ->values()
                ->all();
        });
    }
}

if (! function_exists('generatePDF')) {
    /**
     * Render HTML into a PDF document using mPDF. Page format, orientation and
     * margins are configurable so one helper covers portrait documents and wide
     * landscape layouts such as multi-column comparisons.
     *
     * @param  array{
     *     html: string,
     *     stylesheet?: string,
     *     title?: string,
     *     subject?: string,
     *     author?: string,
     *     bookmark?: string,
     *     watermark?: ?string,
     *     watermark_size?: 'D'|'P'|'F'|array{0: float, 1: float},
     *     format?: string|array{0: float, 1: float},
     *     orientation?: 'P'|'L',
     *     margins?: array{
     *         margin_left?: int,
     *         margin_right?: int,
     *         margin_top?: int,
     *         margin_bottom?: int,
     *         margin_header?: int,
     *         margin_footer?: int,
     *     },
     *     output?: string,
     * }  $config
     * @return ?string The generated PDF, or null when $config['output'] writes directly (e.g. 'F', 'I', 'D').
     */
    function generatePDF(array $config): ?string
    {
        $config += [
            'stylesheet' => File::get(public_path('pdf.css')),
            'title' => 'Website',
            'subject' => 'Website',
            'author' => config('app.name'),
            'bookmark' => null,
            'watermark' => public_path('/images/pdf-watermark.png'),
            'watermark_size' => [100, 98],
            'format' => 'A4',
            'orientation' => 'P',
            'margins' => [],
            'output' => Destination::INLINE,
        ];

        $tempDirectory = sys_get_temp_dir()
            .'/website-mpdf/'
            .Str::uuid();

        File::makeDirectory($tempDirectory, 0700, true);

        try {
            $mpdf = new Mpdf([
                'tempDir' => $tempDirectory,

                'margin_left' => 5,
                'margin_right' => 5,
                'margin_top' => 10,
                'margin_bottom' => 5,
                'margin_header' => 10,
                'margin_footer' => 10,

                ...$config['margins'],

                'format' => $config['format'],
                'orientation' => $config['orientation'],
            ]);

            $mpdf->SetTitle($config['title']);
            $mpdf->SetSubject($config['subject']);
            $mpdf->SetAuthor($config['author']);

            if ($config['watermark']) {
                $mpdf->SetWatermarkImage($config['watermark'], size: $config['watermark_size']);
                $mpdf->showWatermarkImage = true;
            }

            $mpdf->SetDisplayMode('fullwidth');
            $mpdf->setFooter('{PAGENO} / {nb}');

            if ($config['bookmark']) {
                $mpdf->Bookmark($config['bookmark']);
            }

            if ($config['stylesheet']) {
                $mpdf->WriteHTML(
                    $config['stylesheet'],
                    HTMLParserMode::HEADER_CSS
                );
            }

            $mpdf->WriteHTML($config['html']);

            return $mpdf->Output(
                ($config['subject'] ?: 'document').'.pdf',
                $config['output']
            );
        } finally {
            File::deleteDirectory($tempDirectory);
        }
    }
}

if (! function_exists('configuration')) {
    function configuration(): array
    {
        return cache()->remember('configuration', 3600, function () {
            return [
                'configuration' => Configuration::class::query()->first()?->toArray() ?? [],

                'categories' => ProductCategory::active()
                    ->withoutArchived()
                    ->featured()
                    ->sorted()
                    ->limit(8)
                    ->get()
                    ->map(fn ($category) => [
                        'id' => $category->id,
                        'name' => $category->name,
                        'slug' => $category->slug,
                    ])
                    ->values()
                    ->all(),

                'products' => Product::query()
                    ->where('status', ProductStatus::Published)
                    ->withoutArchived()
                    ->featured()
                    ->orderBy('sort_order')
                    ->orderByDesc('id')
                    ->limit(4)
                    ->get()
                    ->map(fn ($product) => [
                        'id' => $product->id,
                        'name' => $product->name,
                        'slug' => $product->slug,
                        'image' => $product->image ? Storage::url($product->image) : null,
                    ])
                    ->values()
                    ->all(),

                // Footer services list; ServiceObserver clears this cache when a service changes.
                'services' => Service::query()
                    ->status(ServiceStatus::Published)
                    ->withoutArchived()
                    ->orderByDesc('is_featured')
                    ->orderBy('sort_order')
                    ->orderBy('id')
                    ->limit(6)
                    ->get()
                    ->map(fn ($service) => [
                        'id' => $service->id,
                        'name' => $service->name,
                        'slug' => $service->slug,
                    ])
                    ->values()
                    ->all(),
            ];
        });
    }
}
