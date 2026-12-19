import { useForm } from '@inertiajs/react';
import type React from 'react';

import { sendTest } from '@/actions/App/Modules/Notification/Controllers/Admin/NotificationController';
import { Button, Card, Input, Select } from '@/Core/Admin/components';

import type {
    NotificationChannel,
    TestNotificationFormData,
} from '../../types/notifications/notifications';

interface TestNotificationFormProps {
    channels: NotificationChannel[];
}

export function TestNotificationForm({ channels }: TestNotificationFormProps) {
    const { data, setData, submit, processing, errors, reset } =
        useForm<TestNotificationFormData>({
            type: channels[0]?.value ?? 'email',
            recipient: '',
            subject: 'Test notification',
            message: '',
        });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        submit(sendTest(), {
            preserveScroll: true,
            onSuccess: () => reset('recipient', 'message'),
        });
    };

    return (
        <Card className="p-4">
            <h2 className="font-medium text-gray-800">
                Send Test Notification
            </h2>
            <p className="text-xs text-gray-500">
                Verify a channel's configuration by sending a one-off message.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <Select
                    label="Channel"
                    data={channels.map((channel) => ({
                        value: channel.value,
                        label: channel.configured
                            ? channel.label
                            : `${channel.label} (not configured)`,
                    }))}
                    value={data.type}
                    onChange={(e) =>
                        setData(
                            'type',
                            e.target.value as TestNotificationFormData['type'],
                        )
                    }
                    error={errors.type}
                />

                <Input
                    label="Recipient"
                    placeholder={
                        data.type === 'email'
                            ? 'name@example.com'
                            : '+8801XXXXXXXXX'
                    }
                    value={data.recipient}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setData('recipient', e.target.value)
                    }
                    error={errors.recipient}
                />

                <Input
                    label="Subject"
                    value={data.subject}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setData('subject', e.target.value)
                    }
                    error={errors.subject}
                />

                <Input
                    component="textarea"
                    rows={4}
                    label="Message"
                    value={data.message}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                        setData('message', e.target.value)
                    }
                    error={errors.message}
                />

                <div className="flex justify-end">
                    <Button type="submit" color="primary" disabled={processing}>
                        {processing ? 'Sending...' : 'Send Test'}
                    </Button>
                </div>
            </form>
        </Card>
    );
}
