import { usePage } from '@inertiajs/react';

import {
    TermsEmailLink,
    TermsLink,
    TermsList,
    TermsListItem,
    TermsSubheading,
    TermsTerm,
} from '@/Modules/CMS/frontend/components/page/terms-conditions/TermsConditionsText';
import type {
    TermsConditions,
    TermsConditionsConfigurationProps,
    TermsConditionsSection,
} from '@/Modules/CMS/frontend/types/page/terms-conditions/terms-conditions';
import cms from '@/routes/cms';

const LAST_UPDATED = {
    label: '30 November 2026',
    dateTime: '2026-11-30',
};

const CONTACT_EMAIL = 'info@website.com';

/** The Bangla text that follows each section's English text. */
const banglaBlockClass =
    'space-y-4 border-t border-dashed border-gray-200 pt-6';
const banglaTitleClass = 'text-base font-semibold text-gray-900 sm:text-lg';
const banglaSubheadingClass =
    'pt-2 text-sm font-semibold text-gray-900 sm:text-[15px]';

/** "Section 8.4" style cross-references; they open the referenced section. */
const crossReferenceClass =
    'font-medium text-primary-600 underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary-700 hover:decoration-primary';

/** The numbered order steps; the number is part of the text, as in the source. */
const stepListClass = 'space-y-2.5';
const stepItemClass = 'relative pl-6';
const stepNumberClass = 'absolute left-0 font-medium text-gray-900';

/** Tables; below `sm` each row stacks into its own block. */
const tableWrapperClass = 'overflow-hidden border border-gray-200';
const tableClass = 'w-full text-left text-sm max-sm:block sm:table-fixed';
const tableHeadClass = 'border-b border-gray-200 bg-gray-50 max-sm:hidden';
const tableHeadCellClass = 'px-4 py-2.5 text-xs font-semibold text-gray-700';
const tableBodyClass = 'divide-y divide-gray-200 max-sm:block';
const tableRowClass =
    'align-top max-sm:block max-sm:space-y-1 max-sm:px-4 max-sm:py-3.5';
const tableRowHeadClass =
    'font-medium text-gray-900 max-sm:block sm:px-4 sm:py-3';
const tableCellClass = 'leading-6 text-gray-600 max-sm:block sm:px-4 sm:py-3';
/** A cell that, once stacked, repeats its hidden column heading from `data-label`. */
const labelledTableCellClass = `${tableCellClass} max-sm:before:mr-1 max-sm:before:font-medium max-sm:before:text-gray-900 max-sm:before:content-[attr(data-label)]`;

const PART_LABELS_EN: [string, string][] = [
    [
        'Genuine (OEM)',
        'Made by the original equipment manufacturer or its authorised maker.',
    ],
    [
        'Compatible',
        'Made by another maker to fit and work in place of the original part. It is not made or approved by the original brand.',
    ],
    [
        'Reconditioned',
        'A used product that has been inspected and repaired. The listing states its condition.',
    ],
    [
        'Used',
        'A second-hand product sold as it is. The listing describes its condition and any known faults.',
    ],
];

const PART_LABELS_BN: [string, string][] = [
    [
        'আসল (Genuine/OEM)',
        'মূল যন্ত্রপাতি প্রস্তুতকারক (OEM) বা তার অনুমোদিত প্রস্তুতকারকের তৈরি।',
    ],
    [
        'বিকল্প (Compatible)',
        'মূল যন্ত্রাংশের পরিবর্তে লাগানো ও কাজ করার জন্য অন্য প্রস্তুতকারকের তৈরি। এটি মূল ব্র্যান্ডের তৈরি বা অনুমোদিত নয়।',
    ],
    [
        'সংস্কারকৃত (Reconditioned)',
        'পরীক্ষা ও মেরামত করা পুরোনো পণ্য। পণ্যের পাতায় এর অবস্থা উল্লেখ থাকে।',
    ],
    [
        'ব্যবহৃত (Used)',
        'যেমন আছে তেমন অবস্থায় বিক্রি করা পুরোনো পণ্য। পণ্যের পাতায় এর অবস্থা ও জানা ত্রুটি উল্লেখ থাকে।',
    ],
];

const DELIVERY_ROWS_EN: [string, string, string][] = [
    ['Inside Dhaka city', '1–3 working days', 'BDT 80'],
    ['Outside Dhaka', '3–7 working days', 'BDT 150'],
    [
        'Heavy machinery and bulk materials',
        'As agreed in the Quotation',
        'Quoted separately',
    ],
];

const DELIVERY_ROWS_BN: [string, string, string][] = [
    ['ঢাকা সিটির ভেতরে', '১–৩ কর্মদিবস', '৮০ টাকা'],
    ['ঢাকার বাইরে', '৩–৭ কর্মদিবস', '১৫০ টাকা'],
    [
        'ভারী যন্ত্রপাতি ও বড় পরিমাণের কাঁচামাল',
        'কোটেশনে সম্মত সময় অনুযায়ী',
        'কোটেশনে আলাদাভাবে উল্লেখ করা হয়',
    ],
];

/**
 * Terms and conditions sections: static copy from the company's terms
 * document, each section in English followed by its Bangla version.
 */
