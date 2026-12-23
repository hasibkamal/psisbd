<?php

namespace App\Modules\CMS\Http\Requests\Frontend;

use App\Modules\CMS\Enums\ContactTopic;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * Mirrors the client-side rules in useContactForm.ts.
 */
class StoreContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'topic' => ['required', Rule::enum(ContactTopic::class)],
            'name' => ['required', 'string', 'min:2', 'max:255'],
            'company' => ['nullable', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'regex:/^\+?[\d\s()-]{7,20}$/'],
            'message' => ['required', 'string', 'min:20', 'max:2000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'topic.required' => 'Choose what your message is about.',
            'topic.enum' => 'Choose what your message is about.',
            'name.required' => 'Enter your full name.',
            'name.min' => 'Enter your full name.',
            'email.required' => 'Enter a valid email address.',
            'email.email' => 'Enter a valid email address.',
            'phone.regex' => 'Enter a valid phone number.',
            'message.required' => 'Tell us a little more, at least 20 characters.',
            'message.min' => 'Tell us a little more, at least 20 characters.',
            'message.max' => 'Keep your message under 2000 characters.',
        ];
    }
}
