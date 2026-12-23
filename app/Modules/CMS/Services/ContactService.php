<?php

namespace App\Modules\CMS\Services;

use App\Modules\CMS\DTOs\ContactDTO;
use App\Modules\CMS\Enums\ContactStatus;
use App\Modules\CMS\Models\Contact;
use App\Modules\CMS\Repositories\ContactRepository;

class ContactService
{
    public function __construct(
        private ContactRepository $repository,
    ) {}

    /**
     * Save a message sent from the Contact page as unread.
     */
    public function create(ContactDTO $dto): Contact
    {
        return $this->repository->create([
            ...$dto->toArray(),
            'status' => ContactStatus::New,
        ]);
    }

    /**
     * Mark the message read the first time an admin opens it.
     */
    public function markAsRead(Contact $contact): void
    {
        if ($contact->isRead()) {
            return;
        }

        $this->repository->update($contact, [
            'status' => ContactStatus::Read,
            'read_at' => now(),
        ]);
    }

    /**
     * Switch a message between read and unread.
     */
    public function toggleRead(Contact $contact): bool
    {
        return $contact->isRead()
            ? $this->repository->update($contact, ['status' => ContactStatus::New, 'read_at' => null])
            : $this->repository->update($contact, ['status' => ContactStatus::Read, 'read_at' => now()]);
    }

    public function delete(Contact $contact): bool
    {
        return $this->repository->delete($contact);
    }
}
