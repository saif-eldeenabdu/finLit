'use client';

import React, { useState, useEffect } from 'react';
import {
    Compass,
    Sparkles,
    Lightbulb,
    BookOpen,
    AlertTriangle,
    X,
    ArrowUpRight,
    TrendingUp,
    Wallet,
    PiggyBank,
    CreditCard,
    Shield,
    Brain,
    Search,
} from 'lucide-react';

/* ───────────────────────── Knowledge Base ───────────────────────── */

interface KnowledgeCard {
    id: string;
    question: string;
    category: string;
    summary: string;
    keyPoints: string[];
    example?: string;
    takeaway: string;
    sources: { label: string; org: string }[];
}

const CATEGORIES = [
    { id: 'foundations', label: 'Foundations', icon: Brain, color: 'from-emerald-500 to-green-600' },
    { id: 'saving', label: 'Saving', icon: PiggyBank, color: 'from-teal-500 to-cyan-600' },
    { id: 'spending', label: 'Spending', icon: Wallet, color: 'from-cyan-500 to-blue-600' },
    { id: 'credit', label: 'Credit & Banking', icon: CreditCard, color: 'from-violet-500 to-purple-600' },
    { id: 'investing', label: 'Investing', icon: TrendingUp, color: 'from-amber-500 to-orange-600' },
    { id: 'safety', label: 'Safety', icon: Shield, color: 'from-rose-500 to-red-600' },
] as const;

