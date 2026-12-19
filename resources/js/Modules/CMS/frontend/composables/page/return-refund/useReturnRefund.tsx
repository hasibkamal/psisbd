import { usePage } from '@inertiajs/react';

import {
    RefundEmailLink,
    RefundLink,
    RefundList,
    RefundListItem,
    RefundSubheading,
    RefundTerm,
} from '@/Modules/CMS/frontend/components/page/return-refund/ReturnRefundText';
import type {
    ReturnRefund,
    ReturnRefundConfigurationProps,
    ReturnRefundSection,
} from '@/Modules/CMS/frontend/types/page/return-refund/return-refund';
import cms from '@/routes/cms';

const LAST_UPDATED = {
    label: '30 November 2026',
    dateTime: '2026-11-30',
};

const CONTACT_EMAIL = 'info@website.com';

/** Sections of the terms and conditions this policy refers to. */
const TERMS_URL = cms.termsConditions.index.url();
const TERMS_DEFINITIONS_URL = `${TERMS_URL}#definitions`;
const TERMS_MADE_TO_ORDER_URL = `${TERMS_URL}#made-to-order-products`;
const TERMS_COMPLAINTS_URL = `${TERMS_URL}#complaints-and-dispute-resolution`;

/** The Bangla text that follows each section's English text. */
const banglaBlockClass =
    'space-y-4 border-t border-dashed border-gray-200 pt-6';
const banglaTitleClass = 'text-base font-semibold text-gray-900 sm:text-lg';
const banglaSubheadingClass =
    'pt-2 text-sm font-semibold text-gray-900 sm:text-[15px]';

/** "Section 9.2" style cross-references; they open the referenced section. */
const crossReferenceClass =
    'font-medium text-primary-600 underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary-700 hover:decoration-primary';

/** The numbered return steps; the number is part of the text, as in the source. */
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

interface PolicyTable {
    headings: [string, string];
    /** Second column's heading, shown before each value once rows stack. */
    label: string;
    rows: [string, string][];
}

const TIME_LIMITS_EN: PolicyTable = {
    headings: ['Reason for return', 'Report within'],
    label: 'Report within:',
    rows: [
        [
            'Visible damage, wrong item, missing item or short quantity',
            '48 hours of delivery',
        ],
        [
            'Machinery or bulk goods damaged in transit',
            'At unloading (noted on the delivery challan), or within 24 hours',
        ],
        ['Faulty product', '7 days of delivery'],
        [
            'Hidden defects, such as cracks in a casting found during machining or damage inside a sealed machine crate',
            '30 days of delivery',
        ],
        ['Change of mind (unused standard stock items)', '7 days of delivery'],
    ],
};

const TIME_LIMITS_BN: PolicyTable = {
    headings: ['রিটার্নের কারণ', 'যে সময়ের মধ্যে জানাতে হবে'],
    label: 'যে সময়ের মধ্যে জানাতে হবে:',
    rows: [
        [
            'দৃশ্যমান ক্ষতি, ভুল পণ্য, অনুপস্থিত পণ্য বা পরিমাণে কম',
            'ডেলিভারির ৪৮ ঘণ্টার মধ্যে',
        ],
        [
            'পরিবহনে ক্ষতিগ্রস্ত যন্ত্রপাতি বা বড় পরিমাণের পণ্য',
            'মাল নামানোর সময় (ডেলিভারি চালানে লিখে), অথবা ২৪ ঘণ্টার মধ্যে',
        ],
        ['ত্রুটিপূর্ণ পণ্য', 'ডেলিভারির ৭ দিনের মধ্যে'],
        [
            'লুকানো ত্রুটি, যেমন মেশিনিংয়ের সময় ঢালাই পণ্যে ফাটল ধরা পড়া বা সিলযুক্ত কাঠের বাক্সে (ক্রেট) থাকা মেশিনের ভেতরের ক্ষতি',
            'ডেলিভারির ৩০ দিনের মধ্যে',
        ],
        [
            'মত পরিবর্তন (অব্যবহৃত সাধারণ মজুদের পণ্য)',
            'ডেলিভারির ৭ দিনের মধ্যে',
        ],
    ],
};

const REFUND_METHODS_EN: PolicyTable = {
    headings: ['Payment method', 'Refund to'],
    label: 'Refund to:',
    rows: [
        [
            'Card, mobile wallet or internet banking (SSLCommerz)',
            'The same card or account',
        ],
        ['bKash, Nagad or Rocket', 'The same wallet'],
        [
            'Cash or Cash on Delivery',
            'A bKash, Nagad, Rocket or bank account in your name',
        ],
        ['Bank transfer or cheque', 'A bank account in your name'],
        [
            'Credit facility',
            "A credit note (Mushak-6.7) against your company's account",
        ],
    ],
};

const REFUND_METHODS_BN: PolicyTable = {
    headings: ['মূল্য পরিশোধের মাধ্যম', 'রিফান্ড যেখানে যাবে'],
    label: 'রিফান্ড যেখানে যাবে:',
    rows: [
        [
            'কার্ড, মোবাইল ওয়ালেট বা ইন্টারনেট ব্যাংকিং (SSLCommerz)',
            'একই কার্ড বা অ্যাকাউন্টে',
        ],
        ['বিকাশ, নগদ বা রকেট', 'একই ওয়ালেটে'],
        [
            'ক্যাশ বা ক্যাশ অন ডেলিভারি',
            'আপনার নামে থাকা বিকাশ, নগদ, রকেট বা ব্যাংক অ্যাকাউন্টে',
        ],
        ['ব্যাংক ট্রান্সফার বা চেক', 'আপনার নামে থাকা ব্যাংক অ্যাকাউন্টে'],
        ['ক্রেডিট সুবিধা', 'আপনার কোম্পানির হিসাবে ক্রেডিট নোট (মূসক-৬.৭)'],
    ],
};

