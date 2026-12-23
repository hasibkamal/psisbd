<?php

use App\Models\User;
use App\Modules\Auth\Enums\PermissionEnum;
use App\Modules\CMS\Enums\CmsPermission;
use App\Modules\CMS\Enums\ContactStatus;
use App\Modules\CMS\Enums\ContactTopic;
use App\Modules\CMS\Models\Contact;
use Illuminate\Support\Facades\Schema;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    $this->withoutVite();

    collect(contactPermissions())->each(fn (string $name) => Permission::firstOrCreate(['name' => $name]));
});

/**
 * @return list<string>
 */
function contactPermissions(): array
{
    return [
        CmsPermission::ContactView->value,
        CmsPermission::ContactEdit->value,
        CmsPermission::ContactDelete->value,
    ];
}

function contactManager(): User
{
    $user = User::factory()->create();
    $role = Role::firstOrCreate(['name' => 'Contact Manager Test Role']);
    $role->givePermissionTo(contactPermissions());
    $user->assignRole($role);

    return $user;
}

/**
 * @return array<string, mixed>
 */
function validContactPayload(array $overrides = []): array
{
    return array_merge([
        'topic' => 'services',
        'name' => 'Rahim Uddin',
        'company' => 'Acme Ltd',
        'email' => 'rahim@example.com',
        'phone' => '+880 1711 000000',
        'message' => 'We need a quote for VFD installation at our Gazipur plant.',
    ], $overrides);
}

test('the contacts table has the expected columns', function () {
    expect(Schema::hasColumns('contacts', [
        'id', 'topic', 'name', 'company', 'email', 'phone', 'message', 'ip_address', 'user_agent', 'read_at',
        'status', 'is_archive', 'created_by', 'updated_by', 'deleted_by', 'created_at', 'updated_at', 'deleted_at',
    ]))->toBeTrue();
});

test('contact permissions are registered with the application permission list', function () {
    expect(PermissionEnum::all())->toContain(...contactPermissions());
});

test('guests can view the contact page', function () {
    $this->get(route('cms.contact.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('CMS/Frontend/page/contact-us', false));
});

test('a visitor can send the contact form', function () {
    $this->from(route('cms.contact.index'))
        ->post(route('cms.contact.store'), validContactPayload())
        ->assertRedirect(route('cms.contact.index'))
        ->assertSessionHasNoErrors();

    $contact = Contact::firstOrFail();

    expect($contact->topic)->toBe(ContactTopic::Services)
        ->and($contact->name)->toBe('Rahim Uddin')
        ->and($contact->email)->toBe('rahim@example.com')
        ->and($contact->status)->toBe(ContactStatus::New)
        ->and($contact->read_at)->toBeNull()
        ->and($contact->ip_address)->not->toBeNull();
});

test('company and phone are optional', function () {
    $this->post(route('cms.contact.store'), validContactPayload(['company' => null, 'phone' => null]))
        ->assertSessionHasNoErrors();

    expect(Contact::count())->toBe(1);
});

test('the contact form is validated', function (array $overrides, string $field) {
    $this->post(route('cms.contact.store'), validContactPayload($overrides))
        ->assertSessionHasErrors($field);

    expect(Contact::count())->toBe(0);
})->with([
    'missing topic' => [['topic' => ''], 'topic'],
    'unknown topic' => [['topic' => 'pricing'], 'topic'],
    'short name' => [['name' => 'A'], 'name'],
    'invalid email' => [['email' => 'not-an-email'], 'email'],
    'invalid phone' => [['phone' => 'call me'], 'phone'],
    'short message' => [['message' => 'Too short'], 'message'],
    'long message' => [['message' => str_repeat('a', 2001)], 'message'],
]);

test('guests are redirected away from the contacts index', function () {
    $this->get(route('admin.cms.contacts.index'))->assertRedirect();
});

test('users without permission cannot view contacts', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('admin.cms.contacts.index'))
        ->assertForbidden();
});

test('managers can list contacts, excluding archived ones', function () {
    Contact::factory()->count(2)->create();
    Contact::factory()->create(['is_archive' => true]);

    $this->actingAs(contactManager())
        ->get(route('admin.cms.contacts.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('CMS/Admin/contacts/Index', false)
            ->has('contacts.data', 2)
            ->where('filters.sort_by', 'created_at'));
});

test('the index can be searched and filtered by status', function () {
    Contact::factory()->create(['name' => 'Karim', 'email' => 'karim@acme.test']);
    Contact::factory()->read()->create(['name' => 'Other', 'company' => 'Acme Corp']);
    Contact::factory()->create(['name' => 'Third', 'company' => null, 'email' => 'third@zeta.test', 'message' => 'Nothing to match here at all.']);

    $this->actingAs(contactManager())
        ->get(route('admin.cms.contacts.index', ['search' => 'Acme']))
        ->assertInertia(fn ($page) => $page->has('contacts.data', 2));

    $this->actingAs(contactManager())
        ->get(route('admin.cms.contacts.index', ['status' => 'read']))
        ->assertInertia(fn ($page) => $page->has('contacts.data', 1)->where('contacts.data.0.name', 'Other'));
});

test('the index ignores unknown sort columns', function () {
    Contact::factory()->count(2)->create();

    $this->actingAs(contactManager())
        ->get(route('admin.cms.contacts.index', ['sort_by' => 'password', 'sort_direction' => 'sideways']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->has('contacts.data', 2));
});

test('opening a contact marks it read', function () {
    $contact = Contact::factory()->create();

    $this->actingAs(contactManager())
        ->get(route('admin.cms.contacts.show', $contact))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('CMS/Admin/contacts/Show', false)
            ->where('contact.status', 'read')
            ->where('contact.topic_label', $contact->topic->label()));

    expect($contact->refresh()->status)->toBe(ContactStatus::Read)
        ->and($contact->read_at)->not->toBeNull();
});

test('a contact can be toggled between read and unread', function () {
    $contact = Contact::factory()->read()->create();

    $this->actingAs(contactManager())
        ->post(route('admin.cms.contacts.toggle-read', $contact))
        ->assertRedirect();

    expect($contact->refresh()->status)->toBe(ContactStatus::New)
        ->and($contact->read_at)->toBeNull();
});

test('a contact can be deleted', function () {
    $contact = Contact::factory()->create();
    $user = contactManager();

    $this->actingAs($user)
        ->delete(route('admin.cms.contacts.destroy', $contact))
        ->assertRedirect(route('admin.cms.contacts.index'));

    $this->assertSoftDeleted($contact);
    expect(Contact::withTrashed()->find($contact->id)->deleted_by)->toBe($user->id);
});

test('users without delete permission cannot delete contacts', function () {
    $contact = Contact::factory()->create();
    $user = User::factory()->create();
    $user->givePermissionTo(CmsPermission::ContactView->value);

    $this->actingAs($user)
        ->delete(route('admin.cms.contacts.destroy', $contact))
        ->assertForbidden();
});
