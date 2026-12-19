import {
    Popover,
    PopoverButton,
    PopoverPanel,
    Transition,
} from '@headlessui/react';
import {
    ArrowRightStartOnRectangleIcon,
    Cog6ToothIcon,
} from '@heroicons/react/24/outline';
import { Link, router, usePage } from '@inertiajs/react';
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from '@/Core/Shared/components/avatar';
import { useInitials } from '@/Core/Shared/composables/useInitials';
import { useMobileNavigation } from '@/Core/Shared/composables/useMobileNavigation';
import { logout } from '@/routes';
import { edit } from '@/routes/profile';

export function Profile() {
    const { auth } = usePage().props;
    const getInitials = useInitials();
    const cleanup = useMobileNavigation();

    if (!auth.user) {
        return null;
    }

    const handleLogout = () => {
        cleanup();
        router.flushAll();
    };

    return (
        <Popover className="relative">
            <PopoverButton
                className="flex size-11 cursor-pointer items-center justify-center rounded-lg outline-hidden transition-colors duration-200 hover:bg-primary-600/20 focus:bg-primary-600/20"
                title={auth.user.name}
            >
                <span className="relative">
                    <Avatar className="size-8 overflow-hidden rounded-full">
                        <AvatarImage
                            src={auth.user.avatar}
                            alt={auth.user.name}
                        />
                        <AvatarFallback className="rounded-full bg-primary-600/10 text-xs font-medium text-primary-600">
                            {getInitials(auth.user.name)}
                        </AvatarFallback>
                    </Avatar>
                    <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-green-500 ring-2 ring-white" />
                </span>
            </PopoverButton>

            <Transition
                enter="duration-200 ease-out"
                enterFrom="translate-x-2 opacity-0"
                enterTo="translate-x-0 opacity-100"
                leave="duration-200 ease-out"
                leaveFrom="translate-x-0 opacity-100"
                leaveTo="translate-x-2 opacity-0"
            >
                <PopoverPanel
                    anchor={{ to: 'right end', gap: 12 }}
                    className="z-70 flex w-64 flex-col rounded-md border border-gray-150 bg-white shadow-soft transition"
                >
                    {({ close }) => (
                        <>
                            <div className="flex items-center gap-4 rounded-t-md bg-gray-100 px-4 py-5">
                                <Avatar className="size-10 overflow-hidden rounded-full">
                                    <AvatarImage
                                        src={auth.user.avatar}
                                        alt={auth.user.name}
                                    />
                                    <AvatarFallback className="rounded-full bg-primary-600/10 text-sm font-medium text-primary-600">
                                        {getInitials(auth.user.name)}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <Link
                                        className="text-base font-medium text-gray-700 hover:text-primary-600 focus:text-primary-600"
                                        href={edit()}
                                        onClick={() => {
                                            cleanup();
                                            close();
                                        }}
                                    >
                                        {auth.user.name}
                                    </Link>
                                    <p className="mt-0.5 truncate text-xs text-gray-400">
                                        {auth.user.email}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col pt-2 pb-5">
                                <Link
                                    href={edit()}
                                    onClick={() => {
                                        cleanup();
                                        close();
                                    }}
                                    className="group flex items-center gap-3 px-4 py-2 tracking-wide outline-hidden transition-all hover:bg-gray-100 focus:bg-gray-100"
                                >
                                    <div className="flex size-8 items-center justify-center rounded-lg bg-green-500 text-white">
                                        <Cog6ToothIcon className="size-4.5" />
                                    </div>
                                    <div>
                                        <h2 className="font-medium text-gray-800 transition-colors group-hover:text-primary-600 group-focus:text-primary-600">
                                            Settings
                                        </h2>
                                        <div className="truncate text-xs text-gray-400">
                                            Webapp settings
                                        </div>
                                    </div>
                                </Link>

                                <Link
                                    href={logout()}
                                    as="button"
                                    onClick={handleLogout}
                                    data-test="logout-button"
                                    className="group flex w-full cursor-pointer items-center gap-3 px-4 py-2 text-left tracking-wide outline-hidden transition-all hover:bg-gray-100 focus:bg-gray-100"
                                >
                                    <div className="flex size-8 items-center justify-center rounded-lg bg-red-500 text-white">
                                        <ArrowRightStartOnRectangleIcon className="size-4.5" />
                                    </div>
                                    <div>
                                        <h2 className="font-medium text-gray-800 transition-colors group-hover:text-primary-600 group-focus:text-primary-600">
                                            Log out
                                        </h2>
                                        <div className="truncate text-xs text-gray-400">
                                            Sign out of your account
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </>
                    )}
                </PopoverPanel>
            </Transition>
        </Popover>
    );
}