const REFUND_TIMES_EN: PolicyTable = {
    headings: ['Situation', 'Refund within'],
    label: 'Refund within:',
    rows: [
        ['Advance paid but the order was not delivered', '10 days'],
        ['We cannot supply the product', '72 hours after we inform you'],
        [
            'You cancel before dispatch (paid online or by mobile banking)',
            '3 days',
        ],
        ['You cancel before dispatch (other payment methods)', '10 days'],
        ['Approved return', '7 days after we receive and check the product'],
    ],
};

const REFUND_TIMES_BN: PolicyTable = {
    headings: ['পরিস্থিতি', 'যে সময়ের মধ্যে রিফান্ড'],
    label: 'যে সময়ের মধ্যে রিফান্ড:',
    rows: [
        ['অগ্রিম পরিশোধ করা হয়েছে কিন্তু অর্ডার ডেলিভারি হয়নি', '১০ দিন'],
        ['আমরা পণ্য সরবরাহ করতে পারছি না', 'আপনাকে জানানোর পর ৭২ ঘণ্টা'],
        [
            'পণ্য পাঠানোর আগে আপনি বাতিল করেছেন (অনলাইনে বা মোবাইল ব্যাংকিংয়ে পরিশোধিত)',
            '৩ দিন',
        ],
        [
            'পণ্য পাঠানোর আগে আপনি বাতিল করেছেন (অন্যান্য মাধ্যমে পরিশোধিত)',
            '১০ দিন',
        ],
        ['অনুমোদিত রিটার্ন', 'পণ্য পেয়ে যাচাইয়ের পর ৭ দিন'],
    ],
};