export function useTermsConditions(): TermsConditions {
    // Only the header's summary line uses the site name, as it did before.
    const { configuration } =
        usePage<TermsConditionsConfigurationProps>().props;
    const siteName = configuration?.configuration.name ?? 'Website';

    const sections: TermsConditionsSection[] = [
        {
            id: 'introduction',
            title: '1. Introduction',
            content: (
                <>
                    <p>
                        Welcome to website. The website [www.website.com] is
                        owned and operated by [legal name of the company],
                        Holding 373/374, Road 14, Tejgaon Industrial Area,
                        Dhaka, Bangladesh ("website", "we", "us" or "our").
                    </p>
                    <p>
                        website is an online sourcing service for Bangladesh's
                        light engineering sector. We supply machine parts and
                        spares, tools, machinery, raw materials and parts made
                        to customer drawings. Products come from our own stock
                        or from approved suppliers, such as local workshops,
                        foundries, manufacturers and importers. In every case,
                        you buy from website and deal only with our team.
                        Suppliers do not sell to you directly.
                    </p>
                    <p>
                        By registering, sending an RFQ or order request, or
                        accepting a Quotation, you agree to these Terms, our{' '}
                        <TermsLink href={cms.privacyPolicy.index()}>
                            Privacy Policy
                        </TermsLink>{' '}
                        and our{' '}
                        <TermsLink href={cms.returnRefund.index()}>
                            Return &amp; Refund Policy
                        </TermsLink>
                        . These Terms do not limit any of your rights under the
                        laws of Bangladesh. If the Bangla and English versions
                        differ, the Bangla version applies.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>১। ভূমিকা</h3>
                        <p>
                            website-এ আপনাকে স্বাগতম। [www.website.com]
                            ওয়েবসাইটটির মালিক ও পরিচালনাকারী [প্রতিষ্ঠানের
                            আইনগত নাম], হোল্ডিং ৩৭৩/৩৭৪, রোড ১৪, তেজগাঁও শিল্প
                            এলাকা, ঢাকা, বাংলাদেশ ("website", "আমরা" বা
                            "আমাদের")।
                        </p>
                        <p>
                            website বাংলাদেশের হালকা প্রকৌশল (লাইট
                            ইঞ্জিনিয়ারিং) খাতের জন্য একটি অনলাইন পণ্য সংগ্রহ ও
                            সরবরাহ সেবা। আমরা মেশিনের খুচরা যন্ত্রাংশ, সরঞ্জাম,
                            যন্ত্রপাতি, কাঁচামাল এবং গ্রাহকের ড্রয়িং অনুযায়ী
                            তৈরি যন্ত্রাংশ সরবরাহ করি। পণ্য আসে আমাদের নিজস্ব
                            মজুদ থেকে অথবা অনুমোদিত সরবরাহকারীদের কাছ থেকে, যেমন
                            স্থানীয় ওয়ার্কশপ, ঢালাই কারখানা, উৎপাদক ও
                            আমদানিকারক। সব ক্ষেত্রেই আপনি website-এর কাছ থেকে
                            কেনেন এবং শুধু আমাদের দলের সঙ্গেই যোগাযোগ করেন।
                            সরবরাহকারীরা সরাসরি আপনার কাছে বিক্রি করেন না।
                        </p>
                        <p>
                            নিবন্ধন করে, কোটেশন অনুরোধ (RFQ) বা অর্ডারের অনুরোধ
                            পাঠিয়ে, অথবা কোনো কোটেশন গ্রহণ করে আপনি এই
                            শর্তাবলি, আমাদের{' '}
                            <TermsLink href={cms.privacyPolicy.index()}>
                                গোপনীয়তা নীতি
                            </TermsLink>{' '}
                            এবং{' '}
                            <TermsLink href={cms.returnRefund.index()}>
                                রিটার্ন ও রিফান্ড নীতি
                            </TermsLink>
                            তে সম্মতি দিচ্ছেন। এই শর্তাবলি বাংলাদেশের আইনে আপনার
                            কোনো অধিকার সীমিত করে না। বাংলা ও ইংরেজি সংস্করণের
                            মধ্যে কোনো পার্থক্য থাকলে বাংলা সংস্করণ প্রযোজ্য
                            হবে।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'definitions',
            title: '2. Definitions',
            content: (
                <>
                    <TermsList>
                        <TermsListItem>
                            <TermsTerm>Customer</TermsTerm> or{' '}
                            <TermsTerm>you</TermsTerm>: any person or business
                            that uses our website or buys from us.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Business Customer</TermsTerm>: a Customer
                            who buys for business, industrial, institutional or
                            resale use.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Consumer</TermsTerm>: a Customer who buys
                            for personal use or for their own self-employed
                            work, such as a self-employed mechanic or small
                            workshop owner.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Company Account</TermsTerm>: an account
                            opened for a business, factory, workshop or
                            institution.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>RFQ</TermsTerm>: a request for quotation.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Quotation</TermsTerm>: our written price
                            offer for a specific order.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Order Confirmation</TermsTerm>: our
                            written confirmation that we have accepted your
                            order.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Made-to-Order Product</TermsTerm>: a
                            product made, cut or sourced to your drawing, sample
                            or specification, including items imported specially
                            for you.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>২। সংজ্ঞা</h3>
                        <TermsList>
                            <TermsListItem>
                                <TermsTerm>ক্রেতা</TermsTerm> বা{' '}
                                <TermsTerm>আপনি</TermsTerm>: আমাদের ওয়েবসাইট
                                ব্যবহারকারী বা আমাদের কাছ থেকে পণ্য ক্রয়কারী যে
                                কোনো ব্যক্তি বা প্রতিষ্ঠান।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>ব্যবসায়িক ক্রেতা</TermsTerm>: যে
                                ক্রেতা ব্যবসা, শিল্প, প্রাতিষ্ঠানিক বা
                                পুনঃবিক্রয়ের উদ্দেশ্যে কেনেন।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>ভোক্তা</TermsTerm>: যে ক্রেতা
                                ব্যক্তিগত ব্যবহারের জন্য অথবা আত্মকর্মসংস্থানের
                                মাধ্যমে জীবিকা অর্জনের জন্য কেনেন, যেমন
                                স্বনিযুক্ত মেকানিক বা ছোট ওয়ার্কশপের মালিক।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>কোম্পানি অ্যাকাউন্ট</TermsTerm>: কোনো
                                ব্যবসা, কারখানা, ওয়ার্কশপ বা প্রতিষ্ঠানের নামে
                                খোলা অ্যাকাউন্ট।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>কোটেশন অনুরোধ (RFQ)</TermsTerm>:
                                মূল্য প্রস্তাব চেয়ে পাঠানো অনুরোধ।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>কোটেশন</TermsTerm>: নির্দিষ্ট
                                অর্ডারের জন্য আমাদের লিখিত মূল্য প্রস্তাব।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>অর্ডার নিশ্চিতকরণ</TermsTerm>: আপনার
                                অর্ডার গ্রহণ করা হয়েছে মর্মে আমাদের লিখিত
                                বার্তা।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>অর্ডার অনুযায়ী তৈরি পণ্য</TermsTerm>
                                : আপনার ড্রয়িং, নমুনা বা স্পেসিফিকেশন অনুযায়ী
                                তৈরি, কাটা বা সংগ্রহ করা পণ্য, যার মধ্যে আপনার
                                জন্য বিশেষভাবে আমদানি করা পণ্যও অন্তর্ভুক্ত।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'account-registration',
            title: '3. Account Registration and Approval',
            content: (
                <>
                    <TermsList>
                        <TermsListItem>
                            You must be at least 18 years old and able to enter
                            into a contract. If you register for a business, you
                            must be authorised to act for it.
                        </TermsListItem>
                        <TermsListItem>
                            Every new account is reviewed by our team before
                            approval, usually within 1 working day. We may ask
                            for documents such as a trade licence, BIN or TIN
                            certificate.
                        </TermsListItem>
                        <TermsListItem>
                            You can browse the website without an account. RFQs
                            and order requests can be sent only from an approved
                            account.
                        </TermsListItem>
                        <TermsListItem>
                            A Company Account belongs to the business. The
                            business may name authorised users, and their orders
                            are treated as orders of the business until the
                            business tells us in writing that their authority
                            has ended.
                        </TermsListItem>
                        <TermsListItem>
                            Please keep your login details private. You are
                            responsible for activity on your account until you
                            tell us about any misuse.
                        </TermsListItem>
                        <TermsListItem>
                            We may decline an application if we cannot verify
                            the information provided.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৩। অ্যাকাউন্ট নিবন্ধন ও অনুমোদন
                        </h3>
                        <TermsList>
                            <TermsListItem>
                                আপনার বয়স কমপক্ষে ১৮ বছর হতে হবে এবং চুক্তি
                                করার আইনগত যোগ্যতা থাকতে হবে। কোনো প্রতিষ্ঠানের
                                পক্ষে নিবন্ধন করলে, সেই প্রতিষ্ঠানের পক্ষে কাজ
                                করার ক্ষমতা আপনার থাকতে হবে।
                            </TermsListItem>
                            <TermsListItem>
                                প্রতিটি নতুন অ্যাকাউন্ট অনুমোদনের আগে আমাদের দল
                                যাচাই করে, সাধারণত ১ কর্মদিবসের মধ্যে। আমরা
                                ট্রেড লাইসেন্স, BIN বা TIN সনদের মতো কাগজপত্র
                                চাইতে পারি।
                            </TermsListItem>
                            <TermsListItem>
                                অ্যাকাউন্ট ছাড়াই ওয়েবসাইটের পণ্য দেখা যায়।
                                কোটেশন অনুরোধ ও অর্ডারের অনুরোধ শুধু অনুমোদিত
                                অ্যাকাউন্ট থেকে পাঠানো যায়।
                            </TermsListItem>
                            <TermsListItem>
                                কোম্পানি অ্যাকাউন্টের মালিক সংশ্লিষ্ট
                                প্রতিষ্ঠান। প্রতিষ্ঠান অনুমোদিত ব্যবহারকারী
                                মনোনয়ন করতে পারে। প্রতিষ্ঠান লিখিতভাবে তাদের
                                ক্ষমতা শেষ হওয়ার কথা না জানানো পর্যন্ত তাদের
                                দেওয়া অর্ডার প্রতিষ্ঠানের অর্ডার হিসেবে গণ্য
                                হবে।
                            </TermsListItem>
                            <TermsListItem>
                                আপনার লগইন তথ্য গোপন রাখুন। কোনো অপব্যবহারের কথা
                                আমাদের জানানো পর্যন্ত আপনার অ্যাকাউন্টের সব
                                কার্যক্রমের দায় আপনার।
                            </TermsListItem>
                            <TermsListItem>
                                দেওয়া তথ্য যাচাই করতে না পারলে আমরা আবেদন
                                প্রত্যাখ্যান করতে পারি।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'product-information',
            title: '4. Product Information',
            content: (
                <>
                    <TermsList>
                        <TermsListItem>
                            Each listing shows the product description,
                            specifications, brand or maker, part or model
                            number, country of origin, price and expected
                            delivery time. Images are for illustration only.
                        </TermsListItem>
                        <TermsListItem>
                            Every part carries one of the following labels:
                        </TermsListItem>
                    </TermsList>
                    <div className={tableWrapperClass}>
                        <table className={tableClass}>
                            <thead className={tableHeadClass}>
                                <tr>
                                    <th
                                        scope="col"
                                        className={`${tableHeadCellClass} w-1/3`}
                                    >
                                        Label
                                    </th>
                                    <th
                                        scope="col"
                                        className={tableHeadCellClass}
                                    >
                                        Meaning
                                    </th>
                                </tr>
                            </thead>
                            <tbody className={tableBodyClass}>
                                {PART_LABELS_EN.map(([label, meaning]) => (
                                    <tr key={label} className={tableRowClass}>
                                        <th
                                            scope="row"
                                            className={tableRowHeadClass}
                                        >
                                            {label}
                                        </th>
                                        <td className={tableCellClass}>
                                            {meaning}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <TermsList>
                        <TermsListItem>
                            Locally made parts may vary slightly in surface
                            finish without affecting fit or function.
                        </TermsListItem>
                        <TermsListItem>
                            Please check the part number, size, rating and power
                            supply (voltage and phase) before ordering. Our team
                            can help. If we confirm in writing that a product
                            suits your stated use, we are responsible for that
                            confirmation.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>৪। পণ্যের তথ্য</h3>
                        <TermsList>
                            <TermsListItem>
                                প্রতিটি পণ্যের পাতায় পণ্যের বিবরণ,
                                স্পেসিফিকেশন, ব্র্যান্ড বা প্রস্তুতকারক, পার্ট
                                বা মডেল নম্বর, উৎপত্তির দেশ, মূল্য এবং সম্ভাব্য
                                ডেলিভারি সময় দেওয়া থাকে। ছবি শুধু ধারণা
                                দেওয়ার জন্য।
                            </TermsListItem>
                            <TermsListItem>
                                প্রতিটি যন্ত্রাংশে নিচের যে কোনো একটি লেবেল
                                থাকে:
                            </TermsListItem>
                        </TermsList>
                        <div className={tableWrapperClass}>
                            <table className={tableClass}>
                                <thead className={tableHeadClass}>
                                    <tr>
                                        <th
                                            scope="col"
                                            className={`${tableHeadCellClass} w-1/3`}
                                        >
                                            লেবেল
                                        </th>
                                        <th
                                            scope="col"
                                            className={tableHeadCellClass}
                                        >
                                            অর্থ
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className={tableBodyClass}>
                                    {PART_LABELS_BN.map(([label, meaning]) => (
                                        <tr
                                            key={label}
                                            className={tableRowClass}
                                        >
                                            <th
                                                scope="row"
                                                className={tableRowHeadClass}
                                            >
                                                {label}
                                            </th>
                                            <td className={tableCellClass}>
                                                {meaning}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <TermsList>
                            <TermsListItem>
                                দেশে তৈরি যন্ত্রাংশের উপরিভাগের ফিনিশিংয়ে
                                সামান্য তারতম্য থাকতে পারে, তবে এতে মাপমতো লাগা
                                বা কার্যকারিতায় কোনো প্রভাব পড়ে না।
                            </TermsListItem>
                            <TermsListItem>
                                অর্ডারের আগে পার্ট নম্বর, মাপ, রেটিং এবং বিদ্যুৎ
                                সংযোগ (ভোল্টেজ ও ফেজ) মিলিয়ে নিন। আমাদের দল এ
                                বিষয়ে সাহায্য করতে পারে। আপনার উল্লেখ করা
                                ব্যবহারের জন্য কোনো পণ্য উপযুক্ত বলে আমরা
                                লিখিতভাবে নিশ্চিত করলে, সেই নিশ্চয়তার দায়
                                আমাদের।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'prices-and-quotations',
            title: '5. Prices and Quotations',
            content: (
                <>
                    <TermsList>
                        <TermsListItem>
                            Prices are in Bangladeshi Taka (BDT) and include VAT
                            where applicable. Delivery, installation and other
                            charges are shown before you confirm your order.
                        </TermsListItem>
                        <TermsListItem>
                            Products whose price depends on your drawing,
                            quantity or site are marked "Quotation needed". Your
                            Quotation shows the full price before you pay
                            anything.
                        </TermsListItem>
                        <TermsListItem>
                            A Quotation is valid for 15 days unless it states
                            otherwise. The price in your Order Confirmation will
                            not change.
                        </TermsListItem>
                        <TermsListItem>
                            Goods sold by weight or length, such as bars,
                            sheets, castings and wire, are invoiced on the
                            actual weight or length at dispatch. A weight slip
                            is provided with the delivery.
                        </TermsListItem>
                        <TermsListItem>
                            We never charge more than the MRP. If a price is
                            shown wrongly by mistake, we will contact you before
                            dispatch, and you may accept the correct price or
                            cancel for a full refund.
                        </TermsListItem>
                        <TermsListItem>
                            Business Customers can request a VAT invoice
                            (Mushak-6.3) with any order.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>৫। মূল্য ও কোটেশন</h3>
                        <TermsList>
                            <TermsListItem>
                                সব মূল্য বাংলাদেশি টাকায় এবং প্রযোজ্য ক্ষেত্রে
                                মূসক (ভ্যাট) সহ। ডেলিভারি, স্থাপন ও অন্যান্য
                                চার্জ অর্ডার নিশ্চিত করার আগেই দেখানো হয়।
                            </TermsListItem>
                            <TermsListItem>
                                যেসব পণ্যের মূল্য আপনার ড্রয়িং, পরিমাণ বা
                                কর্মস্থলের ওপর নির্ভর করে, সেগুলোতে "কোটেশন
                                প্রয়োজন" লেখা থাকে। কোনো টাকা পরিশোধের আগেই
                                আপনার কোটেশনে পূর্ণ মূল্য দেখানো হয়।
                            </TermsListItem>
                            <TermsListItem>
                                অন্য কিছু উল্লেখ না থাকলে কোটেশন ১৫ দিন পর্যন্ত
                                বৈধ। অর্ডার নিশ্চিতকরণে উল্লেখিত মূল্য পরিবর্তন
                                হবে না।
                            </TermsListItem>
                            <TermsListItem>
                                ওজন বা দৈর্ঘ্য অনুযায়ী বিক্রি হওয়া পণ্য, যেমন
                                রড, পাত, ঢালাই পণ্য ও তার, পাঠানোর সময়ের প্রকৃত
                                ওজন বা দৈর্ঘ্য অনুযায়ী বিল করা হয়। ডেলিভারির
                                সঙ্গে ওজনের রসিদ দেওয়া হয়।
                            </TermsListItem>
                            <TermsListItem>
                                আমরা কখনো সর্বোচ্চ খুচরা মূল্যের (MRP) বেশি নিই
                                না। ভুলবশত কোনো মূল্য ভুল দেখানো হলে, পণ্য
                                পাঠানোর আগে আমরা আপনার সঙ্গে যোগাযোগ করব। আপনি
                                সঠিক মূল্যে কিনতে পারেন অথবা অর্ডার বাতিল করে
                                পূর্ণ রিফান্ড নিতে পারেন।
                            </TermsListItem>
                            <TermsListItem>
                                ব্যবসায়িক ক্রেতারা যে কোনো অর্ডারে কর চালানপত্র
                                (মূসক-৬.৩) চাইতে পারেন।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'orders-and-acceptance',
            title: '6. Orders and Acceptance',
            content: (
                <>
                    <ol className={stepListClass}>
                        <li className={stepItemClass}>
                            <span className={stepNumberClass}>1.</span>
                            Send an RFQ or order request from your approved
                            account.
                        </li>
                        <li className={stepItemClass}>
                            <span className={stepNumberClass}>2.</span>
                            We acknowledge it by SMS or email. This
                            acknowledgement is not an acceptance of your order.
                        </li>
                        <li className={stepItemClass}>
                            <span className={stepNumberClass}>3.</span>
                            Our team checks the price, availability and delivery
                            time and, for credit orders, your available credit
                            limit. For an RFQ, we send you a Quotation.
                        </li>
                        <li className={stepItemClass}>
                            <span className={stepNumberClass}>4.</span>
                            Your order is accepted only when we send you a
                            written Order Confirmation by email, SMS or through
                            your account.
                        </li>
                    </ol>
                    <TermsList>
                        <TermsListItem>
                            We aim to reply to order requests within 1 working
                            day.
                        </TermsListItem>
                        <TermsListItem>
                            We may decline an order, for example if a product is
                            unavailable, we cannot deliver to your address or we
                            suspect fraud. Any payment will be refunded in full.
                        </TermsListItem>
                        <TermsListItem>
                            These Terms apply to every purchase order you send
                            us, even if it has its own printed terms, unless we
                            agree otherwise in a written agreement signed by our
                            [designation of authorised signatory].
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৬। অর্ডার প্রদান ও গ্রহণ
                        </h3>
                        <ol className={stepListClass}>
                            <li className={stepItemClass}>
                                <span className={stepNumberClass}>১.</span>
                                আপনার অনুমোদিত অ্যাকাউন্ট থেকে কোটেশন অনুরোধ বা
                                অর্ডারের অনুরোধ পাঠান।
                            </li>
                            <li className={stepItemClass}>
                                <span className={stepNumberClass}>২.</span>
                                অনুরোধ পাওয়ার কথা আমরা SMS বা ইমেইলে জানাই। এই
                                প্রাপ্তি স্বীকার আপনার অর্ডার গ্রহণ নয়।
                            </li>
                            <li className={stepItemClass}>
                                <span className={stepNumberClass}>৩.</span>
                                আমাদের দল মূল্য, পণ্যের প্রাপ্যতা ও ডেলিভারি
                                সময় যাচাই করে, এবং ক্রেডিটে দেওয়া অর্ডারের
                                ক্ষেত্রে আপনার অবশিষ্ট ক্রেডিট সীমা দেখে। কোটেশন
                                অনুরোধের ক্ষেত্রে আমরা আপনাকে কোটেশন পাঠাই।
                            </li>
                            <li className={stepItemClass}>
                                <span className={stepNumberClass}>৪.</span>
                                আমরা ইমেইল, SMS বা আপনার অ্যাকাউন্টের মাধ্যমে
                                লিখিত অর্ডার নিশ্চিতকরণ পাঠালেই কেবল আপনার
                                অর্ডার গৃহীত হয়।
                            </li>
                        </ol>
                        <TermsList>
                            <TermsListItem>
                                আমরা অর্ডারের অনুরোধের উত্তর ১ কর্মদিবসের মধ্যে
                                দেওয়ার চেষ্টা করি।
                            </TermsListItem>
                            <TermsListItem>
                                আমরা কোনো অর্ডার প্রত্যাখ্যান করতে পারি, যেমন
                                পণ্য পাওয়া না গেলে, আপনার ঠিকানায় ডেলিভারি
                                দেওয়া সম্ভব না হলে বা প্রতারণার সন্দেহ হলে।
                                সেক্ষেত্রে পরিশোধিত সম্পূর্ণ টাকা ফেরত দেওয়া
                                হবে।
                            </TermsListItem>
                            <TermsListItem>
                                আপনার পাঠানো প্রতিটি ক্রয়াদেশে (পারচেজ অর্ডার)
                                এই শর্তাবলি প্রযোজ্য হবে, এমনকি তাতে নিজস্ব
                                ছাপানো শর্ত থাকলেও। তবে আমাদের [অনুমোদিত
                                স্বাক্ষরকারীর পদবি] কর্তৃক স্বাক্ষরিত লিখিত
                                চুক্তিতে ভিন্ন কিছু সম্মত হলে সেটিই প্রযোজ্য
                                হবে।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'made-to-order-products',
            title: '7. Made-to-Order Products',
            content: (
                <>
                    <TermsList>
                        <TermsListItem>
                            <TermsTerm>Specifications:</TermsTerm> your
                            Quotation confirms the drawing, material grade,
                            quantity, tolerances and finish. For production
                            runs, we may send a first sample for your written
                            approval.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Drawings and confidentiality:</TermsTerm>{' '}
                            your drawing is shared only with the supplier making
                            the part, under a duty of confidentiality, and is
                            never used for anyone else. You must own the drawing
                            or have the right to have it made.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Patterns and dies:</TermsTerm> patterns,
                            dies and moulds made for your order and paid for by
                            you belong to you.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Start of production:</TermsTerm>{' '}
                            production starts 24 hours after you approve the
                            specification, and we send you a written production
                            start notice. You may cancel for a full refund until
                            then.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>
                                Cancellation after production starts:
                            </TermsTerm>{' '}
                            the order cannot be cancelled unless the product is
                            faulty or does not match the approved specification.
                            If you still ask us to stop, a Consumer loses no
                            more than the advance paid, and a Business Customer
                            pays the documented costs already incurred.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Late delivery:</TermsTerm> if we deliver
                            more than 7 days after the agreed date, for reasons
                            not caused by you or by force majeure, you may
                            cancel and receive your advance back within 10 days.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৭। অর্ডার অনুযায়ী তৈরি পণ্য
                        </h3>
                        <TermsList>
                            <TermsListItem>
                                <TermsTerm>স্পেসিফিকেশন:</TermsTerm> আপনার
                                কোটেশনে ড্রয়িং, উপাদানের গ্রেড, পরিমাণ,
                                টলারেন্স ও ফিনিশিং নিশ্চিত করা থাকে। বড় পরিমাণ
                                উৎপাদনের ক্ষেত্রে আমরা আপনার লিখিত অনুমোদনের
                                জন্য প্রথমে একটি নমুনা পাঠাতে পারি।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>ড্রয়িং ও গোপনীয়তা:</TermsTerm>{' '}
                                আপনার ড্রয়িং শুধু যন্ত্রাংশটি তৈরিকারী
                                সরবরাহকারীকে গোপনীয়তার বাধ্যবাধকতাসহ দেওয়া হয়
                                এবং অন্য কারও জন্য কখনো ব্যবহার করা হয় না।
                                ড্রয়িংটির মালিক আপনাকে হতে হবে, অথবা সেটি তৈরি
                                করানোর অধিকার আপনার থাকতে হবে।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>প্যাটার্ন ও ডাই:</TermsTerm> আপনার
                                অর্ডারের জন্য তৈরি এবং আপনার খরচে বানানো
                                প্যাটার্ন, ডাই ও ছাঁচের মালিক আপনি।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>উৎপাদন শুরু:</TermsTerm> আপনি
                                স্পেসিফিকেশন অনুমোদন করার ২৪ ঘণ্টা পর উৎপাদন
                                শুরু হয়, এবং আমরা আপনাকে লিখিতভাবে উৎপাদন শুরুর
                                নোটিশ পাঠাই। তার আগ পর্যন্ত আপনি অর্ডার বাতিল
                                করে পূর্ণ রিফান্ড নিতে পারেন।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>উৎপাদন শুরুর পর বাতিল:</TermsTerm>{' '}
                                পণ্য ত্রুটিপূর্ণ হলে বা অনুমোদিত স্পেসিফিকেশনের
                                সঙ্গে না মিললে ছাড়া অর্ডার বাতিল করা যাবে না।
                                তারপরও আপনি উৎপাদন বন্ধ করতে বললে, ভোক্তা
                                পরিশোধিত অগ্রিমের বেশি কিছু হারাবেন না, এবং
                                ব্যবসায়িক ক্রেতা ইতোমধ্যে হওয়া খরচ প্রমাণসহ
                                পরিশোধ করবেন।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>দেরিতে ডেলিভারি:</TermsTerm> আপনার
                                কারণে বা অনিবার্য পরিস্থিতির কারণে নয়, এমন কোনো
                                কারণে সম্মত তারিখের ৭ দিনের বেশি পরে ডেলিভারি
                                দিলে, আপনি অর্ডার বাতিল করে ১০ দিনের মধ্যে
                                অগ্রিম ফেরত পেতে পারেন।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'payment',
            title: '8. Payment',
            content: (
                <>
                    <TermsSubheading>8.1 Payment Methods</TermsSubheading>
                    <TermsList>
                        <TermsListItem>
                            Cash on Delivery, for orders up to BDT 50,000
                        </TermsListItem>
                        <TermsListItem>
                            Bank transfer or deposit to our company bank account
                        </TermsListItem>
                        <TermsListItem>
                            Account-payee cheque or pay order in the name of
                            [legal name of the company]
                        </TermsListItem>
                        <TermsListItem>
                            bKash, Nagad or Rocket, paid to our merchant numbers
                        </TermsListItem>
                        <TermsListItem>
                            Card, mobile wallet or internet banking through
                            SSLCommerz
                        </TermsListItem>
                        <TermsListItem>
                            Credit facility, for approved Company Accounts (
                            <a href="#payment" className={crossReferenceClass}>
                                Section 8.4
                            </a>
                            )
                        </TermsListItem>
                    </TermsList>

                    <TermsSubheading>
                        8.2 Official Payment Accounts
                    </TermsSubheading>
                    <TermsList>
                        <TermsListItem>
                            Merchant wallets: bKash [01XXXXXXXXX], Nagad
                            [01XXXXXXXXX], Rocket [01XXXXXXXXXX]
                        </TermsListItem>
                        <TermsListItem>
                            Bank account: [account name, bank, branch, account
                            number]
                        </TermsListItem>
                    </TermsList>
                    <p>
                        We never ask you to pay into a personal bKash, Nagad,
                        Rocket or bank account, and we never ask for your PIN or
                        OTP. If anyone asks you to pay in any other way, please
                        call us on +880 1749 660750 before paying.
                    </p>

                    <TermsSubheading>8.3 Advance Payment</TermsSubheading>
                    <TermsList>
                        <TermsListItem>
                            Full payment in advance is accepted only for
                            ready-to-ship products that we can hand to our
                            delivery partner within 48 hours of payment.
                        </TermsListItem>
                        <TermsListItem>
                            For Made-to-Order Products, specially sourced or
                            imported items, and any order that cannot be
                            delivered within the time limits in{' '}
                            <a href="#delivery" className={crossReferenceClass}>
                                Section 9
                            </a>
                            , we take no more than 10% of the price in advance,
                            whatever the payment method. The balance is paid
                            when the goods are ready for dispatch or on
                            delivery.
                        </TermsListItem>
                    </TermsList>

                    <TermsSubheading>8.4 Credit Facility</TermsSubheading>
                    <TermsList>
                        <TermsListItem>
                            Credit is available only to approved Company
                            Accounts under a separate written credit agreement.
                            We set a credit limit for each company after
                            reviewing its documents and payment history.
                        </TermsListItem>
                        <TermsListItem>
                            Your available credit is checked each time we
                            confirm a credit order. If an order exceeds it, we
                            may confirm part of the order or ask you to clear
                            overdue invoices first.
                        </TermsListItem>
                        <TermsListItem>
                            Payment is due within the credit period stated in
                            your credit agreement.
                        </TermsListItem>
                        <TermsListItem>
                            If an invoice is overdue, we may pause further
                            credit orders and deliveries. We may also reduce or
                            withdraw a credit limit by written notice.
                        </TermsListItem>
                    </TermsList>

                    <TermsSubheading>8.5 Other Payment Terms</TermsSubheading>
                    <TermsList>
                        <TermsListItem>
                            Bank transfers, deposits and cheques are treated as
                            paid once the money reaches our account.
                        </TermsListItem>
                        <TermsListItem>
                            If a cheque is dishonoured, we may hold related
                            orders until payment is received, and you will pay
                            the bank charges.
                        </TermsListItem>
                        <TermsListItem>
                            If you deduct VAT or tax at source, please send us
                            the certificate. For returns, we issue a credit note
                            (Mushak-6.7).
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>৮। মূল্য পরিশোধ</h3>

                        <h4 className={banglaSubheadingClass}>
                            ৮.১ মূল্য পরিশোধের মাধ্যম
                        </h4>
                        <TermsList>
                            <TermsListItem>
                                ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে মূল্য
                                পরিশোধ), ৫০,০০০ টাকা পর্যন্ত অর্ডারের জন্য
                            </TermsListItem>
                            <TermsListItem>
                                আমাদের কোম্পানির ব্যাংক অ্যাকাউন্টে ব্যাংক
                                ট্রান্সফার বা জমা
                            </TermsListItem>
                            <TermsListItem>
                                [প্রতিষ্ঠানের আইনগত নাম]-এর নামে অ্যাকাউন্ট
                                পেয়ি চেক বা পে-অর্ডার
                            </TermsListItem>
                            <TermsListItem>
                                আমাদের মার্চেন্ট নম্বরে বিকাশ, নগদ বা রকেট
                            </TermsListItem>
                            <TermsListItem>
                                SSLCommerz-এর মাধ্যমে কার্ড, মোবাইল ওয়ালেট বা
                                ইন্টারনেট ব্যাংকিং
                            </TermsListItem>
                            <TermsListItem>
                                ক্রেডিট সুবিধা, অনুমোদিত কোম্পানি অ্যাকাউন্টের
                                জন্য (
                                <a
                                    href="#payment"
                                    className={crossReferenceClass}
                                >
                                    ধারা ৮.৪
                                </a>
                                )
                            </TermsListItem>
                        </TermsList>

                        <h4 className={banglaSubheadingClass}>
                            ৮.২ মূল্য পরিশোধের নির্ধারিত অ্যাকাউন্ট
                        </h4>
                        <TermsList>
                            <TermsListItem>
                                মার্চেন্ট ওয়ালেট: বিকাশ [01XXXXXXXXX], নগদ
                                [01XXXXXXXXX], রকেট [01XXXXXXXXXX]
                            </TermsListItem>
                            <TermsListItem>
                                ব্যাংক অ্যাকাউন্ট: [অ্যাকাউন্টের নাম, ব্যাংক,
                                শাখা, অ্যাকাউন্ট নম্বর]
                            </TermsListItem>
                        </TermsList>
                        <p>
                            আমরা কখনো ব্যক্তিগত বিকাশ, নগদ, রকেট বা ব্যাংক
                            অ্যাকাউন্টে টাকা পাঠাতে বলি না, এবং কখনো আপনার PIN
                            বা OTP চাই না। কেউ অন্য কোনো উপায়ে টাকা দিতে বললে,
                            টাকা দেওয়ার আগে আমাদের +880 1749 660750 নম্বরে কল
                            করুন।
                        </p>

                        <h4 className={banglaSubheadingClass}>
                            ৮.৩ অগ্রিম মূল্য পরিশোধ
                        </h4>
                        <TermsList>
                            <TermsListItem>
                                সম্পূর্ণ মূল্য অগ্রিম নেওয়া হয় শুধু সেই পণ্যের
                                জন্য, যা মজুদে প্রস্তুত আছে এবং মূল্য পরিশোধের
                                ৪৮ ঘণ্টার মধ্যে আমরা ডেলিভারি সংস্থার কাছে
                                হস্তান্তর করতে পারি।
                            </TermsListItem>
                            <TermsListItem>
                                অর্ডার অনুযায়ী তৈরি পণ্য, বিশেষভাবে সংগ্রহ বা
                                আমদানি করা পণ্য, এবং{' '}
                                <a
                                    href="#delivery"
                                    className={crossReferenceClass}
                                >
                                    ধারা ৯
                                </a>
                                -এ উল্লেখিত সময়সীমার মধ্যে ডেলিভারি দেওয়া
                                সম্ভব নয় এমন যে কোনো অর্ডারের ক্ষেত্রে, মূল্য
                                পরিশোধের মাধ্যম যা-ই হোক, আমরা মূল্যের ১০%-এর
                                বেশি অগ্রিম নিই না। বাকি টাকা পণ্য পাঠানোর জন্য
                                প্রস্তুত হলে অথবা ডেলিভারির সময় পরিশোধ করতে
                                হয়।
                            </TermsListItem>
                        </TermsList>

                        <h4 className={banglaSubheadingClass}>
                            ৮.৪ ক্রেডিট সুবিধা
                        </h4>
                        <TermsList>
                            <TermsListItem>
                                ক্রেডিট সুবিধা (বাকিতে ক্রয়) শুধু অনুমোদিত
                                কোম্পানি অ্যাকাউন্টের জন্য, আলাদা লিখিত ক্রেডিট
                                চুক্তির অধীনে দেওয়া হয়। প্রতিটি কোম্পানির
                                কাগজপত্র ও লেনদেনের ইতিহাস পর্যালোচনা করে আমরা
                                ক্রেডিট সীমা নির্ধারণ করি।
                            </TermsListItem>
                            <TermsListItem>
                                প্রতিবার ক্রেডিটে দেওয়া অর্ডার নিশ্চিত করার
                                সময় আপনার অবশিষ্ট ক্রেডিট সীমা যাচাই করা হয়।
                                কোনো অর্ডার এই সীমা ছাড়িয়ে গেলে, আমরা অর্ডারের
                                একটি অংশ নিশ্চিত করতে পারি অথবা আগে বকেয়া বিল
                                পরিশোধ করতে বলতে পারি।
                            </TermsListItem>
                            <TermsListItem>
                                ক্রেডিট চুক্তিতে উল্লেখিত মেয়াদের মধ্যে বিল
                                পরিশোধ করতে হবে।
                            </TermsListItem>
                            <TermsListItem>
                                কোনো বিল বকেয়া থাকলে, আমরা ক্রেডিটে নতুন অর্ডার
                                ও ডেলিভারি স্থগিত রাখতে পারি। লিখিত নোটিশ দিয়ে
                                আমরা ক্রেডিট সীমা কমাতে বা প্রত্যাহার করতেও
                                পারি।
                            </TermsListItem>
                        </TermsList>

                        <h4 className={banglaSubheadingClass}>
                            ৮.৫ মূল্য পরিশোধের অন্যান্য শর্ত
                        </h4>
                        <TermsList>
                            <TermsListItem>
                                ব্যাংক ট্রান্সফার, জমা ও চেকের টাকা আমাদের
                                অ্যাকাউন্টে পৌঁছালে পরিশোধিত বলে গণ্য হয়।
                            </TermsListItem>
                            <TermsListItem>
                                কোনো চেক প্রত্যাখ্যাত (ডিজঅনার) হলে, টাকা না
                                পাওয়া পর্যন্ত আমরা সংশ্লিষ্ট অর্ডার স্থগিত
                                রাখতে পারি, এবং ব্যাংক চার্জ আপনাকে বহন করতে
                                হবে।
                            </TermsListItem>
                            <TermsListItem>
                                আপনি উৎসে মূসক বা কর কর্তন করলে, অনুগ্রহ করে
                                আমাদের কর্তন সনদ পাঠান। পণ্য ফেরতের ক্ষেত্রে
                                আমরা ক্রেডিট নোট (মূসক-৬.৭) প্রদান করি।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'delivery',
            title: '9. Delivery',
            content: (
                <>
                    <TermsSubheading>9.1 Delivery Time Limits</TermsSubheading>
                    <TermsList>
                        <TermsListItem>
                            For fully paid ready-to-ship orders, we hand the
                            goods to our delivery partner within 48 hours and
                            deliver within 5 days inside Dhaka city, or within
                            10 days elsewhere in Bangladesh.
                        </TermsListItem>
                        <TermsListItem>
                            If we cannot deliver within this time, we refund the
                            full amount within 10 days through the original
                            payment method.
                        </TermsListItem>
                        <TermsListItem>
                            For remote areas or heavy machinery where these
                            limits cannot be met, we take no more than 10% in
                            advance and agree a delivery date with you.
                        </TermsListItem>
                        <TermsListItem>
                            Credit orders and Made-to-Order Products are
                            delivered by the date in the Order Confirmation.
                        </TermsListItem>
                    </TermsList>

                    <TermsSubheading>
                        9.2 Delivery Areas and Charges
                    </TermsSubheading>
                    <div className={tableWrapperClass}>
                        <table className={tableClass}>
                            <thead className={tableHeadClass}>
                                <tr>
                                    <th
                                        scope="col"
                                        className={tableHeadCellClass}
                                    >
                                        Delivery area
                                    </th>
                                    <th
                                        scope="col"
                                        className={tableHeadCellClass}
                                    >
                                        Estimated time
                                    </th>
                                    <th
                                        scope="col"
                                        className={tableHeadCellClass}
                                    >
                                        Delivery charge
                                    </th>
                                </tr>
                            </thead>
                            <tbody className={tableBodyClass}>
                                {DELIVERY_ROWS_EN.map(
                                    ([area, time, charge]) => (
                                        <tr
                                            key={area}
                                            className={tableRowClass}
                                        >
                                            <th
                                                scope="row"
                                                className={tableRowHeadClass}
                                            >
                                                {area}
                                            </th>
                                            <td
                                                data-label="Estimated time:"
                                                className={
                                                    labelledTableCellClass
                                                }
                                            >
                                                {time}
                                            </td>
                                            <td
                                                data-label="Delivery charge:"
                                                className={
                                                    labelledTableCellClass
                                                }
                                            >
                                                {charge}
                                            </td>
                                        </tr>
                                    ),
                                )}
                            </tbody>
                        </table>
                    </div>
                    <p>Courier delivery is free on orders above BDT 5,000.</p>

                    <TermsSubheading>9.3 Delivery to Your Site</TermsSubheading>
                    <TermsList>
                        <TermsListItem>
                            Heavy or bulky items may be sent directly from a
                            supplier's premises to your site. This is still our
                            delivery, and you deal only with us.
                        </TermsListItem>
                        <TermsListItem>
                            You may name the people allowed to receive goods,
                            such as gate or store staff. An order is delivered
                            when it is handed to you, a person you named, or a
                            person at your address who signs for it or gives the
                            delivery OTP.
                        </TermsListItem>
                        <TermsListItem>
                            Unless the Quotation includes unloading, heavy goods
                            are delivered to the nearest safe access point at
                            your site. You are responsible for site access and
                            any unloading equipment.
                        </TermsListItem>
                        <TermsListItem>
                            If you are not ready to receive an order, we store
                            it free for 7 days. After that, a storage charge of
                            BDT 500 per pallet per day may apply.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>৯। ডেলিভারি</h3>

                        <h4 className={banglaSubheadingClass}>
                            ৯.১ ডেলিভারির সময়সীমা
                        </h4>
                        <TermsList>
                            <TermsListItem>
                                মজুদে প্রস্তুত পণ্যের সম্পূর্ণ মূল্য পরিশোধিত
                                অর্ডারের ক্ষেত্রে, আমরা ৪৮ ঘণ্টার মধ্যে পণ্য
                                ডেলিভারি সংস্থার কাছে হস্তান্তর করি এবং ঢাকা
                                সিটির মধ্যে ৫ দিনের মধ্যে, বাংলাদেশের অন্যত্র ১০
                                দিনের মধ্যে ডেলিভারি দিই।
                            </TermsListItem>
                            <TermsListItem>
                                এই সময়ের মধ্যে ডেলিভারি দিতে না পারলে, আমরা ১০
                                দিনের মধ্যে যে মাধ্যমে মূল্য পরিশোধ করা হয়েছিল
                                সেই মাধ্যমে সম্পূর্ণ টাকা ফেরত দিই।
                            </TermsListItem>
                            <TermsListItem>
                                প্রত্যন্ত এলাকা বা ভারী যন্ত্রপাতির ক্ষেত্রে,
                                যেখানে এই সময়সীমা মানা সম্ভব নয়, আমরা ১০%-এর
                                বেশি অগ্রিম নিই না এবং আপনার সঙ্গে আলোচনা করে
                                ডেলিভারির তারিখ ঠিক করি।
                            </TermsListItem>
                            <TermsListItem>
                                ক্রেডিটে দেওয়া অর্ডার ও অর্ডার অনুযায়ী তৈরি
                                পণ্য অর্ডার নিশ্চিতকরণে উল্লেখিত তারিখের মধ্যে
                                ডেলিভারি দেওয়া হয়।
                            </TermsListItem>
                        </TermsList>

                        <h4 className={banglaSubheadingClass}>
                            ৯.২ ডেলিভারি এলাকা ও চার্জ
                        </h4>
                        <div className={tableWrapperClass}>
                            <table className={tableClass}>
                                <thead className={tableHeadClass}>
                                    <tr>
                                        <th
                                            scope="col"
                                            className={tableHeadCellClass}
                                        >
                                            ডেলিভারি এলাকা
                                        </th>
                                        <th
                                            scope="col"
                                            className={tableHeadCellClass}
                                        >
                                            সম্ভাব্য সময়
                                        </th>
                                        <th
                                            scope="col"
                                            className={tableHeadCellClass}
                                        >
                                            ডেলিভারি চার্জ
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className={tableBodyClass}>
                                    {DELIVERY_ROWS_BN.map(
                                        ([area, time, charge]) => (
                                            <tr
                                                key={area}
                                                className={tableRowClass}
                                            >
                                                <th
                                                    scope="row"
                                                    className={
                                                        tableRowHeadClass
                                                    }
                                                >
                                                    {area}
                                                </th>
                                                <td
                                                    data-label="সম্ভাব্য সময়:"
                                                    className={
                                                        labelledTableCellClass
                                                    }
                                                >
                                                    {time}
                                                </td>
                                                <td
                                                    data-label="ডেলিভারি চার্জ:"
                                                    className={
                                                        labelledTableCellClass
                                                    }
                                                >
                                                    {charge}
                                                </td>
                                            </tr>
                                        ),
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <p>
                            ৫,০০০ টাকার বেশি অর্ডারে কুরিয়ার ডেলিভারি
                            বিনামূল্যে।
                        </p>

                        <h4 className={banglaSubheadingClass}>
                            ৯.৩ কারখানা বা কর্মস্থলে ডেলিভারি
                        </h4>
                        <TermsList>
                            <TermsListItem>
                                ভারী বা বড় আকারের পণ্য সরবরাহকারীর স্থাপনা থেকে
                                সরাসরি আপনার কারখানা বা কর্মস্থলে পাঠানো হতে
                                পারে। এটিও আমাদের ডেলিভারি, এবং আপনি শুধু আমাদের
                                সঙ্গেই যোগাযোগ করবেন।
                            </TermsListItem>
                            <TermsListItem>
                                পণ্য গ্রহণের জন্য আপনি নির্দিষ্ট ব্যক্তিদের
                                মনোনয়ন করতে পারেন, যেমন গেট বা স্টোরের কর্মী।
                                পণ্য আপনার কাছে, আপনার মনোনীত ব্যক্তির কাছে,
                                অথবা আপনার ঠিকানায় যিনি স্বাক্ষর করে বা
                                ডেলিভারি OTP দিয়ে গ্রহণ করেন তার কাছে হস্তান্তর
                                করলে অর্ডার ডেলিভারি হয়েছে বলে গণ্য হবে।
                            </TermsListItem>
                            <TermsListItem>
                                কোটেশনে মাল নামানো অন্তর্ভুক্ত না থাকলে, ভারী
                                পণ্য আপনার কর্মস্থলের নিকটতম নিরাপদ প্রবেশস্থলে
                                ডেলিভারি দেওয়া হয়। কর্মস্থলে প্রবেশের ব্যবস্থা
                                ও মাল নামানোর সরঞ্জামের দায়িত্ব আপনার।
                            </TermsListItem>
                            <TermsListItem>
                                আপনি অর্ডার গ্রহণের জন্য প্রস্তুত না থাকলে, আমরা
                                ৭ দিন বিনা খরচে পণ্য সংরক্ষণ করি। এরপর প্রতি
                                প্যালেট প্রতিদিন ৫০০ টাকা হারে সংরক্ষণ চার্জ
                                প্রযোজ্য হতে পারে।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'inspection-risk-and-ownership',
            title: '10. Inspection, Risk and Ownership',
            content: (
                <>
                    <TermsList>
                        <TermsListItem>
                            Please check the package at delivery and note any
                            visible damage or shortage on the delivery challan.
                            Report damaged, wrong or missing items within the
                            time limits in our{' '}
                            <TermsLink href={cms.returnRefund.index()}>
                                Return &amp; Refund Policy
                            </TermsLink>
                            .
                        </TermsListItem>
                        <TermsListItem>
                            Risk in the goods passes to you on delivery.
                            Ownership passes to you after full payment.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১০। পণ্য পরিদর্শন, ঝুঁকি ও মালিকানা
                        </h3>
                        <TermsList>
                            <TermsListItem>
                                ডেলিভারির সময় প্যাকেট পরীক্ষা করুন এবং দৃশ্যমান
                                কোনো ক্ষতি বা ঘাটতি থাকলে ডেলিভারি চালানে লিখে
                                দিন। ক্ষতিগ্রস্ত, ভুল বা অনুপস্থিত পণ্যের বিষয়ে
                                আমাদের{' '}
                                <TermsLink href={cms.returnRefund.index()}>
                                    রিটার্ন ও রিফান্ড নীতি
                                </TermsLink>
                                তে উল্লেখিত সময়সীমার মধ্যে জানান।
                            </TermsListItem>
                            <TermsListItem>
                                ডেলিভারির সময় থেকে পণ্যের ঝুঁকি আপনার ওপর
                                বর্তায়। সম্পূর্ণ মূল্য পরিশোধের পর পণ্যের
                                মালিকানা আপনার কাছে হস্তান্তরিত হয়।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'order-cancellation',
            title: '11. Order Cancellation',
            content: (
                <>
                    <TermsList>
                        <TermsListItem>
                            <TermsTerm>By you:</TermsTerm> you may cancel before
                            dispatch by phone, email or through your account,
                            and any payment will be refunded in full. After
                            dispatch, you may refuse the delivery or return the
                            product under our{' '}
                            <TermsLink href={cms.returnRefund.index()}>
                                Return &amp; Refund Policy
                            </TermsLink>
                            . Made-to-Order Products follow{' '}
                            <a
                                href="#made-to-order-products"
                                className={crossReferenceClass}
                            >
                                Section 7
                            </a>
                            .
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>By us:</TermsTerm> we may cancel an order
                            if a product is unavailable, there is a pricing
                            error or we suspect fraud. We will inform you within
                            48 hours of confirming the order and refund any
                            payment in full within the next 72 hours.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১১। অর্ডার বাতিলকরণ
                        </h3>
                        <TermsList>
                            <TermsListItem>
                                <TermsTerm>আপনার পক্ষ থেকে:</TermsTerm> পণ্য
                                পাঠানোর আগে আপনি ফোন, ইমেইল বা আপনার
                                অ্যাকাউন্টের মাধ্যমে অর্ডার বাতিল করতে পারেন,
                                এবং পরিশোধিত সম্পূর্ণ টাকা ফেরত দেওয়া হবে। পণ্য
                                পাঠানোর পর আপনি ডেলিভারি নিতে অস্বীকার করতে
                                পারেন অথবা আমাদের{' '}
                                <TermsLink href={cms.returnRefund.index()}>
                                    রিটার্ন ও রিফান্ড নীতি
                                </TermsLink>{' '}
                                অনুযায়ী পণ্য ফেরত দিতে পারেন। অর্ডার অনুযায়ী
                                তৈরি পণ্যের ক্ষেত্রে{' '}
                                <a
                                    href="#made-to-order-products"
                                    className={crossReferenceClass}
                                >
                                    ধারা ৭
                                </a>{' '}
                                প্রযোজ্য।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>আমাদের পক্ষ থেকে:</TermsTerm> পণ্য
                                পাওয়া না গেলে, মূল্যে ভুল থাকলে বা প্রতারণার
                                সন্দেহ হলে আমরা অর্ডার বাতিল করতে পারি।
                                সেক্ষেত্রে অর্ডার নিশ্চিত করার ৪৮ ঘণ্টার মধ্যে
                                আপনাকে জানাব এবং পরবর্তী ৭২ ঘণ্টার মধ্যে
                                পরিশোধিত সম্পূর্ণ টাকা ফেরত দেব।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'returns-and-refunds',
            title: '12. Returns and Refunds',
            content: (
                <>
                    <p>
                        Returns, replacements and refunds are covered by our{' '}
                        <TermsLink href={cms.returnRefund.index()}>
                            Return &amp; Refund Policy
                        </TermsLink>
                        . Nothing in these Terms limits your legal rights for
                        products that are faulty, not as described or not
                        delivered.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১২। রিটার্ন ও রিফান্ড
                        </h3>
                        <p>
                            পণ্য ফেরত, প্রতিস্থাপন ও রিফান্ড আমাদের{' '}
                            <TermsLink href={cms.returnRefund.index()}>
                                রিটার্ন ও রিফান্ড নীতি
                            </TermsLink>{' '}
                            অনুযায়ী পরিচালিত হয়। ত্রুটিপূর্ণ, বিবরণের সঙ্গে না
                            মেলা বা ডেলিভারি না হওয়া পণ্যের ক্ষেত্রে এই
                            শর্তাবলির কোনো কিছুই আপনার আইনগত অধিকার সীমিত করে
                            না।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'warranty',
            title: '13. Warranty',
            content: (
                <>
                    <TermsList>
                        <TermsListItem>
                            Warranty terms are shown on the listing, Quotation,
                            invoice or warranty card. All warranty claims are
                            made through website, whoever provides the warranty.
                        </TermsListItem>
                        <TermsListItem>
                            Compatible parts carry the warranty stated on the
                            listing. Reconditioned and Used products carry only
                            the warranty stated, if any.
                        </TermsListItem>
                        <TermsListItem>
                            The warranty does not cover misuse, overloading,
                            incorrect installation, lack of maintenance,
                            unauthorised repair or normal wear of parts such as
                            belts, bearings, seals and cutting tools.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>১৩। ওয়ারেন্টি</h3>
                        <TermsList>
                            <TermsListItem>
                                ওয়ারেন্টির শর্ত পণ্যের পাতা, কোটেশন, বিল বা
                                ওয়ারেন্টি কার্ডে উল্লেখ থাকে। ওয়ারেন্টি যিনিই
                                দিন, সব ওয়ারেন্টি দাবি website-এর মাধ্যমে করতে
                                হয়।
                            </TermsListItem>
                            <TermsListItem>
                                বিকল্প (Compatible) যন্ত্রাংশে পণ্যের পাতায়
                                উল্লেখিত ওয়ারেন্টি প্রযোজ্য। সংস্কারকৃত ও
                                ব্যবহৃত পণ্যে শুধু উল্লেখিত ওয়ারেন্টি প্রযোজ্য,
                                যদি থাকে।
                            </TermsListItem>
                            <TermsListItem>
                                অপব্যবহার, অতিরিক্ত ভার (ওভারলোড), ভুলভাবে
                                স্থাপন, রক্ষণাবেক্ষণের অভাব, অননুমোদিত মেরামত,
                                অথবা বেল্ট, বেয়ারিং, সিল ও কাটিং টুলের মতো
                                যন্ত্রাংশের স্বাভাবিক ক্ষয় ওয়ারেন্টির আওতায়
                                পড়ে না।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'installation-and-product-safety',
            title: '14. Installation and Product Safety',
            content: (
                <>
                    <TermsList>
                        <TermsListItem>
                            If your Quotation includes installation, our team or
                            a supplier's technician will carry it out on our
                            behalf, and we are responsible for that work.
                        </TermsListItem>
                        <TermsListItem>
                            Machinery must be installed and operated by
                            qualified persons with safety guards in place. You
                            are responsible for safe use at your workplace.
                        </TermsListItem>
                        <TermsListItem>
                            Some products require a licence or registration,
                            such as boilers under the Boiler Act, 2022. Products
                            that need a BSTI mark are sold only with that mark.
                            We may ask for a copy of your licence before
                            confirming an order.
                        </TermsListItem>
                        <TermsListItem>
                            If we learn of a safety defect in a product we
                            supplied, we will inform you and offer a repair,
                            replacement or refund.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১৪। যন্ত্রপাতি স্থাপন ও পণ্যের নিরাপত্তা
                        </h3>
                        <TermsList>
                            <TermsListItem>
                                আপনার কোটেশনে স্থাপনের কাজ অন্তর্ভুক্ত থাকলে,
                                আমাদের দল বা আমাদের পক্ষে সরবরাহকারীর
                                টেকনিশিয়ান তা সম্পন্ন করবেন, এবং সেই কাজের দায়
                                আমাদের।
                            </TermsListItem>
                            <TermsListItem>
                                যন্ত্রপাতি অবশ্যই দক্ষ ব্যক্তি দিয়ে, নিরাপত্তা
                                গার্ড লাগানো অবস্থায় স্থাপন ও পরিচালনা করতে
                                হবে। আপনার কর্মস্থলে নিরাপদ ব্যবহারের দায়িত্ব
                                আপনার।
                            </TermsListItem>
                            <TermsListItem>
                                কিছু পণ্যের জন্য লাইসেন্স বা নিবন্ধন প্রয়োজন,
                                যেমন বয়লার আইন, ২০২২ অনুযায়ী বয়লার। যেসব
                                পণ্যে BSTI মান চিহ্ন বাধ্যতামূলক, সেগুলো শুধু
                                সেই চিহ্নসহ বিক্রি করা হয়। অর্ডার নিশ্চিত করার
                                আগে আমরা আপনার লাইসেন্সের কপি চাইতে পারি।
                            </TermsListItem>
                            <TermsListItem>
                                আমাদের সরবরাহ করা কোনো পণ্যে নিরাপত্তাজনিত
                                ত্রুটির কথা জানতে পারলে, আমরা আপনাকে জানাব এবং
                                মেরামত, প্রতিস্থাপন বা রিফান্ডের প্রস্তাব দেব।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'prohibited-activities',
            title: '15. Prohibited Activities',
            content: (
                <>
                    <p>You must not:</p>
                    <TermsList>
                        <TermsListItem>
                            give false information or documents, or use someone
                            else's identity;
                        </TermsListItem>
                        <TermsListItem>
                            place fake orders, or misuse Cash on Delivery,
                            credit or refunds;
                        </TermsListItem>
                        <TermsListItem>
                            return a different, used or counterfeit item instead
                            of the one we delivered;
                        </TermsListItem>
                        <TermsListItem>
                            ask us to copy a part protected by someone else's
                            patent, design or trademark;
                        </TermsListItem>
                        <TermsListItem>
                            use supplier details from our deliveries to buy
                            directly from that supplier;
                        </TermsListItem>
                        <TermsListItem>
                            hack, scrape or misuse our website, or post false or
                            abusive content.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১৫। নিষিদ্ধ কার্যক্রম
                        </h3>
                        <p>আপনি নিচের কোনো কাজ করতে পারবেন না:</p>
                        <TermsList>
                            <TermsListItem>
                                মিথ্যা তথ্য বা কাগজপত্র দেওয়া, অথবা অন্যের
                                পরিচয় ব্যবহার করা;
                            </TermsListItem>
                            <TermsListItem>
                                ভুয়া অর্ডার দেওয়া, অথবা ক্যাশ অন ডেলিভারি,
                                ক্রেডিট বা রিফান্ডের অপব্যবহার করা;
                            </TermsListItem>
                            <TermsListItem>
                                আমাদের ডেলিভারি করা পণ্যের বদলে ভিন্ন, ব্যবহৃত
                                বা নকল পণ্য ফেরত দেওয়া;
                            </TermsListItem>
                            <TermsListItem>
                                অন্যের পেটেন্ট, নকশা বা ট্রেডমার্ক দ্বারা
                                সুরক্ষিত কোনো যন্ত্রাংশ নকল করতে বলা;
                            </TermsListItem>
                            <TermsListItem>
                                আমাদের ডেলিভারি থেকে পাওয়া সরবরাহকারীর তথ্য
                                ব্যবহার করে সরাসরি সেই সরবরাহকারীর কাছ থেকে
                                কেনা;
                            </TermsListItem>
                            <TermsListItem>
                                আমাদের ওয়েবসাইট হ্যাক করা, স্বয়ংক্রিয়ভাবে
                                তথ্য সংগ্রহ (স্ক্র্যাপ) করা বা অপব্যবহার করা,
                                অথবা মিথ্যা বা আপত্তিকর বিষয়বস্তু পোস্ট করা।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'intellectual-property',
            title: '16. Intellectual Property',
            content: (
                <>
                    <p>
                        All content, design and software on this website belong
                        to website or its licensors. Brand names and logos
                        belong to their owners, and showing a brand does not
                        mean we are its authorised dealer unless the listing
                        says so. Please do not copy our content for commercial
                        use without our written permission.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>১৬। মেধাস্বত্ব</h3>
                        <p>
                            এই ওয়েবসাইটের সব বিষয়বস্তু, নকশা ও সফটওয়্যারের
                            মালিক website বা এর লাইসেন্সদাতারা। ব্র্যান্ডের নাম
                            ও লোগো তাদের নিজ নিজ মালিকের। কোনো ব্র্যান্ড দেখানোর
                            অর্থ এই নয় যে আমরা তার অনুমোদিত ডিলার, যদি না
                            পণ্যের পাতায় তা উল্লেখ থাকে। আমাদের লিখিত অনুমতি
                            ছাড়া বাণিজ্যিক ব্যবহারের জন্য আমাদের বিষয়বস্তু কপি
                            করবেন না।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'account-suspension-and-termination',
            title: '17. Account Suspension and Termination',
            content: (
                <>
                    <p>
                        We may suspend or close an account that breaks these
                        Terms, is used for fraud or breaks the law. Where
                        practical, we will explain why first. Paid orders that
                        we cancel will be refunded in full. You may close your
                        account at any time by contacting us. Any amount owed
                        under a credit agreement remains payable.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১৭। অ্যাকাউন্ট স্থগিতকরণ ও বন্ধকরণ
                        </h3>
                        <p>
                            এই শর্তাবলি ভঙ্গ করলে, প্রতারণায় ব্যবহৃত হলে বা আইন
                            লঙ্ঘন করলে আমরা কোনো অ্যাকাউন্ট স্থগিত বা বন্ধ করতে
                            পারি। সম্ভব হলে আমরা আগে কারণ ব্যাখ্যা করব। আমাদের
                            বাতিল করা পরিশোধিত অর্ডারের সম্পূর্ণ টাকা ফেরত
                            দেওয়া হবে। আপনি যে কোনো সময় আমাদের সঙ্গে যোগাযোগ
                            করে আপনার অ্যাকাউন্ট বন্ধ করতে পারেন। তবে ক্রেডিট
                            চুক্তির অধীনে কোনো অর্থ বকেয়া থাকলে তা পরিশোধযোগ্য
                            থাকবে।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'limitation-of-liability',
            title: '18. Limitation of Liability',
            content: (
                <>
                    <TermsList>
                        <TermsListItem>
                            We are responsible for loss caused by our breach of
                            these Terms or our negligence.
                        </TermsListItem>
                        <TermsListItem>
                            For Business Customers, we are not liable for
                            indirect loss, such as lost profit or production
                            downtime, and our total liability for an order is
                            limited to the value of that order.
                        </TermsListItem>
                        <TermsListItem>
                            These limits do not apply to death or personal
                            injury caused by our negligence, or to fraud, and
                            they do not affect your rights as a Consumer.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১৮। দায়ের সীমাবদ্ধতা
                        </h3>
                        <TermsList>
                            <TermsListItem>
                                এই শর্তাবলি ভঙ্গ বা আমাদের অবহেলার কারণে হওয়া
                                ক্ষতির জন্য আমরা দায়ী।
                            </TermsListItem>
                            <TermsListItem>
                                ব্যবসায়িক ক্রেতাদের ক্ষেত্রে, পরোক্ষ ক্ষতির
                                জন্য, যেমন মুনাফা হারানো বা উৎপাদন বন্ধ থাকা,
                                আমরা দায়ী নই, এবং কোনো অর্ডারের জন্য আমাদের মোট
                                দায় সেই অর্ডারের মূল্যের মধ্যে সীমিত।
                            </TermsListItem>
                            <TermsListItem>
                                আমাদের অবহেলায় মৃত্যু বা শারীরিক আঘাত, অথবা
                                প্রতারণার ক্ষেত্রে এই সীমা প্রযোজ্য নয়, এবং
                                এগুলো ভোক্তা হিসেবে আপনার অধিকারকে প্রভাবিত করে
                                না।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'indemnity',
            title: '19. Indemnity',
            content: (
                <>
                    <p>
                        Business Customers will compensate website for
                        reasonable losses caused by their breach of these Terms,
                        false information they provide, or a third-party claim
                        that a drawing or sample they supplied infringes someone
                        else's rights.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>১৯। ক্ষতিপূরণ</h3>
                        <p>
                            ব্যবসায়িক ক্রেতারা তাদের দ্বারা এই শর্তাবলি ভঙ্গ,
                            তাদের দেওয়া মিথ্যা তথ্য, অথবা তাদের সরবরাহ করা
                            ড্রয়িং বা নমুনা অন্যের অধিকার লঙ্ঘন করে মর্মে
                            তৃতীয় পক্ষের দাবির কারণে website-এর যুক্তিসংগত
                            ক্ষতি পূরণ করবেন।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'force-majeure',
            title: '20. Force Majeure',
            content: (
                <>
                    <p>
                        We are not responsible for delays caused by events
                        beyond our control, such as floods, hartals, government
                        restrictions, port delays or transport disruption. If
                        such a delay keeps a fully paid order beyond the time
                        limits in{' '}
                        <a href="#delivery" className={crossReferenceClass}>
                            Section 9.1
                        </a>
                        , you may cancel and receive a full refund within 10
                        days.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ২০। অনিবার্য পরিস্থিতি
                        </h3>
                        <p>
                            বন্যা, হরতাল, সরকারি বিধিনিষেধ, বন্দরে বিলম্ব বা
                            পরিবহন ব্যাঘাতের মতো আমাদের নিয়ন্ত্রণের বাইরের
                            ঘটনার কারণে বিলম্বের জন্য আমরা দায়ী নই। এমন
                            বিলম্বের কারণে কোনো সম্পূর্ণ পরিশোধিত অর্ডার{' '}
                            <a href="#delivery" className={crossReferenceClass}>
                                ধারা ৯.১
                            </a>
                            -এ উল্লেখিত সময়সীমা পার হয়ে গেলে, আপনি অর্ডার
                            বাতিল করে ১০ দিনের মধ্যে সম্পূর্ণ টাকা ফেরত পেতে
                            পারেন।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'complaints-and-dispute-resolution',
            title: '21. Complaints and Dispute Resolution',
            content: (
                <>
                    <TermsList>
                        <TermsListItem>
                            <TermsTerm>Complaints:</TermsTerm> please contact us
                            by phone or email. We will reply with a solution
                            within 72 hours. If you are not satisfied, our
                            Complaints Officer, [name and designation], will
                            review the matter.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Consumers:</TermsTerm> you may also
                            complain to the Directorate of National Consumer
                            Rights Protection (hotline 16121) within 30 days of
                            the problem arising. This time limit keeps running
                            while we review your complaint.
                        </TermsListItem>
                        <TermsListItem>
                            <TermsTerm>Business Customers:</TermsTerm> disputes
                            not settled by discussion within 30 days of written
                            notice will be resolved by arbitration in Dhaka
                            under the Arbitration Act, 2001. Either party may
                            still go to court for urgent relief or to recover an
                            undisputed amount.
                        </TermsListItem>
                    </TermsList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ২১। অভিযোগ ও বিরোধ নিষ্পত্তি
                        </h3>
                        <TermsList>
                            <TermsListItem>
                                <TermsTerm>অভিযোগ:</TermsTerm> ফোন বা ইমেইলে
                                আমাদের সঙ্গে যোগাযোগ করুন। আমরা ৭২ ঘণ্টার মধ্যে
                                সমাধানসহ উত্তর দেব। আপনি সন্তুষ্ট না হলে, আমাদের
                                অভিযোগ কর্মকর্তা [নাম ও পদবি] বিষয়টি পর্যালোচনা
                                করবেন।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>ভোক্তা:</TermsTerm> সমস্যা দেখা
                                দেওয়ার ৩০ দিনের মধ্যে আপনি জাতীয় ভোক্তা-অধিকার
                                সংরক্ষণ অধিদপ্তরেও (হটলাইন ১৬১২১) অভিযোগ করতে
                                পারেন। আমরা আপনার অভিযোগ পর্যালোচনা করার সময়ও
                                এই সময়সীমা চলতে থাকে।
                            </TermsListItem>
                            <TermsListItem>
                                <TermsTerm>ব্যবসায়িক ক্রেতা:</TermsTerm> লিখিত
                                নোটিশের ৩০ দিনের মধ্যে আলোচনার মাধ্যমে নিষ্পত্তি
                                না হওয়া বিরোধ সালিস আইন, ২০০১ অনুযায়ী ঢাকায়
                                সালিসের মাধ্যমে নিষ্পত্তি করা হবে। তবে জরুরি
                                প্রতিকারের জন্য অথবা যে পাওনা নিয়ে বিরোধ নেই তা
                                আদায়ের জন্য যে কোনো পক্ষ আদালতে যেতে পারবে।
                            </TermsListItem>
                        </TermsList>
                    </div>
                </>
            ),
        },
        {
            id: 'changes',
            title: '22. Changes to These Terms',
            content: (
                <>
                    <p>
                        We may update these Terms from time to time. The latest
                        version is always posted on this page, and the version
                        in force on the date of your Order Confirmation applies
                        to that order.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ২২। এই শর্তাবলির পরিবর্তন
                        </h3>
                        <p>
                            আমরা সময়ে সময়ে এই শর্তাবলি হালনাগাদ করতে পারি।
                            সর্বশেষ সংস্করণ সবসময় এই পাতায় প্রকাশ করা থাকে,
                            এবং কোনো অর্ডারের নিশ্চিতকরণের তারিখে কার্যকর
                            সংস্করণই সেই অর্ডারে প্রযোজ্য হবে।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'governing-law-and-jurisdiction',
            title: '23. Governing Law and Jurisdiction',
            content: (
                <>
                    <p>
                        These Terms are governed by the laws of Bangladesh.
                        Subject to{' '}
                        <a
                            href="#complaints-and-dispute-resolution"
                            className={crossReferenceClass}
                        >
                            Section 21
                        </a>
                        , the courts of Dhaka have jurisdiction.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ২৩। প্রযোজ্য আইন ও এখতিয়ার
                        </h3>
                        <p>
                            এই শর্তাবলি বাংলাদেশের আইন দ্বারা পরিচালিত হবে।{' '}
                            <a
                                href="#complaints-and-dispute-resolution"
                                className={crossReferenceClass}
                            >
                                ধারা ২১
                            </a>{' '}
                            সাপেক্ষে, ঢাকার আদালতের এখতিয়ার থাকবে।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'contact',
            title: '24. Contact Us',
            content: (
                <>
                    <address className="not-italic">
                        <TermsTerm>website</TermsTerm>
                        <br />
                        [legal name of the company]
                        <br />
                        Holding 373/374, Road 14, Tejgaon Industrial Area,
                        Dhaka, Bangladesh
                        <br />
                        Phone: +880 1749 660750
                        <br />
                        WhatsApp: [+880 1XXX-XXXXXX]
                        <br />
                        Email: [
                        <TermsEmailLink email={CONTACT_EMAIL}>
                            {CONTACT_EMAIL}
                        </TermsEmailLink>
                        ]
                        <br />
                        Business hours: Saturday to Thursday, 9:00 AM to 6:00 PM
                        <br />
                        Trade Licence No.: [number] · BIN: [number] · DBID:
                        [number]
                    </address>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>২৪। যোগাযোগ</h3>
                        <address className="not-italic">
                            <TermsTerm>website</TermsTerm>
                            <br />
                            [প্রতিষ্ঠানের আইনগত নাম]
                            <br />
                            হোল্ডিং ৩৭৩/৩৭৪, রোড ১৪, তেজগাঁও শিল্প এলাকা, ঢাকা,
                            বাংলাদেশ
                            <br />
                            ফোন: +880 1749 660750
                            <br />
                            হোয়াটসঅ্যাপ: [+880 1XXX-XXXXXX]
                            <br />
                            ইমেইল: [
                            <TermsEmailLink email={CONTACT_EMAIL}>
                                {CONTACT_EMAIL}
                            </TermsEmailLink>
                            ]
                            <br />
                            অফিস সময়: শনিবার থেকে বৃহস্পতিবার, সকাল ৯টা থেকে
                            সন্ধ্যা ৬টা
                            <br />
                            ট্রেড লাইসেন্স নং: [নম্বর] · BIN: [নম্বর] · DBID:
                            [নম্বর]
                        </address>
                    </div>
                </>
            ),
        },
    ];

    return {
        lastUpdated: LAST_UPDATED,
        summary: `The agreement that covers buying, selling and requesting quotations on ${siteName}.`,
        sections,
    };
}
