import { can } from '@/Core/Shared/utils/permission';

export type NavigationType = 'root' | 'group' | 'collapse' | 'item' | 'divider';

/** Mirrors the backend `App\Modules\User\Enums\UserType` string values. */
export type UserType = 'core' | 'company' | 'vendor' | 'customer';

export interface NavigationTree {
    id: string;
    type: NavigationType;
    path?: string;
    title?: string;
    icon?: string;
    childs?: NavigationTree[];
    /**
     * Permission name(s) required to see this item. Undefined means the
     * item is visible to any authenticated user. When multiple are given,
     * holding any one of them is enough. A 'root' item with childs is
     * shown when at least one child remains after filtering, regardless
     * of its own `permission`.
     */
    permission?: string | string[];
    /**
     * User type(s) allowed to see this item. Undefined means the item is
     * visible to any user type. A 'root' item with childs is shown when at
     * least one child remains after filtering, regardless of its own
     * `userTypes`.
     */
    userTypes?: UserType[];
}

export const navigation: NavigationTree[] = [
    {
        id: 'dashboard',
        type: 'root',
        path: '/admin/dashboard',
        title: 'Dashboard',
        icon: 'dashboard',
        childs: [
            {
                id: 'dashboard.core',
                type: 'item',
                path: '/admin/dashboard/core',
                title: 'Dashboard',
                userTypes: ['core'],
                permission: 'dashboard.core.view',
            },
        ],
    },
    {
        id: 'products',
        type: 'root',
        path: '/admin/products',
        title: 'Product Management',
        icon: 'products',
        childs: [
            {
                id: 'products.list',
                type: 'item',
                path: '/admin/products',
                title: 'Products',
                permission: 'product.view',
            },
            {
                id: 'products.categories',
                type: 'item',
                path: '/admin/product-categories',
                title: 'Categories',
                permission: 'product.category.view',
            },
        ],
    },
    {
        id: 'consultation-management',
        type: 'root',
        path: '/admin/consultations',
        title: 'Consultation Management',
        icon: 'consultations',
        childs: [
            {
                id: 'consultations.list',
                type: 'item',
                path: '/admin/consultations',
                title: 'Consultations',
                permission: 'product.consultation.view',
            },
        ],
    },
    {
        id: 'service-management',
        type: 'root',
        path: '/admin/services',
        title: 'Service Management',
        icon: 'services',
        childs: [
            {
                id: 'services.list',
                type: 'item',
                path: '/admin/services',
                title: 'Services',
                permission: 'product.service.view',
            },
        ],
    },
    {
        id: 'users',
        type: 'root',
        path: '/admin/users',
        title: 'Users Management',
        icon: 'users',
        userTypes: ['core'],
        childs: [
            {
                id: 'users.index',
                type: 'item',
                path: '/admin/users',
                title: 'Users',
                permission: 'user.view',
            },
            {
                id: 'authorization.roles',
                type: 'item',
                path: '/admin/roles',
                title: 'Roles',
                permission: 'role.view',
            },
            {
                id: 'authorization.permissions',
                type: 'item',
                path: '/admin/permissions',
                title: 'Permissions',
                permission: 'permission.view',
            },
            {
                id: 'authorization.user-roles',
                type: 'item',
                path: '/admin/user-roles',
                title: 'User Roles',
                permission: 'user-roles.access',
            },
        ],
    },
    {
        id: 'cms',
        type: 'root',
        path: '/admin/cms/sliders',
        title: 'CMS',
        icon: 'cms',
        childs: [
            {
                id: 'cms.sliders',
                type: 'item',
                path: '/admin/cms/sliders',
                title: 'Sliders',
                permission: 'cms.slider.view',
            },
            {
                id: 'cms.testimonials',
                type: 'item',
                path: '/admin/cms/testimonials',
                title: 'Testimonials',
                permission: 'cms.testimonial.view',
            },
            {
                id: 'cms.contacts',
                type: 'item',
                path: '/admin/cms/contacts',
                title: 'Contact Messages',
                permission: 'cms.contact.view',
            },
            {
                id: 'cms.configurations',
                type: 'item',
                path: '/admin/cms/configuration',
                title: 'Configurations',
                permission: 'cms.configuration.view',
            },
            {
                id: 'cms.error-logs',
                type: 'item',
                path: '/admin/cms/error-logs',
                title: 'Error Logs',
                permission: 'cms.error-log.view',
            },
            // Hidden from the sidebar for now; the /admin/notifications page still exists.
            // {
            //     id: 'cms.notifications',
            //     type: 'item',
            //     path: '/admin/notifications',
            //     title: 'Notifications',
            //     permission: 'notification.view',
            // },
        ],
    },
];