const KNOWLEDGE: KnowledgeCard[] = [
    {
        id: 'compound-interest',
        question: 'What is compound interest?',
        category: 'foundations',
        summary:
            'Compound interest is interest earned on both the original amount *and* on the interest that has already accumulated. It is the mathematical engine behind long-term wealth — and long-term debt.',
        keyPoints: [
            'Formula: FV = PV × (1 + r)^n, where r is the periodic rate and n is the number of periods.',
            'Rule of 72: 72 ÷ annual rate ≈ years to double. At 7%, money doubles roughly every 10 years.',
            'Compounding frequency matters — daily compounding beats annual compounding at the same nominal rate.',
            'It works against you on credit card debt: a 20% APR balance doubles in under 4 years if unpaid.',
        ],
        example:
            '1,000 SAR invested at 7% annually becomes ~1,967 SAR in 10 years, ~3,870 SAR in 20 years, and ~14,974 SAR in 40 years — the last decade adds more than the first two combined.',
        takeaway: 'Time is the most valuable input. Starting at 15 vs 25 can triple final wealth for the same contributions.',
        sources: [
            { label: 'Compound Interest Calculator & Guide', org: 'U.S. SEC — Investor.gov' },
            { label: 'Rule of 72 Explained', org: 'Federal Reserve Education' },
        ],
    },
    {
        id: 'inflation',
        question: 'How does inflation affect my savings?',
        category: 'foundations',
        summary:
            'Inflation is the rate at which prices rise over time, which means each unit of currency buys less in the future than it does today. Cash sitting idle loses purchasing power silently every year.',
        keyPoints: [
            'Global average inflation over the past 50 years sits around 3–4% annually.',
            '3% inflation cuts purchasing power in half in roughly 24 years.',
            'A savings account paying 1% while inflation runs at 3% produces a real return of −2%.',
            'Assets that historically outpace inflation: broad equity indexes, real estate, TIPS (inflation-linked bonds).',
        ],
        example:
            '1,000 SAR buried in a drawer for 30 years at 3% inflation has the purchasing power of just ~412 SAR today. The number didn\'t change — the world did.',
        takeaway: 'Holding large amounts of long-term cash is not "safe" — it is a slow guaranteed loss. Match the time horizon to the asset.',
        sources: [
            { label: 'Consumer Price Index Data', org: 'U.S. Bureau of Labor Statistics' },
            { label: 'Inflation and Investing', org: 'Vanguard Research' },
        ],
    },
    {
        id: 'budget-vs-plan',
        question: 'What\'s the difference between a budget and a financial plan?',
        category: 'foundations',
        summary:
            'A budget is a monthly operating document — where money goes now. A financial plan is a multi-year strategy — where money is going over a lifetime. You need both; they answer different questions.',
        keyPoints: [
            'Budget horizon: weeks to months. Plan horizon: years to decades.',
            'Budget output: category limits, spending tracking. Plan output: savings targets, goal timelines, risk tolerance.',
            'A plan without a budget has no fuel. A budget without a plan has no direction.',
            'Start with a budget (weeks of work). Graduate to a plan once recurring surplus exists.',
        ],
        takeaway: 'Budgeting is tactical hygiene. Planning is strategic direction. Get the hygiene right first.',
        sources: [
            { label: 'Financial Planning Basics', org: 'CFP Board' },
            { label: 'Consumer Financial Well-Being Survey', org: 'CFPB' },
        ],
    },

    {
        id: 'emergency-fund',
        question: 'Why do I need an emergency fund?',
        category: 'saving',
        summary:
            'An emergency fund is liquid cash reserved for genuine surprises — a broken phone, an unexpected travel need, a lost income stream. Its only job is to prevent you from using debt or dismantling long-term investments when life happens.',
        keyPoints: [
            'Starter target for teens: one month of discretionary spending (typically 300–1,500 SAR).',
            'Adult target: 3–6 months of essential expenses. Self-employed: 6–12 months.',
            'Must be *liquid* — accessible within 24–48 hours. Savings account, not stocks or crypto.',
            'Rebuild it immediately after use; it is the first priority after basic income.',
        ],
        example:
            'A phone breaks. With a 600 SAR emergency fund, you buy a replacement and move on. Without one, you either go without communication or finance the purchase at 20%+ APR — both damaging.',
        takeaway: 'The emergency fund\'s return is measured in disasters avoided, not interest earned.',
        sources: [
            { label: 'Emergency Savings Research', org: 'Pew Charitable Trusts' },
            { label: 'Building an Emergency Fund', org: 'FDIC — Money Smart' },
        ],
    },
    {
        id: 'save-as-teen',
        question: 'How do I start saving money as a teen?',
        category: 'saving',
        summary:
            'The playbook is mechanical: automate small transfers on income day, separate savings from spending money, reduce friction to deposit and increase friction to withdraw. Willpower fails; systems don\'t.',
        keyPoints: [
            'Open a separate savings account (ideally with a guardian\'s help). Physical separation prevents "accidental" spending.',
            'Auto-transfer 20% of any income the day it arrives — allowance, gifts, side work.',
            'Start absurdly small if needed. 5 SAR / week is a habit; 0 SAR / week is not.',
            'Track weekly, not daily. Daily tracking invites shame; weekly tracking invites adjustment.',
        ],
        example:
            'Saving 50 SAR/week from age 15 to 18 → 7,800 SAR cash. At 5% compounded, that same habit continued to age 25 becomes ~34,000 SAR.',
        takeaway: 'The rate of saving matters more than the amount saved. Consistency > heroics.',
        sources: [
            { label: 'Youth Savings Research', org: 'Brookings Institution' },
            { label: 'Money Smart for Young People', org: 'FDIC' },
        ],
    },
    {
        id: 'high-yield',
        question: 'What is a high-yield savings account?',
        category: 'saving',
        summary:
            'A high-yield savings account (HYSA) pays substantially more interest than a standard bank savings account — often 5–10× more — while still being FDIC/SAMA-insured and fully liquid. Same safety, higher return.',
        keyPoints: [
            'Typical big-bank savings: 0.01–0.5% APY. HYSA: often 3–5% APY depending on rate environment.',
            'Same deposit insurance protection (up to regulatory limit).',
            'Trade-off is usually online-only access and fewer branch services.',
            'Ideal home for: emergency fund, short-term goals, near-term cash.',
        ],
        takeaway: 'If your savings are earning near-zero interest, switching accounts is one of the highest-ROI 30-minute tasks in personal finance.',
        sources: [
            { label: 'Savings Account Comparison Guide', org: 'Consumer Financial Protection Bureau' },
            { label: 'How Deposit Insurance Works', org: 'FDIC' },
        ],
    },

    {
        id: 'impulse-spending',
        question: 'How do I stop impulse spending?',
        category: 'spending',
        summary:
            'Impulse spending is an emotional loop: trigger → urge → frictionless purchase → dopamine hit → regret. Breaking it means inserting friction at the urge stage, before the purchase resolves.',
        keyPoints: [
            'Apply the 24-hour rule to any discretionary purchase above a personal threshold.',
            'Delete saved payment info from shopping apps. Typing a card number takes long enough for reason to return.',
            'Unsubscribe from retailer emails and unfollow accounts that predictably trigger wants.',
            'Keep a "want list" — items wait 30 days before being eligible. Most fall off the list on their own.',
        ],
        example:
            'Carnegie Mellon research found a mandated 24-hour waiting period reduced regretted purchases by 38–42%. The items people still wanted after 24 hours were the ones they genuinely valued.',
        takeaway: 'You don\'t beat impulses with willpower — you beat them by making the impulsive path slightly harder than the reflective path.',
        sources: [
            { label: 'Consumer Decision Making Under Delay', org: 'Carnegie Mellon University' },
            { label: 'Behavioral Economics in Practice', org: 'Journal of Consumer Research' },
        ],
    },
    {
        id: 'subscription-trap',
        question: 'How do subscriptions quietly drain my budget?',
        category: 'spending',
        summary:
            'Subscriptions exploit a cognitive gap: small recurring charges evade the "is this worth it?" audit that larger one-time purchases trigger. Over time, they compound into significant silent spend.',
        keyPoints: [
            '8 subscriptions at 10 SAR/month = 960 SAR/year, typically invisible in mental accounting.',
            'Auto-renewal is the default — cancellation requires active effort, which most people never take.',
            'Bundled "free trial → paid" flows convert ~60% of users, often without explicit consent to the paid tier.',
            'Calendar audit: monthly 15-min review of all recurring charges. Rule: unused 30 days → cancel.',
        ],
        takeaway: 'The cheapest subscription is the one you cancel. You can always resubscribe; you cannot recover already-spent money.',
        sources: [
            { label: 'Subscription Economy Report', org: 'McKinsey & Company' },
            { label: 'Dark Patterns in Subscriptions', org: 'European Commission — DSA' },
        ],
    },
    {
        id: 'brand-premium',
        question: 'Is it worth paying more for brand-name products?',
        category: 'spending',
        summary:
            'Sometimes yes, usually no. The question is not "is this brand good?" but "what fraction of the price is the product, and what fraction is the logo?" The answer varies wildly by category.',
        keyPoints: [
            'Commodity categories (basic groceries, paper goods, generic meds): store brand is usually 80–100% equivalent at 30–50% lower cost.',
            'Durable/precision categories (tools, electronics, athletic footwear): brand often correlates with real quality differences — worth investigating.',
            'Status categories (fashion, accessories): you\'re paying primarily for the signal, which has real social value but zero functional value.',
            'Test: buy the generic once. If you can\'t tell the difference in use, the premium was the signal.',
        ],
        takeaway: 'Pay the premium consciously when it buys function; avoid it reflexively when it only buys the logo.',
        sources: [
            { label: 'Consumer Reports Brand Comparisons', org: 'Consumer Reports' },
            { label: 'The Economics of Brand Premium', org: 'Harvard Business Review' },
        ],
    },

    {
        id: 'debit-vs-credit',
        question: 'What\'s the difference between debit and credit cards?',
        category: 'credit',
        summary:
            'A debit card spends money you already have — it\'s a plastic pipe to your checking account. A credit card is a short-term loan from the issuer — spend now, pay later (with interest if you don\'t pay in full).',
        keyPoints: [
            'Debit: instantly deducts from your balance. Cannot overspend beyond available cash (usually).',
            'Credit: borrows up to a limit. Grace period (~21–25 days) before interest accrues.',
            'Credit builds a credit score; debit does not.',
            'Credit typically offers stronger fraud protection — disputed charges don\'t leave your account drained while being investigated.',
            'Credit card APRs average 18–25%. Carrying a balance is one of the most expensive forms of debt that exists.',
        ],
        example:
            'A 2,000 SAR purchase: debit removes 2,000 today. Credit defers it ~25 days interest-free — if you pay the full statement balance. If you pay only the minimum, that 2,000 SAR can cost 3,000+ SAR over time at 22% APR.',
        takeaway: 'Credit cards are a tool, not free money. Use them for convenience and fraud protection; pay statements in full, every month, no exceptions.',
        sources: [
            { label: 'Credit Card Basics', org: 'Consumer Financial Protection Bureau' },
            { label: 'Understanding Your Credit Card', org: 'Federal Reserve' },
        ],
    },
    {
        id: 'credit-score',
        question: 'What is a credit score and why does it matter?',
        category: 'credit',
        summary:
            'A credit score is a 3-digit summary (typically 300–850) of your history of borrowing and repaying money. Lenders, landlords, and sometimes employers use it to predict how reliably you pay what you owe.',
        keyPoints: [
            'Main factors (FICO weighting): payment history 35%, amounts owed 30%, length of history 15%, new credit 10%, credit mix 10%.',
            '720+ typically unlocks the best rates. Below 620 means rejections or high-cost loans.',
            'The single biggest builder: pay every bill on time, every time. One 30-day late payment can drop a score 50–100 points.',
            'Keep credit utilization under 30% of the limit; under 10% is ideal.',
            'Don\'t close your oldest account — age of credit history matters.',
        ],
        takeaway: 'A good credit score, over a lifetime, is worth tens of thousands in lower interest on loans, rentals, and insurance. Build it deliberately.',
        sources: [
            { label: 'Credit Score Guide', org: 'Fair Isaac Corporation (FICO)' },
            { label: 'Understanding Credit Reports', org: 'CFPB' },
        ],
    },

    {
        id: 'investing-basics',
        question: 'What are the basics of investing?',
        category: 'investing',
        summary:
            'Investing means buying assets (stocks, bonds, funds) expected to grow in value over time. It trades short-term volatility for long-term growth — and requires time, diversification, and discipline.',
        keyPoints: [
            'Saving ≠ investing. Saving preserves; investing grows (with real risk of short-term loss).',
            'Broad index funds are the standard starting point — instant diversification, minimal fees.',
            'Long time horizon (5+ years) is the single biggest advantage young investors have.',
            'Low costs matter enormously: a 1% fee compounds to ~28% of final balance eaten over 40 years.',
            'The worst mistake isn\'t picking a bad fund — it\'s not starting at all.',
        ],
        example:
            'S&P 500 historical return: ~10% nominal/year. 100 SAR/month from age 18 to 58 at 10% ≈ 632,000 SAR. Of that, only 48,000 SAR is your contribution — the rest is compounding.',
        takeaway: 'Start broad, start cheap, start early, keep going. The details matter less than the decades of consistency.',
        sources: [
            { label: 'Introduction to Investing', org: 'U.S. SEC — Investor.gov' },
            { label: 'The Case for Index Investing', org: 'Vanguard Research' },
        ],
    },
    {
        id: 'index-fund',
        question: 'What is an index fund?',
        category: 'investing',
        summary:
            'An index fund is a pooled investment that buys *all* the companies in a published index (e.g., S&P 500 = largest 500 US companies). You instantly own a tiny slice of hundreds of businesses — diversification in a single purchase.',
        keyPoints: [
            'Passive: no fund manager picking stocks, so expense ratios are extremely low (often 0.03–0.20%).',
            'Historically outperforms ~80% of actively managed funds over 15+ year periods (SPIVA reports).',
            'Owning the S&P 500 index fund means owning Apple, Microsoft, Amazon, and ~497 others — proportional to size.',
            'The core building block of most long-term portfolios.',
        ],
        takeaway: 'You cannot out-pick the market on average. Owning the whole market cheaply is the proven strategy for the overwhelming majority of investors.',
        sources: [
            { label: 'SPIVA Scorecard', org: 'S&P Dow Jones Indices' },
            { label: 'Index Fund Fundamentals', org: 'Bogleheads / Vanguard' },
        ],
    },
    {
        id: 'stocks-vs-bonds',
        question: 'What\'s the difference between stocks and bonds?',
        category: 'investing',
        summary:
            'Stocks are ownership — you buy a sliver of a company and share in its gains or losses. Bonds are lending — you loan money to a government or company in exchange for scheduled interest payments plus principal back.',
        keyPoints: [
            'Stocks: higher expected return (~7–10%/year long-term), higher volatility, no guaranteed payment.',
            'Bonds: lower expected return (~2–5%), lower volatility, contractual payments unless issuer defaults.',
            'Classic portfolio rule of thumb: (110 − age) % in stocks, remainder in bonds. At 16 that\'s 94% stocks.',
            'Stocks typically win over long horizons; bonds cushion the ride during stock downturns.',
        ],
        takeaway: 'Stocks are growth; bonds are ballast. The right mix depends on how long until you need the money and how much volatility you can stomach without panicking.',
        sources: [
            { label: 'Stocks vs Bonds', org: 'U.S. SEC — Investor.gov' },
            { label: 'Historical Asset Returns', org: 'NYU Stern (Damodaran)' },
        ],
    },

    {
        id: 'scam-redflags',
        question: 'How do I spot a financial scam?',
        category: 'safety',
        summary:
            'Almost every financial scam uses the same playbook: urgency, exclusivity, guaranteed returns, and pressure to act before verifying. Learning the pattern defeats most individual variants.',
        keyPoints: [
            '"Guaranteed" returns above 10%/year do not exist legitimately. That combination alone is diagnostic.',
            'Urgency ("act now, limited spots") is designed to prevent verification. Legitimate opportunities survive a 24-hour pause.',
            'Recruit-to-earn structures = pyramid/MLM. The math mathematically cannot sustain.',
            'Unsolicited DMs, crypto "gurus," celebrity-endorsed tokens: almost always scams or paid promotion.',
            'If you don\'t understand exactly how it makes money, the answer is almost always "from new victims."',
        ],
        takeaway: 'The first rule: slow down. Scams die in daylight and patience. Check the SEC/FTC scam database before acting on anything unsolicited.',
        sources: [
            { label: 'Investor Alerts & Bulletins', org: 'U.S. Securities and Exchange Commission' },
            { label: 'Scam Alerts Database', org: 'U.S. Federal Trade Commission' },
        ],
    },
    {
        id: 'identity-theft',
        question: 'How do I protect myself from identity theft?',
        category: 'safety',
        summary:
            'Identity theft happens when someone acquires enough of your personal data to impersonate you financially — opening accounts, making purchases, or filing fraudulent tax returns. Prevention is cheaper than cleanup by orders of magnitude.',
        keyPoints: [
            'Use unique passwords per account — a password manager is non-negotiable at this point.',
            'Enable two-factor authentication (2FA) on every financial and email account. Prefer app-based (Authy, Google Authenticator) over SMS.',
            'Never share national ID, full card numbers, or banking credentials over phone/email/DM. Legitimate institutions never ask.',
            'Freeze your credit reports when not actively applying for credit — stops new account fraud cold.',
            'Check account statements monthly. Dispute unknown charges within 60 days for strongest legal protection.',
        ],
        takeaway: 'Assume every data breach eventually leaks your info. Defense in depth — unique passwords, 2FA, credit freezes — makes the leaked data useless to attackers.',
        sources: [
            { label: 'Identity Theft Recovery Steps', org: 'U.S. Federal Trade Commission' },
            { label: 'Protecting Personal Information', org: 'CFPB' },
        ],
    },
    {
        id: 'phishing',
        question: 'What is phishing and how do I avoid it?',
        category: 'safety',
        summary:
            'Phishing is a social engineering attack disguised as a legitimate message — usually a fake email, SMS, or DM from "your bank," "tax authority," or "delivery service" — designed to trick you into revealing credentials or clicking a malicious link.',
        keyPoints: [
            'Red flags: urgency, generic greetings, mismatched sender address, suspicious links, grammatical errors.',
            'Never click links in unexpected financial messages. Open a fresh browser tab and type the URL manually.',
            'Hover over links (desktop) to preview the actual destination before clicking.',
            'Legitimate institutions never ask for passwords, OTPs, or full card numbers via email or SMS.',
            'If in doubt, call the institution using the number on the back of your card — not any number in the suspicious message.',
        ],
        takeaway: 'The attacker\'s entire strategy depends on you acting fast without verifying. Slowing down defeats 95%+ of phishing attempts.',
        sources: [
            { label: 'Recognize and Avoid Phishing', org: 'U.S. Cybersecurity & Infrastructure Security Agency (CISA)' },
            { label: 'Consumer Advice on Phishing', org: 'FTC' },
        ],
    },
];

