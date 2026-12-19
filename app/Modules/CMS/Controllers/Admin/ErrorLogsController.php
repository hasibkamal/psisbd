<?php

// app/Modules/CMS/Controllers/Admin/ErrorLogsController.php

namespace App\Modules\CMS\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Modules\CMS\Http\Resources\Admin\ErrorLogResource;
use App\Modules\CMS\Models\ErrorLog;
use App\Modules\CMS\Repositories\ErrorLogRepository;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ErrorLogsController extends Controller
{
    /**
     * Sortable columns for the listing. Whitelisted to avoid arbitrary
     * column names reaching orderBy() from user input.
     */
    private const array SORTABLE_COLUMNS = ['message', 'created_at'];

    public function __construct(
        private ErrorLogRepository $repository,
    ) {}

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', ErrorLog::class);

        $perPage = (int) $request->query('per_page', 15);
        $search = $request->query('search');
        $sortBy = $request->query('sort_by', 'created_at');
        $sortDirection = $request->query('sort_direction', 'desc');

        if (! in_array($sortBy, self::SORTABLE_COLUMNS, true)) {
            $sortBy = 'created_at';
        }

        if (! in_array($sortDirection, ['asc', 'desc'], true)) {
            $sortDirection = 'desc';
        }

        $errorLogs = $this->repository->paginate(
            perPage: $perPage,
            sortBy: $sortBy,
            sortDirection: $sortDirection,
            search: $search,
        );

        $errorLogs->through(fn (ErrorLog $errorLog) => (new ErrorLogResource($errorLog))->resolve());

        return Inertia::render('CMS/Admin/error-logs/Index', [
            'errorLogs' => $errorLogs,
            'filters' => [
                'search' => $search,
                'sort_by' => $sortBy,
                'sort_direction' => $sortDirection,
            ],
        ]);
    }
}