export const settingsNav: NavigationTree = {
    id: 'settings',
    type: 'root',
    path: '/admin/profile',
    title: 'Settings',
    icon: 'settings',
    permission: 'user.security',
    childs: [
        {
            id: 'settings.profile',
            type: 'item',
            path: '/admin/profile',
            title: 'Profile',
            permission: 'user.profile.edit',
        },
        {
            id: 'settings.security',
            type: 'item',
            path: '/admin/security',
            title: 'Security',
            permission: 'user.security',
        },
    ],
};

export { can } from '@/Core/Shared/utils/permission';

/** Whether `userType` satisfies an item's `userTypes` requirement (undefined always passes). */
export function hasUserType(
    userType: UserType | undefined,
    allowed?: UserType[],
): boolean {
    if (!allowed) {
        return true;
    }

    return userType !== undefined && allowed.includes(userType);
}

/**
 * Walks a navigation tree, keeping only items `predicate` allows. A 'root'
 * item with childs is kept only if at least one child survives filtering,
 * regardless of whether the root itself matches the predicate.
 */
function filterNavigationTree(
    nav: NavigationTree[],
    predicate: (item: NavigationTree) => boolean,
): NavigationTree[] {
    return nav.reduce<NavigationTree[]>((visible, item) => {
        if (!predicate(item)) {
            return visible;
        }

        if (item.childs) {
            const childs = filterNavigationTree(item.childs, predicate);

            if (item.type === 'root' && childs.length === 0) {
                return visible;
            }

            visible.push({ ...item, childs });

            return visible;
        }

        visible.push(item);

        return visible;
    }, []);
}

/** Filters a navigation tree down to the items the given permissions allow. */
export function filterNavigationByPermissions(
    nav: NavigationTree[],
    permissions: string[],
): NavigationTree[] {
    return filterNavigationTree(nav, (item) =>
        can(permissions, item.permission),
    );
}

/** Filters a navigation tree down to the items the given user type allows. */
export function filterNavigationByUserType(
    nav: NavigationTree[],
    userType: UserType | undefined,
): NavigationTree[] {
    return filterNavigationTree(nav, (item) =>
        hasUserType(userType, item.userTypes),
    );
}

/**
 * The dashboard route for a given user type. Only core users have a
 * dashboard, registered in `app/Modules/Dashboard/Routes/admin.php`.
 */
export function dashboardPathForUserType(
    userType: UserType | undefined,
): string | undefined {
    return userType === 'core' ? '/admin/dashboard/core' : undefined;
}

/**
 * Points the sidebar's 'dashboard' root item at the signed-in user's
 * dashboard ('core' -> '/admin/dashboard/core'), so
 * clicking the parent menu navigates straight there. Apply after
 * `filterNavigationByUserType` so the item's `path` matches the single
 * child that survives filtering.
 */
export function resolveDashboardPath(
    nav: NavigationTree[],
    userType: UserType | undefined,
): NavigationTree[] {
    const path = dashboardPathForUserType(userType);

    if (!path) {
        return nav;
    }

    return nav.map((item) =>
        item.id === 'dashboard' ? { ...item, path } : item,
    );
}
