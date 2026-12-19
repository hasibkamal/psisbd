import {
    PolicyEmailLink,
    PolicyList,
    PolicyListItem,
    PolicySubheading,
    PolicyTerm,
} from '@/Modules/CMS/frontend/components/page/privacy-policy/PrivacyPolicyText';
import type {
    PrivacyPolicy,
    PrivacyPolicySection,
} from '@/Modules/CMS/frontend/types/page/privacy-policy/privacy-policy';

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

/** The retention table; below `sm` each row stacks into its own block. */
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

const RETENTION_ROWS_EN: [string, string][] = [
    [
        'Account information',
        'While your account is open, and 12 months after it is closed',
    ],
    ['Orders, invoices and payment records', '6 years'],
    ['Drawings and technical files', '2 years after your last order'],
    ['Call recordings', '90 days'],
];

const RETENTION_ROWS_BN: [string, string][] = [
    [
        'অ্যাকাউন্টের তথ্য',
        'অ্যাকাউন্ট চালু থাকা পর্যন্ত, এবং বন্ধ হওয়ার পর ১২ মাস',
    ],
    ['অর্ডার, বিল ও মূল্য পরিশোধের রেকর্ড', '৬ বছর'],
    ['ড্রয়িং ও কারিগরি ফাইল', 'সর্বশেষ অর্ডারের পর ২ বছর'],
    ['ফোনালাপের রেকর্ডিং', '৯০ দিন'],
];

/**
 * Privacy policy sections: static copy from the company's policy document,
 * each section in English followed by its Bangla version.
 */
