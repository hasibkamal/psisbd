<?php

namespace App\Modules\User\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Modules\User\DTOs\UserProfileDTO;
use App\Modules\User\Http\Requests\Admin\StoreUserProfileRequest;
use App\Modules\User\Http\Requests\Admin\UpdateUserProfileRequest;
use App\Modules\User\Http\Resources\Admin\UserResource;
use App\Modules\User\Models\UserProfile;
use App\Modules\User\Repositories\UserProfileRepository;
use App\Modules\User\Services\UserProfileService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserProfileController extends Controller
{
    public function __construct(
        private UserProfileService $service,
        private UserProfileRepository $repository,
    ) {}

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', UserProfile::class);

        $users = $this->repository->paginate([
            'search' => $request->query('search'),
            'sort_by' => $request->query('sort_by', 'id'),
            'sort_direction' => $request->query('sort_direction', 'desc'),
            'per_page' => (int) $request->query('per_page', 20),
        ]);

        // Map each item through the resource while preserving the paginator
        // shape (current_page, last_page, links[], data, ...) so the frontend
        // UserProfilePaginated type and the pagination controls work.

        $users->through(fn (User $user) => (new UserResource($user))->resolve());

        return Inertia::render('User/Admin/users/Index', [
            'users' => $users,
            'filters' => $request->only(['search', 'sort_by', 'sort_direction', 'per_page']),
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', UserProfile::class);

        return Inertia::render('User/Admin/users/Create', [
            'locations' => $this->locationData(),
        ]);
    }

    public function store(StoreUserProfileRequest $request): RedirectResponse
    {
        $this->authorize('create', UserProfile::class);

        $dto = UserProfileDTO::fromArray($request->validated());
        $this->service->create($dto, $request->file('photo'));

        return redirect()->route('users.index')
            ->with('success', 'User profile created successfully');
    }

    public function show(UserProfile $userProfile): Response
    {
        $this->authorize('view', $userProfile);

        return Inertia::render('User/Admin/users/Show', [
            // ->resolve() returns a flat array (no "data" envelope) so the
            // page can read user.id, user.created_at, user.customer_id, etc.
            'user' => (new UserResource($userProfile->load('user.roles')))->resolve(),
        ]);
    }

    public function edit(UserProfile $userProfile): Response
    {
        $this->authorize('update', $userProfile);

        return Inertia::render('User/Admin/users/Edit', [
            'user' => (new UserResource($userProfile->load('user.roles')))->resolve(),
            'locations' => $this->locationData(),
        ]);
    }

    public function update(UpdateUserProfileRequest $request, UserProfile $userProfile): RedirectResponse
    {
        $this->authorize('update', $userProfile);

        $dto = UserProfileDTO::fromArray($request->validated());
        $this->service->update($userProfile, $dto, $request->file('photo'));

        return redirect()->route('users.index')
            ->with('success', 'User profile updated successfully');
    }

    public function destroy(User $user): RedirectResponse
    {
        $this->authorize('delete', $user);

        $this->service->deleteUser($user);

        return redirect()->route('users.index')
            ->with('success', 'User profile deleted successfully');
    }

    public function activate(User $user): RedirectResponse
    {
        $this->authorize('activate', $user);

        $this->service->activate($user);

        return back()->with('success', 'User activated successfully');
    }

    public function deactivate(Request $request, User $user): RedirectResponse
    {
        $this->authorize('deactivate', $user);

        $validated = $request->validate(['remarks' => ['required', 'string']]);

        $this->service->deactivate($user, $validated['remarks']);

        return back()->with('success', 'User deactivated successfully');
    }

    public function suspend(Request $request, User $user): RedirectResponse
    {
        $this->authorize('suspend', $user);

        $validated = $request->validate(['remarks' => ['required', 'string']]);

        $this->service->suspend($user, $validated['remarks']);

        return back()->with('success', 'User suspended successfully');
    }

    /**
     * @return array{countries: list<array{value: string, label: string}>, bangladeshDivisions: list<array{value: string, label: string}>, bangladeshDistricts: array<string, list<array{value: string, label: string}>>}
     */
    private function locationData(): array
    {
        $countries = collect(config('locations.Countries'))
            ->map(fn (string $label, string $value) => ['value' => $value, 'label' => $label])
            ->values()
            ->all();

        $bangladeshData = config('locations.Bangladesh', []);

        $bangladeshDivisions = collect($bangladeshData)
            ->map(fn (array $data, string $name) => ['value' => $name, 'label' => $name])
            ->values()
            ->all();

        $bangladeshDistricts = collect($bangladeshData)
            ->map(fn (array $data) => collect($data['Districts'])
                ->map(fn (string $label, string $value) => ['value' => $value, 'label' => $label])
                ->values()
                ->all()
            )
            ->all();

        return compact('countries', 'bangladeshDivisions', 'bangladeshDistricts');
    }
}