/** A two-column policy table; the first column heads each row. */
function renderTable({ headings, label, rows }: PolicyTable) {
    return (
        <div className={tableWrapperClass}>
            <table className={tableClass}>
                <thead className={tableHeadClass}>
                    <tr>
                        <th scope="col" className={tableHeadCellClass}>
                            {headings[0]}
                        </th>
                        <th scope="col" className={tableHeadCellClass}>
                            {headings[1]}
                        </th>
                    </tr>
                </thead>
                <tbody className={tableBodyClass}>
                    {rows.map(([heading, value]) => (
                        <tr key={heading} className={tableRowClass}>
                            <th scope="row" className={tableRowHeadClass}>
                                {heading}
                            </th>
                            <td
                                data-label={label}
                                className={labelledTableCellClass}
                            >
                                {value}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

/**
 * Return and refund policy sections: static copy from the company's return
 * and refund policy document, each section in English followed by its Bangla
 * version.
 */
export function useReturnRefund(): ReturnRefund {
    // Only the header's summary line uses the site name, as it did before.
    const { configuration } = usePage<ReturnRefundConfigurationProps>().props;
    const siteName = configuration?.configuration.name ?? 'Website';

    const sections: ReturnRefundSection[] = [
        {
            id: 'introduction',
            title: '1. Introduction',
            content: (
                <>
                    <p>
                        We want every part, tool and machine you buy from
                        website to be right. If there is a problem, we will
                        replace, repair or refund it. This policy applies to all
                        orders confirmed by website and delivered within
                        Bangladesh, whether the product came from our stock or
                        from an approved supplier. All returns are handled by
                        website.
                    </p>
                    <p>
                        This policy is in addition to your rights under the laws
                        of Bangladesh. Capitalised terms have the meanings given
                        in our{' '}
                        <RefundLink href={TERMS_DEFINITIONS_URL}>
                            Terms &amp; Conditions
                        </RefundLink>
                        . If the Bangla and English versions differ, the Bangla
                        version applies.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>১। ভূমিকা</h3>
                        <p>
                            website থেকে কেনা প্রতিটি যন্ত্রাংশ, সরঞ্জাম ও মেশিন
                            যেন সঠিক হয়, আমরা সেটাই চাই। কোনো সমস্যা হলে আমরা
                            তা প্রতিস্থাপন, মেরামত বা রিফান্ড করব। website
                            কর্তৃক নিশ্চিত করা এবং বাংলাদেশের ভেতরে ডেলিভারি
                            দেওয়া সব অর্ডারে এই নীতি প্রযোজ্য, পণ্যটি আমাদের
                            মজুদ থেকে আসুক বা কোনো অনুমোদিত সরবরাহকারীর কাছ
                            থেকে। সব রিটার্ন website নিজেই পরিচালনা করে।
                        </p>
                        <p>
                            এই নীতি বাংলাদেশের আইনে আপনার অধিকারের অতিরিক্ত। এই
                            নীতিতে ব্যবহৃত সংজ্ঞায়িত শব্দগুলোর (যেমন ভোক্তা,
                            ব্যবসায়িক ক্রেতা, অর্ডার অনুযায়ী তৈরি পণ্য) অর্থ
                            আমাদের{' '}
                            <RefundLink href={TERMS_DEFINITIONS_URL}>
                                শর্তাবলি
                            </RefundLink>
                            তে দেওয়া আছে। বাংলা ও ইংরেজি সংস্করণের মধ্যে কোনো
                            পার্থক্য থাকলে বাংলা সংস্করণ প্রযোজ্য হবে।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'return-eligibility',
            title: '2. Return Eligibility',
            content: (
                <>
                    <p>You may return a product if it:</p>
                    <RefundList>
                        <RefundListItem>arrived damaged;</RefundListItem>
                        <RefundListItem>
                            is faulty or does not work properly;
                        </RefundListItem>
                        <RefundListItem>
                            is not what you ordered, such as the wrong part
                            number, size, rating or material grade;
                        </RefundListItem>
                        <RefundListItem>
                            is short in quantity, weight or length, or is
                            missing parts or accessories;
                        </RefundListItem>
                        <RefundListItem>
                            does not match its description, its label (Genuine,
                            Compatible, Reconditioned or Used) or the approved
                            drawing.
                        </RefundListItem>
                    </RefundList>
                    <p>
                        You may also return unused standard stock items if you
                        change your mind, within the time limit below.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ২। রিটার্নের যোগ্যতা
                        </h3>
                        <p>আপনি পণ্য ফেরত দিতে পারেন, যদি পণ্যটি:</p>
                        <RefundList>
                            <RefundListItem>
                                ক্ষতিগ্রস্ত অবস্থায় পৌঁছায়;
                            </RefundListItem>
                            <RefundListItem>
                                ত্রুটিপূর্ণ হয় বা ঠিকমতো কাজ না করে;
                            </RefundListItem>
                            <RefundListItem>
                                আপনার অর্ডার করা পণ্য না হয়, যেমন ভুল পার্ট
                                নম্বর, মাপ, রেটিং বা উপাদানের গ্রেড;
                            </RefundListItem>
                            <RefundListItem>
                                পরিমাণ, ওজন বা দৈর্ঘ্যে কম হয়, অথবা কোনো
                                যন্ত্রাংশ বা আনুষাঙ্গিক অনুপস্থিত থাকে;
                            </RefundListItem>
                            <RefundListItem>
                                এর বিবরণ, লেবেল (আসল, বিকল্প, সংস্কারকৃত বা
                                ব্যবহৃত) বা অনুমোদিত ড্রয়িংয়ের সঙ্গে না মেলে।
                            </RefundListItem>
                        </RefundList>
                        <p>
                            মত পরিবর্তন করলে অব্যবহৃত সাধারণ মজুদের পণ্যও নিচের
                            সময়সীমার মধ্যে ফেরত দিতে পারেন।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'return-time-limits',
            title: '3. Return Time Limits',
            content: (
                <>
                    {renderTable(TIME_LIMITS_EN)}
                    <p>
                        After these periods, the product warranty applies. Your
                        legal rights for faulty or misdescribed products remain
                        unaffected.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৩। রিটার্নের সময়সীমা
                        </h3>
                        {renderTable(TIME_LIMITS_BN)}
                        <p>
                            এই সময়ের পরে পণ্যের ওয়ারেন্টি প্রযোজ্য হবে।
                            ত্রুটিপূর্ণ বা ভুল বিবরণের পণ্যের ক্ষেত্রে আপনার
                            আইনগত অধিকার অক্ষুণ্ণ থাকবে।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'return-conditions',
            title: '4. Return Conditions',
            content: (
                <>
                    <RefundList>
                        <RefundListItem>
                            Change-of-mind returns must be unused and in their
                            original packaging, with all accessories, manuals,
                            warranty cards and test certificates.
                        </RefundListItem>
                        <RefundListItem>
                            Please provide your order number or invoice.
                        </RefundListItem>
                        <RefundListItem>
                            For damaged or missing items, please send photos or
                            an unboxing video. This helps us resolve your claim
                            faster.
                        </RefundListItem>
                        <RefundListItem>
                            A faulty product that had to be fitted or run to
                            discover the fault can still be returned.
                        </RefundListItem>
                        <RefundListItem>
                            We record serial and batch numbers before dispatch.
                            If a returned item is not the one we delivered, the
                            return will be refused.
                        </RefundListItem>
                    </RefundList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৪। রিটার্নের শর্তাবলি
                        </h3>
                        <RefundList>
                            <RefundListItem>
                                মত পরিবর্তনের কারণে ফেরত দেওয়া পণ্য অব্যবহৃত
                                এবং মূল প্যাকেটে থাকতে হবে, সঙ্গে সব আনুষাঙ্গিক,
                                ব্যবহার নির্দেশিকা, ওয়ারেন্টি কার্ড ও পরীক্ষার
                                সনদ থাকতে হবে।
                            </RefundListItem>
                            <RefundListItem>
                                আপনার অর্ডার নম্বর বা বিল দিন।
                            </RefundListItem>
                            <RefundListItem>
                                ক্ষতিগ্রস্ত বা অনুপস্থিত পণ্যের ক্ষেত্রে ছবি বা
                                প্যাকেট খোলার ভিডিও পাঠান। এতে আপনার দাবি দ্রুত
                                নিষ্পত্তি করা সহজ হয়।
                            </RefundListItem>
                            <RefundListItem>
                                ত্রুটি ধরার জন্য যে ত্রুটিপূর্ণ পণ্য লাগাতে বা
                                চালাতে হয়েছে, সেটিও ফেরত দেওয়া যাবে।
                            </RefundListItem>
                            <RefundListItem>
                                পণ্য পাঠানোর আগে আমরা সিরিয়াল ও ব্যাচ নম্বর
                                লিখে রাখি। ফেরত দেওয়া পণ্যটি আমাদের ডেলিভারি
                                করা পণ্য না হলে রিটার্ন গ্রহণ করা হবে না।
                            </RefundListItem>
                        </RefundList>
                    </div>
                </>
            ),
        },
        {
            id: 'non-returnable-items',
            title: '5. Non-Returnable Items',
            content: (
                <>
                    <p>
                        The following cannot be returned for a change of mind,
                        but are still covered if they arrive damaged, faulty,
                        wrong or not as described:
                    </p>
                    <RefundList>
                        <RefundListItem>
                            Made-to-Order Products and items imported specially
                            for you;
                        </RefundListItem>
                        <RefundListItem>
                            materials cut to size or length, such as bars,
                            sheets, pipes, cables and belts;
                        </RefundListItem>
                        <RefundListItem>
                            machinery that has been installed, commissioned or
                            used;
                        </RefundListItem>
                        <RefundListItem>
                            parts that have been fitted, machined, welded,
                            drilled or painted;
                        </RefundListItem>
                        <RefundListItem>
                            opened consumables, such as lubricants, adhesives,
                            welding electrodes, cutting discs and filters;
                        </RefundListItem>
                        <RefundListItem>
                            opened personal protective equipment (PPE);
                        </RefundListItem>
                        <RefundListItem>
                            activated software or licences;
                        </RefundListItem>
                        <RefundListItem>
                            items marked "final sale", and Used products sold
                            "as is".
                        </RefundListItem>
                    </RefundList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৫। রিটার্নযোগ্য নয় এমন পণ্য
                        </h3>
                        <p>
                            নিচের পণ্যগুলো মত পরিবর্তনের কারণে ফেরত দেওয়া যায়
                            না, তবে ক্ষতিগ্রস্ত, ত্রুটিপূর্ণ, ভুল বা বিবরণের
                            সঙ্গে না মিললে এগুলোও রিটার্নের আওতায় পড়ে:
                        </p>
                        <RefundList>
                            <RefundListItem>
                                অর্ডার অনুযায়ী তৈরি পণ্য এবং আপনার জন্য
                                বিশেষভাবে আমদানি করা পণ্য;
                            </RefundListItem>
                            <RefundListItem>
                                মাপ বা দৈর্ঘ্য অনুযায়ী কাটা উপকরণ, যেমন রড,
                                পাত, পাইপ, ক্যাবল ও বেল্ট;
                            </RefundListItem>
                            <RefundListItem>
                                স্থাপন করা, চালু করা বা ব্যবহার করা হয়েছে এমন
                                যন্ত্রপাতি;
                            </RefundListItem>
                            <RefundListItem>
                                লাগানো, মেশিনিং, ঝালাই, ছিদ্র বা রং করা হয়েছে
                                এমন যন্ত্রাংশ;
                            </RefundListItem>
                            <RefundListItem>
                                খোলা ব্যবহার্য সামগ্রী, যেমন লুব্রিক্যান্ট, আঠা,
                                ঝালাইয়ের ইলেকট্রোড, কাটিং ডিস্ক ও ফিল্টার;
                            </RefundListItem>
                            <RefundListItem>
                                খোলা ব্যক্তিগত সুরক্ষা সরঞ্জাম (PPE);
                            </RefundListItem>
                            <RefundListItem>
                                চালু (অ্যাক্টিভেট) করা সফটওয়্যার বা লাইসেন্স;
                            </RefundListItem>
                            <RefundListItem>
                                "চূড়ান্ত বিক্রয়" (final sale) চিহ্নিত পণ্য,
                                এবং "যেমন আছে" অবস্থায় বিক্রি করা ব্যবহৃত পণ্য।
                            </RefundListItem>
                        </RefundList>
                    </div>
                </>
            ),
        },
        {
            id: 'product-specific-return-rules',
            title: '6. Product-Specific Return Rules',
            content: (
                <>
                    <RefundList>
                        <RefundListItem>
                            <RefundTerm>Made-to-Order Products:</RefundTerm>{' '}
                            returnable only if faulty or not matching the
                            approved drawing, material grade or tolerance. We
                            will remake or correct the item at our cost, or
                            refund you, whichever you prefer.
                        </RefundListItem>
                        <RefundListItem>
                            <RefundTerm>
                                Machinery and heavy equipment:
                            </RefundTerm>{' '}
                            check the goods at unloading and do not install a
                            damaged unit. Machinery may be returned only with
                            our written return authorisation. We may arrange an
                            inspection by our team or the manufacturer within 5
                            working days. A restocking fee of up to 10% may
                            apply to change-of-mind returns of machinery that is
                            not faulty. We will confirm it in writing first.
                        </RefundListItem>
                        <RefundListItem>
                            <RefundTerm>
                                Reconditioned and Used products:
                            </RefundTerm>{' '}
                            must match the condition stated on the listing. If
                            they do not, you may return them for a full refund
                            or keep them at a fair price reduction.
                        </RefundListItem>
                        <RefundListItem>
                            <RefundTerm>Short weight or length:</RefundTerm>{' '}
                            check the weight slip at delivery. We will check our
                            dispatch records and either send the shortfall or
                            refund its value.
                        </RefundListItem>
                        <RefundListItem>
                            <RefundTerm>
                                Counterfeit or wrongly labelled products:
                            </RefundTerm>{' '}
                            if a product sold as Genuine (OEM) is counterfeit,
                            we will take it back and refund you in full,
                            including delivery charges, with no time limit. We
                            will complete our check within 15 working days.
                        </RefundListItem>
                    </RefundList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৬। নির্দিষ্ট পণ্যের রিটার্ন নিয়মাবলি
                        </h3>
                        <RefundList>
                            <RefundListItem>
                                <RefundTerm>
                                    অর্ডার অনুযায়ী তৈরি পণ্য:
                                </RefundTerm>{' '}
                                শুধু ত্রুটিপূর্ণ হলে বা অনুমোদিত ড্রয়িং,
                                উপাদানের গ্রেড বা টলারেন্সের সঙ্গে না মিললে ফেরত
                                দেওয়া যাবে। আপনার পছন্দ অনুযায়ী আমরা নিজ খরচে
                                পণ্যটি নতুন করে তৈরি বা সংশোধন করে দেব, অথবা
                                রিফান্ড দেব।
                            </RefundListItem>
                            <RefundListItem>
                                <RefundTerm>
                                    যন্ত্রপাতি ও ভারী সরঞ্জাম:
                                </RefundTerm>{' '}
                                মাল নামানোর সময় পণ্য পরীক্ষা করুন এবং
                                ক্ষতিগ্রস্ত যন্ত্র স্থাপন করবেন না। যন্ত্রপাতি
                                শুধু আমাদের লিখিত রিটার্ন অনুমোদন নিয়ে ফেরত
                                দেওয়া যাবে। আমরা ৫ কর্মদিবসের মধ্যে আমাদের দল
                                বা প্রস্তুতকারক দিয়ে পরিদর্শনের ব্যবস্থা করতে
                                পারি। ত্রুটিমুক্ত যন্ত্রপাতি মত পরিবর্তনের কারণে
                                ফেরত দিলে সর্বোচ্চ ১০% পুনঃমজুদ ফি (রিস্টকিং ফি)
                                প্রযোজ্য হতে পারে। এই ফি আমরা আগেই লিখিতভাবে
                                জানাব।
                            </RefundListItem>
                            <RefundListItem>
                                <RefundTerm>
                                    সংস্কারকৃত ও ব্যবহৃত পণ্য:
                                </RefundTerm>{' '}
                                পণ্যের পাতায় উল্লেখিত অবস্থার সঙ্গে মিলতে হবে।
                                না মিললে আপনি পূর্ণ রিফান্ডের জন্য ফেরত দিতে
                                পারেন, অথবা ন্যায্য মূল্যছাড় নিয়ে রেখে দিতে
                                পারেন।
                            </RefundListItem>
                            <RefundListItem>
                                <RefundTerm>ওজন বা দৈর্ঘ্যে কম:</RefundTerm>{' '}
                                ডেলিভারির সময় ওজনের রসিদ মিলিয়ে নিন। আমরা
                                আমাদের পাঠানোর রেকর্ড যাচাই করে ঘাটতির পরিমাণ
                                পাঠাব অথবা তার মূল্য ফেরত দেব।
                            </RefundListItem>
                            <RefundListItem>
                                <RefundTerm>
                                    নকল বা ভুল লেবেলের পণ্য:
                                </RefundTerm>{' '}
                                আসল (OEM) হিসেবে বিক্রি করা কোনো পণ্য নকল হলে,
                                কোনো সময়সীমা ছাড়াই আমরা তা ফেরত নিয়ে ডেলিভারি
                                চার্জসহ পূর্ণ রিফান্ড দেব। আমরা ১৫ কর্মদিবসের
                                মধ্যে যাচাই সম্পন্ন করব।
                            </RefundListItem>
                        </RefundList>
                    </div>
                </>
            ),
        },
        {
            id: 'return-process',
            title: '7. Return Process',
            content: (
                <>
                    <ol className={stepListClass}>
                        <li className={stepItemClass}>
                            <span className={stepNumberClass}>1.</span>
                            Contact us with your order number through your
                            account, by email, by phone or on WhatsApp.
                        </li>
                        <li className={stepItemClass}>
                            <span className={stepNumberClass}>2.</span>
                            Describe the problem and send photos or a video. For
                            machinery, include the nameplate and serial number.
                        </li>
                        <li className={stepItemClass}>
                            <span className={stepNumberClass}>3.</span>
                            Tell us whether you would like a replacement, repair
                            or refund.
                        </li>
                        <li className={stepItemClass}>
                            <span className={stepNumberClass}>4.</span>
                            We will reply within 72 hours. If the return is
                            approved, we will confirm it in writing and arrange
                            collection.
                        </li>
                    </ol>
                    <p>
                        Please do not send any product back before the return is
                        approved. All returns must be sent to website, not to a
                        supplier.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৭। রিটার্নের পদ্ধতি
                        </h3>
                        <ol className={stepListClass}>
                            <li className={stepItemClass}>
                                <span className={stepNumberClass}>১.</span>
                                আপনার অর্ডার নম্বরসহ অ্যাকাউন্ট, ইমেইল, ফোন বা
                                হোয়াটসঅ্যাপের মাধ্যমে আমাদের সঙ্গে যোগাযোগ
                                করুন।
                            </li>
                            <li className={stepItemClass}>
                                <span className={stepNumberClass}>২.</span>
                                সমস্যাটি বর্ণনা করুন এবং ছবি বা ভিডিও পাঠান।
                                যন্ত্রপাতির ক্ষেত্রে নামফলক (নেমপ্লেট) ও
                                সিরিয়াল নম্বরের ছবি দিন।
                            </li>
                            <li className={stepItemClass}>
                                <span className={stepNumberClass}>৩.</span>
                                আপনি প্রতিস্থাপন, মেরামত নাকি রিফান্ড চান, তা
                                জানান।
                            </li>
                            <li className={stepItemClass}>
                                <span className={stepNumberClass}>৪.</span>
                                আমরা ৭২ ঘণ্টার মধ্যে উত্তর দেব। রিটার্ন অনুমোদিত
                                হলে আমরা লিখিতভাবে নিশ্চিত করব এবং পণ্য সংগ্রহের
                                ব্যবস্থা করব।
                            </li>
                        </ol>
                        <p>
                            রিটার্ন অনুমোদনের আগে কোনো পণ্য পাঠাবেন না। সব
                            রিটার্ন website-এর কাছে পাঠাতে হবে, কোনো সরবরাহকারীর
                            কাছে নয়।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'return-shipping-costs',
            title: '8. Return Shipping Costs',
            content: (
                <>
                    <RefundList>
                        <RefundListItem>
                            <RefundTerm>Our error</RefundTerm> (damaged, faulty,
                            wrong, short or wrongly labelled item): we pay for
                            return shipping and arrange the pickup.
                        </RefundListItem>
                        <RefundListItem>
                            <RefundTerm>
                                Change of mind or ordering error by you:
                            </RefundTerm>{' '}
                            you pay for return shipping.
                        </RefundListItem>
                        <RefundListItem>
                            We collect returns from Dhaka city and district
                            towns. From other areas, please send the item by
                            courier. For returns caused by our error, we refund
                            reasonable courier charges.
                        </RefundListItem>
                    </RefundList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ৮। রিটার্নের পরিবহন খরচ
                        </h3>
                        <RefundList>
                            <RefundListItem>
                                <RefundTerm>আমাদের ভুল</RefundTerm>{' '}
                                (ক্ষতিগ্রস্ত, ত্রুটিপূর্ণ, ভুল, পরিমাণে কম বা
                                ভুল লেবেলের পণ্য): ফেরত পাঠানোর খরচ আমরা বহন করি
                                এবং পণ্য সংগ্রহের ব্যবস্থা করি।
                            </RefundListItem>
                            <RefundListItem>
                                <RefundTerm>
                                    মত পরিবর্তন বা আপনার অর্ডারে ভুল:
                                </RefundTerm>{' '}
                                ফেরত পাঠানোর খরচ আপনি বহন করবেন।
                            </RefundListItem>
                            <RefundListItem>
                                আমরা ঢাকা সিটি ও জেলা শহর থেকে ফেরত পণ্য সংগ্রহ
                                করি। অন্য এলাকা থেকে কুরিয়ারে পণ্য পাঠান।
                                আমাদের ভুলের কারণে রিটার্ন হলে যুক্তিসংগত
                                কুরিয়ার চার্জ আমরা ফেরত দিই।
                            </RefundListItem>
                        </RefundList>
                    </div>
                </>
            ),
        },
        {
            id: 'refunds',
            title: '9. Refunds',
            content: (
                <>
                    <RefundSubheading>9.1 Refund Method</RefundSubheading>
                    <p>
                        Refunds are made to the original payment method. We do
                        not give store credit or vouchers instead of a refund.
                    </p>
                    {renderTable(REFUND_METHODS_EN)}
                    <p>
                        Refunds for Company Accounts are paid only to a bank
                        account in the company's name. For a sole
                        proprietorship, the proprietor's account may be used if
                        the name matches the trade licence.
                    </p>

                    <RefundSubheading>9.2 Refund Time Limits</RefundSubheading>
                    <p>
                        A refund is made when we send the money and give you a
                        refund reference.
                    </p>
                    {renderTable(REFUND_TIMES_EN)}
                    <p>
                        Card refunds may take up to 15 working days to appear on
                        your statement, depending on your bank.
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>৯। রিফান্ড</h3>

                        <h4 className={banglaSubheadingClass}>
                            ৯.১ রিফান্ডের মাধ্যম
                        </h4>
                        <p>
                            যে মাধ্যমে মূল্য পরিশোধ করা হয়েছিল, রিফান্ড সেই
                            মাধ্যমেই দেওয়া হয়। রিফান্ডের পরিবর্তে আমরা স্টোর
                            ক্রেডিট বা ভাউচার দিই না।
                        </p>
                        {renderTable(REFUND_METHODS_BN)}
                        <p>
                            কোম্পানি অ্যাকাউন্টের রিফান্ড শুধু কোম্পানির নামে
                            থাকা ব্যাংক অ্যাকাউন্টে দেওয়া হয়। একক মালিকানাধীন
                            প্রতিষ্ঠানের ক্ষেত্রে, নাম ট্রেড লাইসেন্সের সঙ্গে
                            মিললে মালিকের অ্যাকাউন্ট ব্যবহার করা যেতে পারে।
                        </p>

                        <h4 className={banglaSubheadingClass}>
                            ৯.২ রিফান্ডের সময়সীমা
                        </h4>
                        <p>
                            আমরা টাকা পাঠিয়ে আপনাকে রিফান্ডের রেফারেন্স নম্বর
                            দিলে রিফান্ড সম্পন্ন হয়েছে বলে গণ্য হবে।
                        </p>
                        {renderTable(REFUND_TIMES_BN)}
                        <p>
                            ব্যাংকভেদে কার্ডের রিফান্ড আপনার ব্যাংক বিবরণীতে
                            দেখাতে সর্বোচ্চ ১৫ কর্মদিবস লাগতে পারে।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'refund-deductions',
            title: '10. Refund Deductions',
            content: (
                <>
                    <RefundList>
                        <RefundListItem>
                            For damaged, faulty or wrong items, we refund the
                            delivery charge as well and make no deductions.
                        </RefundListItem>
                        <RefundListItem>
                            For change-of-mind returns, the original delivery
                            charge is not refunded.
                        </RefundListItem>
                        <RefundListItem>
                            If you return only part of an order, any discount is
                            adjusted in proportion to the items returned.
                        </RefundListItem>
                        <RefundListItem>
                            If a change-of-mind return comes back used or
                            incomplete, we may make a fair deduction. We will
                            explain any deduction in writing first.
                        </RefundListItem>
                    </RefundList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১০। রিফান্ড থেকে কর্তন
                        </h3>
                        <RefundList>
                            <RefundListItem>
                                ক্ষতিগ্রস্ত, ত্রুটিপূর্ণ বা ভুল পণ্যের ক্ষেত্রে
                                আমরা ডেলিভারি চার্জও ফেরত দিই এবং কোনো টাকা কাটি
                                না।
                            </RefundListItem>
                            <RefundListItem>
                                মত পরিবর্তনের কারণে রিটার্নে মূল ডেলিভারি চার্জ
                                ফেরত দেওয়া হয় না।
                            </RefundListItem>
                            <RefundListItem>
                                অর্ডারের একটি অংশ ফেরত দিলে, ফেরত দেওয়া পণ্যের
                                অনুপাতে মূল্যছাড় সমন্বয় করা হয়।
                            </RefundListItem>
                            <RefundListItem>
                                মত পরিবর্তনের কারণে ফেরত আসা পণ্য ব্যবহৃত বা
                                অসম্পূর্ণ হলে আমরা ন্যায্য পরিমাণ কর্তন করতে
                                পারি। যে কোনো কর্তনের কারণ আমরা আগেই লিখিতভাবে
                                জানাব।
                            </RefundListItem>
                        </RefundList>
                    </div>
                </>
            ),
        },
        {
            id: 'replacements-and-exchanges',
            title: '11. Replacements and Exchanges',
            content: (
                <>
                    <RefundList>
                        <RefundListItem>
                            Replacements depend on availability. If the item is
                            not available, you may choose another item or
                            receive a full refund.
                        </RefundListItem>
                        <RefundListItem>
                            Replacements for damaged, faulty or wrong items are
                            delivered free of charge.
                        </RefundListItem>
                    </RefundList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১১। প্রতিস্থাপন ও বিনিময়
                        </h3>
                        <RefundList>
                            <RefundListItem>
                                প্রতিস্থাপন পণ্যের প্রাপ্যতার ওপর নির্ভর করে।
                                পণ্য পাওয়া না গেলে আপনি অন্য পণ্য বেছে নিতে
                                পারেন অথবা পূর্ণ রিফান্ড নিতে পারেন।
                            </RefundListItem>
                            <RefundListItem>
                                ক্ষতিগ্রস্ত, ত্রুটিপূর্ণ বা ভুল পণ্যের
                                প্রতিস্থাপন বিনা খরচে ডেলিভারি দেওয়া হয়।
                            </RefundListItem>
                        </RefundList>
                    </div>
                </>
            ),
        },
        {
            id: 'warranty-claims',
            title: '12. Warranty Claims',
            content: (
                <>
                    <RefundList>
                        <RefundListItem>
                            Faults that appear after the return period are
                            covered by the product warranty. All warranty claims
                            are made through website, whoever provides the
                            warranty.
                        </RefundListItem>
                        <RefundListItem>
                            Under warranty, products are usually repaired or
                            replaced. If the same fault continues after repair,
                            we will offer a replacement or a refund.
                        </RefundListItem>
                        <RefundListItem>
                            Wear parts, such as belts, bearings, seals and
                            cutting tools, are covered for manufacturing defects
                            only, not for normal wear.
                        </RefundListItem>
                    </RefundList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১২। ওয়ারেন্টি দাবি
                        </h3>
                        <RefundList>
                            <RefundListItem>
                                রিটার্নের সময়সীমার পরে দেখা দেওয়া ত্রুটি
                                পণ্যের ওয়ারেন্টির আওতায় পড়ে। ওয়ারেন্টি যিনিই
                                দিন, সব ওয়ারেন্টি দাবি website-এর মাধ্যমে করতে
                                হয়।
                            </RefundListItem>
                            <RefundListItem>
                                ওয়ারেন্টির আওতায় সাধারণত পণ্য মেরামত বা
                                প্রতিস্থাপন করা হয়। মেরামতের পরও একই ত্রুটি
                                থাকলে আমরা প্রতিস্থাপন বা রিফান্ডের প্রস্তাব
                                দেব।
                            </RefundListItem>
                            <RefundListItem>
                                বেল্ট, বেয়ারিং, সিল ও কাটিং টুলের মতো ক্ষয়শীল
                                যন্ত্রাংশ শুধু উৎপাদনগত ত্রুটির জন্য ওয়ারেন্টির
                                আওতায় পড়ে, স্বাভাবিক ক্ষয়ের জন্য নয়।
                            </RefundListItem>
                        </RefundList>
                    </div>
                </>
            ),
        },
        {
            id: 'order-cancellation',
            title: '13. Order Cancellation',
            content: (
                <>
                    <RefundList>
                        <RefundListItem>
                            <RefundTerm>Before dispatch:</RefundTerm> you may
                            cancel and receive a full refund within the times in{' '}
                            <a href="#refunds" className={crossReferenceClass}>
                                Section 9.2
                            </a>
                            .
                        </RefundListItem>
                        <RefundListItem>
                            <RefundTerm>After dispatch:</RefundTerm> you may
                            refuse the delivery or return the product under this
                            policy.
                        </RefundListItem>
                        <RefundListItem>
                            <RefundTerm>Made-to-Order Products:</RefundTerm> see{' '}
                            <RefundLink href={TERMS_MADE_TO_ORDER_URL}>
                                Section 7 of our Terms &amp; Conditions
                            </RefundLink>
                            .
                        </RefundListItem>
                    </RefundList>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>
                            ১৩। অর্ডার বাতিলকরণ
                        </h3>
                        <RefundList>
                            <RefundListItem>
                                <RefundTerm>পণ্য পাঠানোর আগে:</RefundTerm> আপনি
                                অর্ডার বাতিল করে{' '}
                                <a
                                    href="#refunds"
                                    className={crossReferenceClass}
                                >
                                    ধারা ৯.২
                                </a>
                                -এ উল্লেখিত সময়ের মধ্যে পূর্ণ রিফান্ড পেতে
                                পারেন।
                            </RefundListItem>
                            <RefundListItem>
                                <RefundTerm>পণ্য পাঠানোর পরে:</RefundTerm> আপনি
                                ডেলিভারি নিতে অস্বীকার করতে পারেন অথবা এই নীতি
                                অনুযায়ী পণ্য ফেরত দিতে পারেন।
                            </RefundListItem>
                            <RefundListItem>
                                <RefundTerm>
                                    অর্ডার অনুযায়ী তৈরি পণ্য:
                                </RefundTerm>{' '}
                                আমাদের{' '}
                                <RefundLink href={TERMS_MADE_TO_ORDER_URL}>
                                    শর্তাবলির ধারা ৭
                                </RefundLink>{' '}
                                দেখুন।
                            </RefundListItem>
                        </RefundList>
                    </div>
                </>
            ),
        },
        {
            id: 'complaints',
            title: '14. Complaints',
            content: (
                <>
                    <p>
                        If you are not satisfied with our decision, please
                        contact our Complaints Officer, [name and designation].
                        Consumers may also complain to the Directorate of
                        National Consumer Rights Protection (hotline 16121)
                        within 30 days of the problem arising. Business
                        Customers may follow{' '}
                        <RefundLink href={TERMS_COMPLAINTS_URL}>
                            Section 21 of our Terms &amp; Conditions
                        </RefundLink>
                        .
                    </p>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>১৪। অভিযোগ</h3>
                        <p>
                            আমাদের সিদ্ধান্তে আপনি সন্তুষ্ট না হলে, আমাদের
                            অভিযোগ কর্মকর্তা [নাম ও পদবি]-এর সঙ্গে যোগাযোগ করুন।
                            ভোক্তারা সমস্যা দেখা দেওয়ার ৩০ দিনের মধ্যে জাতীয়
                            ভোক্তা-অধিকার সংরক্ষণ অধিদপ্তরেও (হটলাইন ১৬১২১)
                            অভিযোগ করতে পারেন। ব্যবসায়িক ক্রেতারা আমাদের{' '}
                            <RefundLink href={TERMS_COMPLAINTS_URL}>
                                শর্তাবলির ধারা ২১
                            </RefundLink>{' '}
                            অনুসরণ করতে পারেন।
                        </p>
                    </div>
                </>
            ),
        },
        {
            id: 'contact',
            title: '15. Contact Us',
            content: (
                <>
                    <address className="not-italic">
                        <RefundTerm>website</RefundTerm>
                        <br />
                        Holding 373/374, Road 14, Tejgaon Industrial Area,
                        Dhaka, Bangladesh
                        <br />
                        Phone: +880 1749 660750
                        <br />
                        WhatsApp: [+880 1XXX-XXXXXX]
                        <br />
                        Email: [
                        <RefundEmailLink email={CONTACT_EMAIL}>
                            {CONTACT_EMAIL}
                        </RefundEmailLink>
                        ]
                        <br />
                        Business hours: Saturday to Thursday, 9:00 AM to 6:00 PM
                    </address>

                    <div lang="bn" className={banglaBlockClass}>
                        <h3 className={banglaTitleClass}>১৫। যোগাযোগ</h3>
                        <address className="not-italic">
                            <RefundTerm>website</RefundTerm>
                            <br />
                            হোল্ডিং ৩৭৩/৩৭৪, রোড ১৪, তেজগাঁও শিল্প এলাকা, ঢাকা,
                            বাংলাদেশ
                            <br />
                            ফোন: +880 1749 660750
                            <br />
                            হোয়াটসঅ্যাপ: [+880 1XXX-XXXXXX]
                            <br />
                            ইমেইল: [
                            <RefundEmailLink email={CONTACT_EMAIL}>
                                {CONTACT_EMAIL}
                            </RefundEmailLink>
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
        summary: `When you can return goods bought on ${siteName}, and how replacements and refunds are handled.`,
        sections,
    };
}
