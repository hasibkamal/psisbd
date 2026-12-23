<?php

namespace App\Modules\CMS\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Modules\CMS\Enums\ContactStatus;
use App\Modules\CMS\Enums\ContactTopic;
use App\Modules\CMS\Http\Resources\Admin\ContactResource;
use App\Modules\CMS\Models\Contact;
use App\Modules\CMS\Repositories\ContactRepository;
use App\Modules\CMS\Services\ContactService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function __construct(
        private ContactService $service,
        private ContactRepository $repository,
    ) {}

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Contact::class);

        $search = $request->query('search');
        $status = $request->query('status');
        $topic = $request->query('topic');
        $sortBy = $request->query('sort_by', 'created_at');
        $sortDirection = $request->query('sort_direction', 'desc');

        $contacts = $this->repository->paginate(
            perPage: (int) $request->query('per_page', 15),
            sortBy: $sortBy,
            sortDirection: $sortDirection,
            search: $search,
            status: ContactStatus::tryFrom((string) $status)?->value,
            topic: ContactTopic::tryFrom((string) $topic)?->value,
        );

        $contacts->through(fn (Contact $contact) => (new ContactResource($contact))->resolve());

        return Inertia::render('CMS/Admin/contacts/Index', [
            'contacts' => $contacts,
            'filters' => [
                'search' => $search,
                'status' => $status,
                'topic' => $topic,
                'sort_by' => $sortBy,
                'sort_direction' => $sortDirection,
            ],
        ]);
    }

    /**
     * Show a message, marking it read the first time it is opened.
     */
    public function show(Contact $contact): Response
    {
        $this->authorize('view', $contact);

        $this->service->markAsRead($contact);

        return Inertia::render('CMS/Admin/contacts/Show', [
            'contact' => (new ContactResource($contact->refresh()))->resolve(),
        ]);
    }

    public function destroy(Contact $contact): RedirectResponse
    {
        $this->authorize('delete', $contact);

        $this->service->delete($contact);

        return redirect()->route('admin.cms.contacts.index')
            ->with('success', 'Contact message deleted successfully');
    }

    public function toggleRead(Contact $contact): RedirectResponse
    {
        $this->authorize('update', $contact);

        $this->service->toggleRead($contact);

        return back()->with('success', 'Contact message status updated');
    }
}