export function usePrivacyPolicy(): PrivacyPolicy {
    const sections: PrivacyPolicySection[] = [
        {
            id: 'introduction',
            title: '1. Introduction',
            content: (
                <>
                    <p>
                        website, operated by [legal name of the company],
                        respects your privacy. This policy explains what
                        information we collect, why we collect it, who we share
                        it with and the choices you have. It applies to
                        customers, Company Accounts and their authorised users,
                        suppliers and visitors to our website. We handle
                        personal data in line with the Personal Data Protection
                        Act, 2026 and other laws of Bangladesh.
                    </p>
                    <p>
                        If the Bangla and English versions differ, the Bangla
                        version applies.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>১। ভূমিকা</h3>
                        <p>
                            [প্রতিষ্ঠানের আইনগত নাম] পরিচালিত website আপনার
                            গোপনীয়তাকে সম্মান করে। আমরা কোন তথ্য সংগ্রহ করি,
                            কেন করি, কাদের সঙ্গে তা ভাগ করি এবং এ বিষয়ে আপনার
                            কী কী সিদ্ধান্ত নেওয়ার সুযোগ আছে, এই নীতিতে তা
                            ব্যাখ্যা করা হয়েছে। এই নীতি ক্রেতা, কোম্পানি
                            অ্যাকাউন্ট ও তাদের অনুমোদিত ব্যবহারকারী, সরবরাহকারী
                            এবং আমাদের ওয়েবসাইটের দর্শনার্থীদের ক্ষেত্রে
                            প্রযোজ্য। আমরা ব্যক্তিগত উপাত্ত সুরক্ষা আইন, ২০২৬
                            এবং বাংলাদেশের অন্যান্য আইন অনুযায়ী ব্যক্তিগত তথ্য
                            পরিচালনা করি।
                        </p>
                        <p>
                            বাংলা ও ইংরেজি সংস্করণের মধ্যে কোনো পার্থক্য থাকলে
                            বাংলা সংস্করণ প্রযোজ্য হবে।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'information-we-collect',
            title: '2. Information We Collect',
            content: (
                <>
                    <PolicySubheading>
                        2.1 Information You Give Us
                    </PolicySubheading>
                    <PolicyList>
                        <PolicyListItem>
                            <PolicyTerm>Account information:</PolicyTerm> name,
                            mobile number and email address. For Company
                            Accounts, also the company name, your designation,
                            trade licence and BIN or TIN.
                        </PolicyListItem>
                        <PolicyListItem>
                            <PolicyTerm>Order information:</PolicyTerm> RFQs,
                            Quotations, orders, invoices, and payment and refund
                            details.
                        </PolicyListItem>
                        <PolicyListItem>
                            <PolicyTerm>Delivery information:</PolicyTerm>{' '}
                            delivery address, site access details and the name
                            of the person receiving the goods.
                        </PolicyListItem>
                        <PolicyListItem>
                            <PolicyTerm>
                                Drawings and technical information:
                            </PolicyTerm>{' '}
                            drawings, samples, photos and specifications for
                            Made-to-Order Products.
                        </PolicyListItem>
                        <PolicyListItem>
                            <PolicyTerm>Credit information:</PolicyTerm> bank
                            details, financial documents and payment history for
                            credit applications.
                        </PolicyListItem>
                        <PolicyListItem>
                            <PolicyTerm>Communications:</PolicyTerm> emails,
                            messages and calls with our team. If a call is
                            recorded, you will be told at the start.
                        </PolicyListItem>
                    </PolicyList>

                    <PolicySubheading>
                        2.2 Information We Collect Automatically
                    </PolicySubheading>
                    <p>
                        When you use our website, we collect your IP address,
                        device and browser type and the pages you visit, using
                        cookies (Section 6).
                    </p>

                    <PolicySubheading>
                        2.3 Information from Third Parties
                    </PolicySubheading>
                    <p>
                        Payment providers tell us whether a payment was
                        successful, and delivery partners tell us when an order
                        is delivered.
                    </p>
                    <p>
                        We do not collect health, biometric, religious or
                        political information. We ask for NID or passport
                        details only when needed, for example to verify an
                        authorised person, and only with your consent.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>২। তথ্য সংগ্রহ</h3>

                        <h4 className={banglaSubheadingClass}>
                            ২.১ আপনার দেওয়া তথ্য
                        </h4>
                        <PolicyList>
                            <PolicyListItem>
                                <PolicyTerm>অ্যাকাউন্টের তথ্য:</PolicyTerm> নাম,
                                মোবাইল নম্বর ও ইমেইল ঠিকানা। কোম্পানি
                                অ্যাকাউন্টের ক্ষেত্রে কোম্পানির নাম, আপনার পদবি,
                                ট্রেড লাইসেন্স এবং BIN বা TIN।
                            </PolicyListItem>
                            <PolicyListItem>
                                <PolicyTerm>অর্ডারের তথ্য:</PolicyTerm> কোটেশন
                                অনুরোধ (RFQ), কোটেশন, অর্ডার, বিল এবং মূল্য
                                পরিশোধ ও রিফান্ডের তথ্য।
                            </PolicyListItem>
                            <PolicyListItem>
                                <PolicyTerm>ডেলিভারির তথ্য:</PolicyTerm>{' '}
                                ডেলিভারির ঠিকানা, কর্মস্থলে প্রবেশের তথ্য এবং
                                পণ্য গ্রহণকারীর নাম।
                            </PolicyListItem>
                            <PolicyListItem>
                                <PolicyTerm>ড্রয়িং ও কারিগরি তথ্য:</PolicyTerm>{' '}
                                অর্ডার অনুযায়ী তৈরি পণ্যের ড্রয়িং, নমুনা, ছবি
                                ও স্পেসিফিকেশন।
                            </PolicyListItem>
                            <PolicyListItem>
                                <PolicyTerm>ক্রেডিট-সংক্রান্ত তথ্য:</PolicyTerm>{' '}
                                ক্রেডিট আবেদনের জন্য ব্যাংকের তথ্য, আর্থিক
                                কাগজপত্র ও লেনদেনের ইতিহাস।
                            </PolicyListItem>
                            <PolicyListItem>
                                <PolicyTerm>যোগাযোগ:</PolicyTerm> আমাদের দলের
                                সঙ্গে ইমেইল, বার্তা ও ফোনালাপ। কোনো ফোনালাপ
                                রেকর্ড করা হলে, শুরুতেই আপনাকে জানানো হবে।
                            </PolicyListItem>
                        </PolicyList>

                        <h4 className={banglaSubheadingClass}>
                            ২.২ স্বয়ংক্রিয়ভাবে সংগৃহীত তথ্য
                        </h4>
                        <p>
                            আপনি আমাদের ওয়েবসাইট ব্যবহার করলে কুকিজের মাধ্যমে
                            (ধারা ৬) আমরা আপনার IP ঠিকানা, ডিভাইস ও ব্রাউজারের
                            ধরন এবং আপনি যেসব পাতা দেখেন তা সংগ্রহ করি।
                        </p>

                        <h4 className={banglaSubheadingClass}>
                            ২.৩ তৃতীয় পক্ষের কাছ থেকে পাওয়া তথ্য
                        </h4>
                        <p>
                            মূল্য পরিশোধ সেবাদাতারা আমাদের জানায় মূল্য পরিশোধ
                            সফল হয়েছে কি না, এবং ডেলিভারি সংস্থাগুলো জানায়
                            অর্ডার কখন ডেলিভারি হয়েছে।
                        </p>
                        <p>
                            আমরা স্বাস্থ্য, বায়োমেট্রিক, ধর্মীয় বা রাজনৈতিক
                            তথ্য সংগ্রহ করি না। শুধু প্রয়োজন হলে, যেমন কোনো
                            অনুমোদিত ব্যক্তির পরিচয় যাচাইয়ের জন্য, এবং কেবল
                            আপনার সম্মতি নিয়ে আমরা জাতীয় পরিচয়পত্র (NID) বা
                            পাসপোর্টের তথ্য চাই।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'how-we-use-information',
            title: '3. How We Use Your Information',
            content: (
                <>
                    <PolicyList>
                        <PolicyListItem>
                            To review and approve your account.
                        </PolicyListItem>
                        <PolicyListItem>
                            To prepare Quotations, confirm orders and arrange
                            delivery.
                        </PolicyListItem>
                        <PolicyListItem>
                            To process payments, refunds and credit.
                        </PolicyListItem>
                        <PolicyListItem>
                            To handle returns, warranty claims and complaints.
                        </PolicyListItem>
                        <PolicyListItem>
                            To send product safety notices and recalls.
                        </PolicyListItem>
                        <PolicyListItem>
                            To prevent fraud and meet legal requirements.
                        </PolicyListItem>
                        <PolicyListItem>
                            To improve our website and services.
                        </PolicyListItem>
                        <PolicyListItem>
                            To send offers and news, only if you agree.
                        </PolicyListItem>
                    </PolicyList>
                    <p>
                        We process your data with your consent, to carry out
                        your order, to meet a legal duty, or as otherwise
                        allowed by law. Account approvals, order confirmations
                        and credit limits are decided by our team, not by
                        automated systems alone.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>৩। তথ্যের ব্যবহার</h3>
                        <PolicyList>
                            <PolicyListItem>
                                আপনার অ্যাকাউন্ট যাচাই ও অনুমোদন করতে।
                            </PolicyListItem>
                            <PolicyListItem>
                                কোটেশন তৈরি, অর্ডার নিশ্চিত ও ডেলিভারির ব্যবস্থা
                                করতে।
                            </PolicyListItem>
                            <PolicyListItem>
                                মূল্য পরিশোধ, রিফান্ড ও ক্রেডিট প্রক্রিয়া করতে।
                            </PolicyListItem>
                            <PolicyListItem>
                                রিটার্ন, ওয়ারেন্টি দাবি ও অভিযোগ নিষ্পত্তি
                                করতে।
                            </PolicyListItem>
                            <PolicyListItem>
                                পণ্যের নিরাপত্তা-সংক্রান্ত নোটিশ ও ত্রুটিপূর্ণ
                                পণ্য ফেরত নেওয়ার (রিকল) ঘোষণা পাঠাতে।
                            </PolicyListItem>
                            <PolicyListItem>
                                প্রতারণা প্রতিরোধ ও আইনগত বাধ্যবাধকতা পূরণ করতে।
                            </PolicyListItem>
                            <PolicyListItem>
                                আমাদের ওয়েবসাইট ও সেবার মান উন্নত করতে।
                            </PolicyListItem>
                            <PolicyListItem>
                                আপনি সম্মতি দিলে, অফার ও খবর পাঠাতে।
                            </PolicyListItem>
                        </PolicyList>
                        <p>
                            আমরা আপনার সম্মতিতে, আপনার অর্ডার সম্পন্ন করতে,
                            আইনগত দায়িত্ব পালনে, অথবা আইনে অনুমোদিত অন্য কোনো
                            কারণে আপনার তথ্য প্রক্রিয়া করি। অ্যাকাউন্ট অনুমোদন,
                            অর্ডার নিশ্চিতকরণ ও ক্রেডিট সীমার সিদ্ধান্ত আমাদের
                            দল নেয়, শুধু স্বয়ংক্রিয় ব্যবস্থার মাধ্যমে নয়।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'drawings-and-technical-information',
            title: '4. Drawings and Technical Information',
            content: (
                <>
                    <PolicyList>
                        <PolicyListItem>
                            Your drawings and technical information are used
                            only to quote for, make, inspect and supply your
                            order.
                        </PolicyListItem>
                        <PolicyListItem>
                            They are shared only with the supplier making your
                            part, under a duty of confidentiality, and are never
                            used for anyone else.
                        </PolicyListItem>
                        <PolicyListItem>
                            We keep them for 2 years after your last order so
                            that repeat orders are easy. You may ask us to
                            delete or return them at any time, unless they are
                            needed for an open order or warranty claim.
                        </PolicyListItem>
                    </PolicyList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৪। ড্রয়িং ও কারিগরি তথ্য
                        </h3>
                        <PolicyList>
                            <PolicyListItem>
                                আপনার ড্রয়িং ও কারিগরি তথ্য শুধু আপনার অর্ডারের
                                কোটেশন তৈরি, উৎপাদন, পরিদর্শন ও সরবরাহের জন্য
                                ব্যবহার করা হয়।
                            </PolicyListItem>
                            <PolicyListItem>
                                এগুলো শুধু আপনার যন্ত্রাংশ তৈরিকারী সরবরাহকারীকে
                                গোপনীয়তার বাধ্যবাধকতাসহ দেওয়া হয় এবং অন্য
                                কারও জন্য কখনো ব্যবহার করা হয় না।
                            </PolicyListItem>
                            <PolicyListItem>
                                একই অর্ডার আবার দেওয়া সহজ করতে, আপনার সর্বশেষ
                                অর্ডারের পর ২ বছর আমরা এগুলো সংরক্ষণ করি। কোনো
                                চলমান অর্ডার বা ওয়ারেন্টি দাবির জন্য প্রয়োজন
                                না হলে, আপনি যে কোনো সময় এগুলো মুছে ফেলতে বা
                                ফেরত দিতে বলতে পারেন।
                            </PolicyListItem>
                        </PolicyList>
                    </div>
                </>
            ),
        },
        {
            id: 'sharing',
            title: '5. How We Share Your Information',
            content: (
                <>
                    <p>
                        We never sell or rent your personal data. We share only
                        what is needed with:
                    </p>
                    <PolicyList>
                        <PolicyListItem>
                            <PolicyTerm>suppliers:</PolicyTerm> product and
                            specification details only, never your name, phone
                            number or email address;
                        </PolicyListItem>
                        <PolicyListItem>
                            <PolicyTerm>delivery partners:</PolicyTerm> your
                            name, phone number and delivery address;
                        </PolicyListItem>
                        <PolicyListItem>
                            <PolicyTerm>payment providers:</PolicyTerm>{' '}
                            SSLCommerz, banks and mobile banking providers, to
                            process payments and refunds;
                        </PolicyListItem>
                        <PolicyListItem>
                            <PolicyTerm>technology providers:</PolicyTerm> for
                            website hosting, email and SMS;
                        </PolicyListItem>
                        <PolicyListItem>
                            <PolicyTerm>
                                manufacturers and service centres:
                            </PolicyTerm>{' '}
                            for warranty claims and to check whether a part is
                            genuine;
                        </PolicyListItem>
                        <PolicyListItem>
                            <PolicyTerm>authorities:</PolicyTerm> when the law
                            requires it, for example for registered products
                            such as boilers.
                        </PolicyListItem>
                    </PolicyList>
                    <p>
                        Anyone who handles data for us must keep it confidential
                        and use it only for the purpose we give.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৫। তৃতীয় পক্ষের কাছে তথ্য প্রকাশ
                        </h3>
                        <p>
                            আমরা কখনো আপনার ব্যক্তিগত তথ্য বিক্রি বা ভাড়া দিই
                            না। শুধু প্রয়োজনীয় তথ্য নিচের পক্ষগুলোর সঙ্গে ভাগ
                            করি:
                        </p>
                        <PolicyList>
                            <PolicyListItem>
                                <PolicyTerm>সরবরাহকারী:</PolicyTerm> শুধু পণ্য ও
                                স্পেসিফিকেশনের তথ্য; আপনার নাম, ফোন নম্বর বা
                                ইমেইল ঠিকানা কখনো নয়;
                            </PolicyListItem>
                            <PolicyListItem>
                                <PolicyTerm>ডেলিভারি সংস্থা:</PolicyTerm> আপনার
                                নাম, ফোন নম্বর ও ডেলিভারির ঠিকানা;
                            </PolicyListItem>
                            <PolicyListItem>
                                <PolicyTerm>মূল্য পরিশোধ সেবাদাতা:</PolicyTerm>{' '}
                                মূল্য পরিশোধ ও রিফান্ড প্রক্রিয়ার জন্য
                                SSLCommerz, ব্যাংক ও মোবাইল ব্যাংকিং সেবাদাতা;
                            </PolicyListItem>
                            <PolicyListItem>
                                <PolicyTerm>প্রযুক্তি সেবাদাতা:</PolicyTerm>{' '}
                                ওয়েবসাইট হোস্টিং, ইমেইল ও SMS সেবার জন্য;
                            </PolicyListItem>
                            <PolicyListItem>
                                <PolicyTerm>
                                    প্রস্তুতকারক ও সার্ভিস সেন্টার:
                                </PolicyTerm>{' '}
                                ওয়ারেন্টি দাবি এবং কোনো যন্ত্রাংশ আসল কি না
                                যাচাইয়ের জন্য;
                            </PolicyListItem>
                            <PolicyListItem>
                                <PolicyTerm>কর্তৃপক্ষ:</PolicyTerm> আইন অনুযায়ী
                                প্রয়োজন হলে, যেমন বয়লারের মতো নিবন্ধনযোগ্য
                                পণ্যের ক্ষেত্রে।
                            </PolicyListItem>
                        </PolicyList>
                        <p>
                            আমাদের পক্ষে যারা তথ্য নিয়ে কাজ করে, তাদের অবশ্যই
                            তা গোপন রাখতে হবে এবং শুধু আমাদের নির্ধারিত
                            উদ্দেশ্যে ব্যবহার করতে হবে।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'cookies',
            title: '6. Cookies and Similar Technologies',
            content: (
                <>
                    <p>
                        We use essential cookies to keep you signed in, and
                        analytics cookies (Google Analytics) to understand how
                        our website is used. With your consent, we also use
                        advertising cookies (Meta Pixel [and Google Ads, if
                        used]). You can accept or reject non-essential cookies
                        through the cookie banner or your browser settings.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৬। কুকিজ ও অনুরূপ প্রযুক্তি
                        </h3>
                        <p>
                            আপনাকে লগইন অবস্থায় রাখতে আমরা অত্যাবশ্যক কুকিজ এবং
                            আমাদের ওয়েবসাইট কীভাবে ব্যবহার হয় তা বুঝতে
                            বিশ্লেষণমূলক কুকিজ (Google Analytics) ব্যবহার করি।
                            আপনার সম্মতি নিয়ে আমরা বিজ্ঞাপন-সংক্রান্ত কুকিজও
                            (Meta Pixel [এবং Google Ads, যদি ব্যবহার করা হয়])
                            ব্যবহার করি। কুকি ব্যানার বা আপনার ব্রাউজারের সেটিংস
                            থেকে আপনি অত্যাবশ্যক নয় এমন কুকিজ গ্রহণ বা
                            প্রত্যাখ্যান করতে পারেন।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'storage-and-transfers',
            title: '7. Where We Store and Transfer Your Information',
            content: (
                <>
                    <PolicyList>
                        <PolicyListItem>
                            Your data is stored on [secure servers in Bangladesh
                            (name of hosting provider)].
                        </PolicyListItem>
                        <PolicyListItem>
                            Some services we use, such as Google (email and
                            analytics) and WhatsApp, are based outside
                            Bangladesh, so messages sent through them may be
                            processed outside the country. We use them only as
                            permitted by law.
                        </PolicyListItem>
                        <PolicyListItem>
                            Please upload identity documents and drawings
                            through your account rather than sending them by
                            email or WhatsApp.
                        </PolicyListItem>
                    </PolicyList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৭। তথ্য সংরক্ষণের স্থান ও দেশের বাইরে স্থানান্তর
                        </h3>
                        <PolicyList>
                            <PolicyListItem>
                                আপনার তথ্য [বাংলাদেশে অবস্থিত নিরাপদ সার্ভারে
                                (হোস্টিং সেবাদাতার নাম)] সংরক্ষণ করা হয়।
                            </PolicyListItem>
                            <PolicyListItem>
                                আমাদের ব্যবহৃত কিছু সেবা, যেমন Google (ইমেইল ও
                                বিশ্লেষণ) এবং হোয়াটসঅ্যাপ, বাংলাদেশের বাইরে
                                অবস্থিত, তাই এগুলোর মাধ্যমে পাঠানো বার্তা দেশের
                                বাইরে প্রক্রিয়া হতে পারে। আমরা শুধু আইনে
                                অনুমোদিত উপায়ে এগুলো ব্যবহার করি।
                            </PolicyListItem>
                        </PolicyList>
                    </div>
                </>
            ),
        },
        {
            id: 'security',
            title: '8. How We Protect Your Information',
            content: (
                <>
                    <PolicyList>
                        <PolicyListItem>
                            We protect your data with encrypted connections,
                            restricted staff access and regular backups.
                        </PolicyListItem>
                        <PolicyListItem>
                            We do not store full card details, and we will never
                            ask for your PIN, OTP or card password.
                        </PolicyListItem>
                        <PolicyListItem>
                            If a data breach puts your information at risk, we
                            will inform you promptly and report it to the
                            authorities where required.
                        </PolicyListItem>
                    </PolicyList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৮। তথ্যের নিরাপত্তা
                        </h3>
                        <PolicyList>
                            <PolicyListItem>
                                সুরক্ষিত (এনক্রিপ্টেড) সংযোগ, কর্মীদের সীমিত
                                প্রবেশাধিকার এবং নিয়মিত ব্যাকআপের মাধ্যমে আমরা
                                আপনার তথ্য সুরক্ষিত রাখি।
                            </PolicyListItem>
                            <PolicyListItem>
                                আমরা কার্ডের সম্পূর্ণ তথ্য সংরক্ষণ করি না, এবং
                                কখনো আপনার PIN, OTP বা কার্ডের পাসওয়ার্ড চাইব
                                না।
                            </PolicyListItem>
                            <PolicyListItem>
                                কোনো তথ্য ফাঁসের কারণে আপনার তথ্য ঝুঁকিতে পড়লে,
                                আমরা দ্রুত আপনাকে জানাব এবং প্রয়োজন অনুযায়ী
                                কর্তৃপক্ষকে অবহিত করব।
                            </PolicyListItem>
                        </PolicyList>
                    </div>
                </>
            ),
        },
        {
            id: 'retention',
            title: '9. How Long We Keep Your Information',
            content: (
                <>
                    <div className={tableWrapperClass}>
                        <table className={tableClass}>
                            <thead className={tableHeadClass}>
                                <tr>
                                    <th
                                        scope="col"
                                        className={`${tableHeadCellClass} w-2/5`}
                                    >
                                        Type of data
                                    </th>
                                    <th
                                        scope="col"
                                        className={tableHeadCellClass}
                                    >
                                        Kept for
                                    </th>
                                </tr>
                            </thead>
                            <tbody className={tableBodyClass}>
                                {RETENTION_ROWS_EN.map(([data, keptFor]) => (
                                    <tr key={data} className={tableRowClass}>
                                        <th
                                            scope="row"
                                            className={tableRowHeadClass}
                                        >
                                            {data}
                                        </th>
                                        <td className={tableCellClass}>
                                            {keptFor}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p>
                        When data is no longer needed, we delete it or make it
                        anonymous.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৯। তথ্য সংরক্ষণের মেয়াদ
                        </h3>
                        <div className={tableWrapperClass}>
                            <table className={tableClass}>
                                <thead className={tableHeadClass}>
                                    <tr>
                                        <th
                                            scope="col"
                                            className={`${tableHeadCellClass} w-2/5`}
                                        >
                                            তথ্যের ধরন
                                        </th>
                                        <th
                                            scope="col"
                                            className={tableHeadCellClass}
                                        >
                                            যতদিন রাখা হয়
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className={tableBodyClass}>
                                    {RETENTION_ROWS_BN.map(
                                        ([data, keptFor]) => (
                                            <tr
                                                key={data}
                                                className={tableRowClass}
                                            >
                                                <th
                                                    scope="row"
                                                    className={
                                                        tableRowHeadClass
                                                    }
                                                >
                                                    {data}
                                                </th>
                                                <td className={tableCellClass}>
                                                    {keptFor}
                                                </td>
                                            </tr>
                                        ),
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <p>
                            প্রয়োজন শেষ হলে আমরা তথ্য মুছে ফেলি, অথবা এমনভাবে
                            পরিবর্তন করি যাতে কাউকে শনাক্ত করা না যায়।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'your-rights',
            title: '10. Your Rights',
            content: (
                <>
                    <p>You may ask us to:</p>
                    <PolicyList>
                        <PolicyListItem>
                            show you the personal data we hold about you;
                        </PolicyListItem>
                        <PolicyListItem>correct or update it;</PolicyListItem>
                        <PolicyListItem>
                            delete it, unless we must keep it by law;
                        </PolicyListItem>
                        <PolicyListItem>
                            stop sending you marketing messages;
                        </PolicyListItem>
                        <PolicyListItem>
                            withdraw your consent at any time.
                        </PolicyListItem>
                    </PolicyList>
                    <p>
                        To make a request, contact our Privacy Officer. We will
                        reply within 15 working days.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>১০। আপনার অধিকার</h3>
                        <p>আপনি আমাদের কাছে নিচের অনুরোধগুলো করতে পারেন:</p>
                        <PolicyList>
                            <PolicyListItem>
                                আপনার সম্পর্কে আমাদের কাছে থাকা ব্যক্তিগত তথ্য
                                দেখা;
                            </PolicyListItem>
                            <PolicyListItem>
                                তথ্য সংশোধন বা হালনাগাদ করা;
                            </PolicyListItem>
                            <PolicyListItem>
                                তথ্য মুছে ফেলা, যদি না আইন অনুযায়ী আমাদের তা
                                রাখতে হয়;
                            </PolicyListItem>
                            <PolicyListItem>
                                বিপণন বার্তা পাঠানো বন্ধ করা;
                            </PolicyListItem>
                            <PolicyListItem>
                                যে কোনো সময় আপনার সম্মতি প্রত্যাহার করা।
                            </PolicyListItem>
                        </PolicyList>
                        <p>
                            অনুরোধ করতে আমাদের গোপনীয়তা কর্মকর্তার সঙ্গে
                            যোগাযোগ করুন। আমরা ১৫ কর্মদিবসের মধ্যে উত্তর দেব।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'marketing',
            title: '11. Marketing Communications',
            content: (
                <>
                    <p>
                        We send offers and news only if you agree. You can
                        unsubscribe at any time. We will still send messages you
                        need, such as order updates, invoices and safety
                        notices.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>১১। বিপণন বার্তা</h3>
                        <p>
                            আপনি সম্মতি দিলেই কেবল আমরা অফার ও খবর পাঠাই। আপনি
                            যে কোনো সময় এগুলো পাওয়া বন্ধ করতে পারেন। তবে
                            অর্ডারের হালনাগাদ তথ্য, বিল ও নিরাপত্তা নোটিশের মতো
                            প্রয়োজনীয় বার্তা আমরা পাঠাতে থাকব।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'children',
            title: "12. Children's Privacy",
            content: (
                <>
                    <p>
                        Our services are for people aged 18 and over. We do not
                        knowingly collect children's personal data.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১২। শিশুদের গোপনীয়তা
                        </h3>
                        <p>
                            আমাদের সেবা ১৮ বছর ও তার বেশি বয়সীদের জন্য। আমরা
                            জেনেশুনে শিশুদের ব্যক্তিগত তথ্য সংগ্রহ করি না।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'changes',
            title: '13. Changes to This Policy',
            content: (
                <>
                    <p>
                        We may update this policy from time to time. The latest
                        version is always posted on this page, and we will
                        notify registered users of significant changes.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১৩। এই নীতির পরিবর্তন
                        </h3>
                        <p>
                            আমরা সময়ে সময়ে এই নীতি হালনাগাদ করতে পারি। সর্বশেষ
                            সংস্করণ সবসময় এই পাতায় প্রকাশ করা থাকে, এবং
                            গুরুত্বপূর্ণ পরিবর্তন হলে আমরা নিবন্ধিত
                            ব্যবহারকারীদের জানাব।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'contact',
            title: '14. Contact Us',
            content: (
                <>
                    <address className="not-italic">
                        <PolicyTerm>website</PolicyTerm>
                        <br />
                        Holding 373/374, Road 14, Tejgaon Industrial Area,
                        Dhaka, Bangladesh
                        <br />
                        Privacy Officer: [name and designation]
                        <br />
                        Phone: +880 1749 660750
                        <br />
                        Email: [
                        <PolicyEmailLink email={CONTACT_EMAIL}>
                            {CONTACT_EMAIL}
                        </PolicyEmailLink>
                        ]
                        <br />
                        Business hours: Saturday to Thursday, 9:00 AM to 6:00 PM
                    </address>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>১৪। যোগাযোগ</h3>
                        <address className="not-italic">
                            <PolicyTerm>website</PolicyTerm>
                            <br />
                            হোল্ডিং ৩৭৩/৩৭৪, রোড ১৪, তেজগাঁও শিল্প এলাকা, ঢাকা,
                            বাংলাদেশ
                            <br />
                            গোপনীয়তা কর্মকর্তা: [নাম ও পদবি]
                            <br />
                            ফোন: +880 1749 660750
                            <br />
                            ইমেইল: [
                            <PolicyEmailLink email={CONTACT_EMAIL}>
                                {CONTACT_EMAIL}
                            </PolicyEmailLink>
                            ]
                            <br />
                            অফিস সময়: শনিবার থেকে বৃহস্পতিবার, সকাল ৯টা থেকে
                            সন্ধ্যা ৬টা
                        </address>
                    </div>
                </>
            ),
        },
    ];

    return {
        lastUpdated: LAST_UPDATED,
        sections,
    };
}