/* ───────────────────────── Page ───────────────────────── */

export default function DiscoverPage() {
    const [activeCategory, setActiveCategory] = useState<string>('foundations');
    const [openCard, setOpenCard] = useState<KnowledgeCard | null>(null);

    useEffect(() => {
        if (openCard) {
            document.body.style.overflow = 'hidden';
            return () => { document.body.style.overflow = ''; };
        }
    }, [openCard]);

    const filtered = KNOWLEDGE.filter((k) => k.category === activeCategory);
    const activeMeta = CATEGORIES.find((c) => c.id === activeCategory)!;

    return (
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-10">
            {/* Header */}
            <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono tracking-wider mb-6">
                    <Sparkles className="w-3 h-3" />
                    DYNAMIC DISCOVERY
                </div>
                <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                    Explore Finance,{' '}
                    <span className="bg-gradient-to-r from-emerald-400 via-primary to-teal-400 bg-clip-text text-transparent">
                        One Question at a Time
                    </span>
                </h1>
                <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                    Tap any question to reveal a researched <span className="text-foreground font-medium">Knowledge Card</span> —
                    expert-level answers with cited sources. No typing, no guessing.
                </p>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
                {CATEGORIES.map(({ id, label, icon: Icon }) => {
                    const active = id === activeCategory;
                    return (
                        <button
                            key={id}
                            onClick={() => setActiveCategory(id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                                active
                                    ? 'bg-primary/10 text-primary border-primary/30 shadow-lg shadow-primary/10'
                                    : 'border-white/[0.06] text-muted-foreground hover:text-foreground hover:bg-white/[0.04]'
                            }`}
                        >
                            <Icon className="w-4 h-4" />
                            {label}
                        </button>
                    );
                })}
            </div>

            {/* Active Category Header */}
            <div className="flex items-center gap-4 mb-6">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${activeMeta.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                    <activeMeta.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                    <p className="section-label">{activeMeta.label.toUpperCase()}</p>
                    <p className="text-sm text-muted-foreground font-mono">{filtered.length} questions</p>
                </div>
            </div>

            {/* Question Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-12">
                {filtered.map((card) => (
                    <button
                        key={card.id}
                        onClick={() => setOpenCard(card)}
                        className="bento-card p-5 text-left group relative overflow-hidden"
                    >
                        <div className="flex items-start justify-between gap-3 mb-2">
                            <Search className="w-4 h-4 text-primary/60 flex-shrink-0 mt-1" />
                            <ArrowUpRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 flex-shrink-0" />
                        </div>
                        <p className="text-sm font-semibold leading-snug group-hover:text-primary transition-colors duration-200">
                            {card.question}
                        </p>
                        <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r ${activeMeta.color} opacity-0 group-hover:opacity-50 transition-opacity duration-300`} />
                    </button>
                ))}
            </div>

            {/* Disclaimer */}
            <div className="flex items-center gap-2 justify-center text-xs text-muted-foreground">
                <AlertTriangle className="w-3 h-3" />
                Educational content only — not professional financial advice.
            </div>

            {/* Knowledge Card Modal */}
            {openCard && (
                <div
                    className="fixed inset-0 z-[100] flex items-start md:items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-y-auto"
                    onClick={() => setOpenCard(null)}
                >
                    <div
                        className="glass-strong max-w-2xl w-full my-8 p-7 md:p-9 animate-scale-in relative rounded-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setOpenCard(null)}
                            className="absolute top-5 right-5 w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors"
                            aria-label="Close"
                        >
                            <X className="w-4 h-4" />
                        </button>

                        {/* Category tag */}
                        {(() => {
                            const meta = CATEGORIES.find((c) => c.id === openCard.category)!;
                            return (
                                <div className="flex items-center gap-2 mb-5">
                                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${meta.color} flex items-center justify-center`}>
                                        <meta.icon className="w-4 h-4 text-white" />
                                    </div>
                                    <span className="section-label">{meta.label}</span>
                                </div>
                            );
                        })()}

                        {/* Question */}
                        <h2 className="text-2xl md:text-3xl font-bold mb-6 leading-tight pr-8">
                            {openCard.question}
                        </h2>

                        {/* Summary */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-2 font-mono tracking-wider">
                                <Sparkles className="w-3.5 h-3.5" /> SUMMARY
                            </div>
                            <p className="text-muted-foreground leading-relaxed text-[15px]">{openCard.summary}</p>
                        </div>

                        {/* Key Points */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-3 font-mono tracking-wider">
                                <Lightbulb className="w-3.5 h-3.5" /> KEY POINTS
                            </div>
                            <ul className="space-y-2.5">
                                {openCard.keyPoints.map((kp, ki) => (
                                    <li key={ki} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                                        <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-mono font-bold">
                                            {ki + 1}
                                        </span>
                                        <span>{kp}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Example */}
                        {openCard.example && (
                            <div className="mb-6 p-4 rounded-xl bg-primary/5 border border-primary/15">
                                <p className="text-xs font-semibold text-primary mb-1.5 font-mono tracking-wider flex items-center gap-2">
                                    <BookOpen className="w-3.5 h-3.5" /> WORKED EXAMPLE
                                </p>
                                <p className="text-sm text-muted-foreground leading-relaxed">{openCard.example}</p>
                            </div>
                        )}

                        {/* Takeaway */}
                        <div className="mb-6 p-4 rounded-xl bg-gradient-to-br from-emerald-500/8 to-teal-500/5 border border-emerald-500/20">
                            <p className="text-xs font-semibold text-emerald-400 mb-1.5 font-mono tracking-wider">
                                ★ TAKEAWAY
                            </p>
                            <p className="text-sm text-foreground/90 leading-relaxed font-medium">{openCard.takeaway}</p>
                        </div>

                        {/* Sources */}
                        <div>
                            <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-3 font-mono tracking-wider">
                                <BookOpen className="w-3.5 h-3.5" /> SOURCES
                            </div>
                            <div className="space-y-1.5">
                                {openCard.sources.map((s, si) => (
                                    <div
                                        key={si}
                                        className="flex items-start gap-3 p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]"
                                    >
                                        <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] flex items-center justify-center flex-shrink-0 font-mono font-bold mt-0.5">
                                            {si + 1}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium leading-snug">{s.label}</p>
                                            <p className="text-xs text-muted-foreground mt-0.5">{s.org}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Footer disclaimer */}
                        <div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center gap-2 text-xs text-muted-foreground">
                            <AlertTriangle className="w-3 h-3 flex-shrink-0" />
                            <span>Educational only — not financial advice. Consult a licensed advisor for decisions involving real money.</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
