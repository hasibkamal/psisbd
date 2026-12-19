import { usePage } from '@inertiajs/react';
import {
    CreditCard,
    FileText,
    Package,
    ShieldCheck,
    Store,
} from 'lucide-react';

import {
    HelpEmailLink,
    HelpLink,
    HelpTerm,
} from '@/Modules/CMS/frontend/components/page/help/HelpAnswerText';
import type {
    HelpCenter,
    HelpConfigurationProps,
    HelpTopic,
} from '@/Modules/CMS/frontend/types/page/help/help';
import { changePassword, login, profile, register } from '@/routes';
import { create as inquiriesCreate } from '@/routes/inquiries';
import { index as orderRequestsIndex } from '@/routes/order-requests';
import { index as ordersIndex } from '@/routes/orders';
import { request as passwordRequest } from '@/routes/password';
import { create as rfqsCreate, index as rfqsIndex } from '@/routes/rfqs';

/**
 * Help Center topics and support contacts. Answers describe the storefront's
 * real flows (order requests, RFQs, inquiries, credit accounts, vendor
 * onboarding) and pull the site name and support email from the shared
 * `configuration` prop.
 */
export function useHelpCenter(): HelpCenter {
    const { configuration } = usePage<HelpConfigurationProps>().props;
    const site = configuration?.configuration;
    const siteName = site?.name ?? 'Website';
    const supportEmail = site?.email ?? null;

    const topics: HelpTopic[] = [
        {
            id: 'orders-delivery',
            title: 'Orders & Delivery',
            description:
                'Placing order requests, following order status, and getting goods delivered.',
            Icon: Package,
            questions: [
                {
                    question: 'How do I place an order?',
                    answer: (
                        <>
                            Add products to your cart, tick the items you want
                            and choose <HelpTerm>Order</HelpTerm> — or select{' '}
                            <HelpTerm>Start order request</HelpTerm> on any
                            product page. Confirm the quantity and unit for each
                            item, enter your delivery location, accept the Terms
                            and Conditions and submit. You'll be asked to{' '}
                            <HelpLink href={login()}>sign in</HelpLink> before
                            the request is sent.
                        </>
                    ),
                },
                {
                    question: 'How long does delivery take?',
                    answer: (
                        <>
                            Delivery time depends on the products, the
                            quantities ordered, the supplier and your delivery
                            location, so there is no single timeframe. Once an
                            order is confirmed, its{' '}
                            <HelpTerm>Expected Delivery</HelpTerm> date is shown
                            in the order details.
                        </>
                    ),
                },
                {
                    question: 'How do I track my order?',
                    answer: (
                        <>
                            Sign in and open{' '}
                            <HelpLink href={ordersIndex()}>Orders</HelpLink>{' '}
                            from your account menu, then select an order to see
                            its status, payment status, order date and expected
                            delivery date. Requests that are still being
                            reviewed are listed under{' '}
                            <HelpLink href={orderRequestsIndex()}>
                                Order Requests
                            </HelpLink>
                            , where they show as <HelpTerm>Submitted</HelpTerm>{' '}
                            until our team confirms them.
                        </>
                    ),
                },
                {
                    question: 'What does "Procurement" mean on my order?',
                    answer: (
                        <>
                            Your order has been confirmed and we are sourcing
                            the goods from our suppliers. It changes to{' '}
                            <HelpTerm>Partially Shipped</HelpTerm> when part of
                            the order is on its way,{' '}
                            <HelpTerm>Shipped</HelpTerm> once everything has
                            been dispatched, and <HelpTerm>Completed</HelpTerm>{' '}
                            when the order has been fulfilled.
                        </>
                    ),
                },
                {
                    question:
                        'Can I change my delivery location after submitting a request?',
                    answer: (
                        <>
                            The delivery location can't be edited from your
                            account once a request is submitted.{' '}
                            <HelpEmailLink email={supportEmail}>
                                Email us
                            </HelpEmailLink>{' '}
                            with the request's tracking number as soon as
                            possible and our team will let you know whether it
                            can still be updated.
                        </>
                    ),
                },
            ],
        },
        {
            id: 'rfqs-inquiries',
            title: 'RFQs & Inquiries',
            description:
                'Requesting quotations for what you need and sending purchase inquiries.',
            Icon: FileText,
            questions: [
                {
                    question:
                        'What is the difference between an RFQ and an inquiry?',
                    answer: (
                        <>
                            Send an{' '}
                            <HelpLink href={inquiriesCreate()}>
                                inquiry
                            </HelpLink>{' '}
                            about products already listed on {siteName} — choose
                            the items, add quantities and a message, and our
                            team replies with an offer. Post an{' '}
                            <HelpLink href={rfqsCreate()}>RFQ</HelpLink>{' '}
                            (Request for Quotation) when you are sourcing:
                            describe each product you need, even if it isn't
                            listed, and we prepare a quotation for you.
                        </>
                    ),
                },
                {
                    question: 'How do I submit an RFQ?',
                    answer: (
                        <>
                            Sign in and select <HelpTerm>RFQ</HelpTerm> in the
                            header. Add each product with its category,
                            description, unit and required quantity. You can
                            attach a PDF, JPG or PNG of up to 10 MB per product
                            for drawings or specifications. The more specific
                            your details, the faster you'll get a response.
                        </>
                    ),
                },
                {
                    question: 'Where can I find my quotation?',
                    answer: (
                        <>
                            Open <HelpLink href={rfqsIndex()}>RFQs</HelpLink>{' '}
                            from your account menu. When an RFQ's status changes
                            to <HelpTerm>Quoted</HelpTerm>, open it and choose{' '}
                            <HelpTerm>Download Quotation</HelpTerm>. The status
                            changes to <HelpTerm>Order Confirmed</HelpTerm> once
                            the order goes ahead.
                        </>
                    ),
                },
                {
                    question: 'Can I attach files to an inquiry?',
                    answer: (
                        <>
                            Yes. Each inquiry accepts one attachment — a JPG,
                            PNG, PDF, DOC or DOCX file of up to 5 MB — so you
                            can share specifications, drawings or a purchase
                            list with your message.
                        </>
                    ),
                },
            ],
        },
        {
            id: 'payments-refunds',
            title: 'Payments & Refunds',
            description:
                'Accepted payment methods, company credit accounts, and how refunds work.',
            Icon: CreditCard,
            questions: [
                {
                    question: 'Which payment methods are accepted?',
                    answer: (
                        <>
                            Payments can be made by bank transfer, cheque, card,
                            online payment, mobile banking or cash. Approved
                            companies can also buy on credit, and some orders
                            may require an advance payment. Our team confirms
                            the payment arrangement for each order.
                        </>
                    ),
                },
                {
                    question: 'How do I know if my order has been paid?',
                    answer: (
                        <>
                            Every order carries a payment status —{' '}
                            <HelpTerm>Unpaid</HelpTerm>,{' '}
                            <HelpTerm>Partially Paid</HelpTerm>,{' '}
                            <HelpTerm>Paid</HelpTerm>,{' '}
                            <HelpTerm>Partially Refunded</HelpTerm> or{' '}
                            <HelpTerm>Refunded</HelpTerm>. Open{' '}
                            <HelpLink href={ordersIndex()}>Orders</HelpLink> and
                            select an order to see it next to the order status.
                        </>
                    ),
                },
                {
                    question: 'Can my company buy on credit?',
                    answer: (
                        <>
                            Yes. Registered companies can hold a credit account
                            with an approved credit limit and credit period.
                            Purchases on credit are recorded against the
                            account's available limit and settled within the
                            agreed period.{' '}
                            <HelpEmailLink email={supportEmail}>
                                Email us
                            </HelpEmailLink>{' '}
                            to ask about opening one.
                        </>
                    ),
                },
                {
                    question: 'How do refunds work?',
                    answer: (
                        <>
                            If goods arrive damaged, short or not as described,{' '}
                            <HelpEmailLink email={supportEmail}>
                                email us
                            </HelpEmailLink>{' '}
                            with the order's tracking number. Once an eligible
                            issue is confirmed, the refund is recorded against
                            the order and its payment status changes to{' '}
                            <HelpTerm>Refunded</HelpTerm> or{' '}
                            <HelpTerm>Partially Refunded</HelpTerm>.
                        </>
                    ),
                },
            ],
        },
        {
            id: 'account-security',
            title: 'Account & Security',
            description:
                'Creating an account, getting approved, and keeping your sign-in details safe.',
            Icon: ShieldCheck,
            questions: [
                {
                    question: 'How do I create an account?',
                    answer: (
                        <>
                            Select{' '}
                            <HelpLink href={register()}>Sign Up</HelpLink> and
                            enter your name, email, phone number and a password,
                            then choose an account type:{' '}
                            <HelpTerm>Customer</HelpTerm> to buy for yourself,{' '}
                            <HelpTerm>Company</HelpTerm> to buy on behalf of a
                            registered company, or <HelpTerm>Vendor</HelpTerm>{' '}
                            to supply products.
                        </>
                    ),
                },
                {
                    question: 'Why is my account pending approval?',
                    answer: (
                        <>
                            Every new account is reviewed by our team before it
                            is activated. While it is pending there is nothing
                            more you need to do — you can sign in as soon as it
                            is approved. If your account has been marked
                            inactive,{' '}
                            <HelpEmailLink email={supportEmail}>
                                email us
                            </HelpEmailLink>{' '}
                            from the address you registered with.
                        </>
                    ),
                },
                {
                    question: 'I forgot my password. What now?',
                    answer: (
                        <>
                            On the Sign In page choose{' '}
                            <HelpLink href={passwordRequest()}>
                                Forgot Password?
                            </HelpLink>
                            , enter your account email and follow the link we
                            send to set a new password. If the email doesn't
                            arrive within a few minutes, check your spam folder.
                        </>
                    ),
                },
                {
                    question: 'How do I update my profile or password?',
                    answer: (
                        <>
                            Once signed in, open{' '}
                            <HelpLink href={profile()}>Profile</HelpLink> from
                            your account menu to update your details. To set a
                            new password, choose{' '}
                            <HelpLink href={changePassword()}>
                                Change Password
                            </HelpLink>{' '}
                            from the same menu — you'll need your current
                            password.
                        </>
                    ),
                },
            ],
        },
        {
            id: 'selling',
            title: `Selling on ${siteName}`,
            description:
                'Joining as a vendor, listing products, and handling quotations and purchase orders.',
            Icon: Store,
            questions: [
                {
                    question: 'How do I become a vendor?',
                    answer: (
                        <>
                            Select{' '}
                            <HelpLink href={register()}>Sign Up</HelpLink>,
                            choose the <HelpTerm>Vendor</HelpTerm> account type
                            and pick your business from the vendor list. If your
                            business isn't listed yet,{' '}
                            <HelpEmailLink email={supportEmail}>
                                email us
                            </HelpEmailLink>{' '}
                            and we'll help set up your vendor profile. Your
                            account is activated after our team reviews it.
                        </>
                    ),
                },
                {
                    question: 'How do I list my products?',
                    answer: (
                        <>
                            From the vendor dashboard, team members with product
                            access add products as drafts and submit them for
                            review. Our team checks each draft — approved drafts
                            move to <HelpTerm>Processing</HelpTerm> while they
                            are prepared for the catalogue, and drafts that
                            can't be listed are marked{' '}
                            <HelpTerm>Rejected</HelpTerm>.
                        </>
                    ),
                },
                {
                    question: 'How do I receive orders?',
                    answer: (
                        <>
                            We send you RFQs for products you supply so you can
                            submit your prices, and when a buyer's order is
                            confirmed you receive a purchase order to accept
                            from your dashboard. What each team member can do
                            depends on the role assigned to them.
                        </>
                    ),
                },
            ],
        },
    ];

    return {
        topics,
        supportEmail,
        supportPhone: site?.phone ?? null,
    };
}
