<?php

namespace App\Modules\CMS\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Modules\CMS\DTOs\ContactDTO;
use App\Modules\CMS\Http\Requests\Frontend\StoreContactRequest;
use App\Modules\CMS\Services\ContactService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function __construct(
        private ContactService $service,
    ) {}

    /**
     * Show the Contact page with its contact form.
     */
    public function index(): Response
    {
        return Inertia::render('CMS/Frontend/page/contact-us');
    }

    /**
     * Save a message sent from the Contact page.
     */
    public function store(StoreContactRequest $request): RedirectResponse
    {
        $this->service->create(ContactDTO::fromArray([
            ...$request->validated(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]));

        return back()->with('success', 'Thank you, your message has been sent.');
    }
}
