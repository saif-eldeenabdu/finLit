export interface Citation {
    title: string;
    organization: string;
    year: number;
    url: string;
}

export interface QuizQuestion {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
}

export interface Lesson {
    id: string;
    title: string;
    description: string;
    duration: string;
    icon: string;
    content: string;
    citations: Citation[];
    quiz: QuizQuestion[];
}

export const lessons: Lesson[] = [
    {
        id: 'budgeting-basics',
        title: 'Budgeting Basics',
        description: 'Turn chaotic spending into a deliberate, data-driven plan using proven frameworks.',
        duration: '6 min',
        icon: '📊',
        content: `## What a Budget Actually Is

A budget is not a restriction — it is a **decision rule**. It assigns every unit of income to a job *before* you spend, so the question shifts from "can I afford this?" to "does this fit my plan?" Research by the CFPB found that people who track spending against a written plan are **2.5× more likely** to report being able to cover a surprise $400 expense without borrowing.

### Why This Matters Now

The OECD's 2023 PISA financial literacy assessment found only **10–15% of 15-year-olds** across OECD countries reach the top proficiency level. The gap compounds: early budgeting habits correlate with higher net worth, lower debt, and measurably lower financial anxiety in adulthood (FINRA Investor Education Foundation, 2022).

> **Core idea:** A budget converts *reactive* spending (emotional, frictionless, forgettable) into *proactive* allocation (intentional, visible, reversible).

## The 50/30/20 Framework

Popularized by Senator Elizabeth Warren and economist Amelia Warren Tyagi in *All Your Worth*, this split is the most cited starter framework by the CFPB and FDIC MoneySmart curriculum:

| Bucket | Share | What Belongs Here |
|--------|-------|-------------------|
| **Needs** | 50% | Transport to school, phone plan, required supplies |
| **Wants** | 30% | Games, streaming, eating out, hobbies |
| **Save / Invest** | 20% | Emergency buffer, goals, future investing |

The percentages are a starting point, not a law. If you live at home and have no rent, your "needs" share may be 20% — redirect the rest toward savings and skill-building.

## Alternative Frameworks

### Zero-Based Budgeting
Every riyal gets a job until **Income − Allocations = 0**. Used heavily in YNAB (You Need A Budget) methodology. Highest precision, highest effort.

### Envelope Method
Cash (or digital sub-accounts) physically separated by category. When the envelope is empty, that category is done for the month. Best for fighting impulse categories like snacks or in-app purchases.

### Pay-Yourself-First
Transfer savings the *moment* income arrives. Everything else is residual. The NBER found automating this single step raises average savings rates by **~56%** compared to "save what's left."

## A 5-Step Build

1. **Measure income** — allowance, gifts, side work. Use a 3-month average if it varies.
2. **Audit 2 weeks of spending** — every single transaction, no exceptions. Most teens underestimate discretionary spending by 30–40%.
3. **Categorize** into needs / wants / savings.
4. **Set targets** using 50/30/20 as a baseline, then adjust.
5. **Review weekly, rebalance monthly.** Budgets that aren't reviewed die within 60 days.

> **Pro tip:** Pair every "want" category with a *defined ceiling* — not an open-ended estimate. "Entertainment: 120 SAR" beats "Entertainment: ~100ish SAR."`,
        citations: [
            {
                title: 'Consumer Financial Well-Being Survey',
                organization: 'Consumer Financial Protection Bureau (CFPB)',
                year: 2023,
                url: 'https://www.consumerfinance.gov/data-research/research-reports/',
            },
            {
                title: 'PISA 2022 Results — Financial Literacy',
                organization: 'OECD',
                year: 2024,
                url: 'https://www.oecd.org/pisa/',
            },
            {
                title: 'The Behavioral Economics of Savings: Nudges and Defaults',
                organization: 'National Bureau of Economic Research (NBER)',
                year: 2022,
                url: 'https://www.nber.org/papers/w29666',
            },
        ],
        quiz: [
            {
                question: 'In the 50/30/20 rule, what belongs in the 20% bucket?',
                options: ['Entertainment', 'Rent and utilities', 'Savings and debt repayment', 'Food'],
                correctIndex: 2,
                explanation: 'The 20% bucket is for future-oriented money: emergency savings, goals, investing, and paying down debt.',
            },
            {
                question: 'What is the defining feature of zero-based budgeting?',
                options: [
                    'You spend zero money',
                    'Every unit of income is assigned a job until the remainder equals zero',
                    'You start from scratch each year',
                    'Only used for businesses',
                ],
                correctIndex: 1,
                explanation: 'Zero-based budgeting forces you to justify every riyal by assigning it a purpose — savings counts as a job — so nothing is left "floating."',
            },
            {
                question: 'According to NBER research, automating "pay yourself first" raises savings rates by roughly how much?',
                options: ['5%', '15%', '56%', '200%'],
                correctIndex: 2,
                explanation: 'Automating the transfer removes the decision friction and loss aversion that usually block voluntary saving, boosting rates by about 56% on average.',
            },
            {
                question: 'Why review a budget weekly rather than monthly?',
                options: [
                    'Banks require it',
                    'Small drifts compound — weekly review catches them before they blow the month',
                    'Weekly reviews earn interest',
                    'It\'s a legal standard',
                ],
                correctIndex: 1,
                explanation: 'A 50-SAR overrun on Tuesday is trivial if caught Friday, but becomes a 400-SAR hole if it runs unchecked for a month.',
            },
        ],
    },
    {
        id: 'needs-vs-wants',
        title: 'Needs vs Wants',
        description: 'Master the classification skill that underpins every spending decision.',
        duration: '5 min',
        icon: '⚖️',
        content: `## The Classification Skill

Every spending decision collapses to a single question: **need or want?** Get this right and the rest of personal finance becomes mechanical. Get it wrong and no budget will save you.

### Formal Definitions

- **Need** — something that, if removed, materially damages your health, education, safety, or ability to function. Non-substitutable at a basic level.
- **Want** — something that improves comfort, status, or enjoyment but has a viable lower-cost substitute (including "none at all").

> Maslow's hierarchy, adapted for personal finance: needs sit at the physiological/safety base. Wants live in esteem/self-actualization. Both matter — but only one is non-negotiable.

## The Substitution Test

The single sharpest tool for classification: **can this be substituted by something materially cheaper without harm?**

| Item | Cheaper Substitute Exists? | Verdict |
|------|----------------------------|---------|
| Food | No (must eat) | **Need** — *but* restaurant meals vs. home food is a want layer |
| Transport to school | Walking / bus possible? | **Need** — specific mode may be a want |
| Phone | Basic device works | **Need** — latest flagship is a want |
| Streaming service | Free content exists | **Want** |
| Branded sneakers | Generic shoes work | **Want** |

Notice the pattern: almost every "need" has a **want layer stacked on top**. The flagship phone isn't a need — the ability to communicate is. Separating the two is the entire skill.

## Behavioral Traps

### Hedonic Adaptation
Research by Kahneman & Tversky shows the happiness boost from a purchase **decays to baseline within weeks**. The phone that felt life-changing in January is invisible by March. Budget accordingly.

### Lifestyle Creep
As income rises, "wants" silently reclassify themselves as "needs" in our mental model. A daily 20-SAR coffee was a treat at 14; by 17 it feels like a requirement. Audit this quarterly.

### Social Proof Pressure
A 2023 Pew Research study found **63% of US teens** feel pressure to buy things to fit in socially. This pressure systematically mislabels wants as needs.

## The 24-Hour Decision Protocol

For any non-essential purchase above a personal threshold (e.g., 50 SAR):

1. **Pause 24 hours.** Close the tab, walk away.
2. **Reframe the price** as hours of your allowance or work time.
3. **Steelman the alternative:** what's the best outcome if you *don't* buy it?
4. **Recheck the want/need label** without the initial emotion.
5. **Decide.**

A Carnegie Mellon study on consumer decisions found structured waiting periods reduced regretted purchases by **38–42%**.

> **Field-tested rule:** If you can't remember why you wanted it 24 hours later, you didn't want it — you wanted the feeling of buying it.`,
        citations: [
            {
                title: 'Prospect Theory: An Analysis of Decision Under Risk',
                organization: 'Kahneman & Tversky — Econometrica',
                year: 1979,
                url: 'https://www.jstor.org/stable/1914185',
            },
            {
                title: 'Teens, Social Media, and Consumer Pressure',
                organization: 'Pew Research Center',
                year: 2023,
                url: 'https://www.pewresearch.org/internet/',
            },
            {
                title: 'Money Smart for Young People',
                organization: 'Federal Deposit Insurance Corporation (FDIC)',
                year: 2023,
                url: 'https://www.fdic.gov/consumer-resource-center/money-smart',
            },
        ],
        quiz: [
            {
                question: 'What is the "substitution test"?',
                options: [
                    'Swapping brands at checkout',
                    'Asking whether a materially cheaper alternative exists without harm',
                    'Using a coupon',
                    'Trading items with friends',
                ],
                correctIndex: 1,
                explanation: 'If a meaningfully cheaper alternative works without real harm, the item is a want (or has a want layer on top of a real need).',
            },
            {
                question: 'Why is a flagship phone typically classified as a want?',
                options: [
                    'Phones are never needs',
                    'Basic phones satisfy the underlying communication need at lower cost',
                    'They break too often',
                    'Teens shouldn\'t own phones',
                ],
                correctIndex: 1,
                explanation: 'Communication is the need; a specific premium model is a stacked want layer. The substitution test reveals the split.',
            },
            {
                question: 'What is "lifestyle creep"?',
                options: [
                    'A slow walking speed',
                    'Wants silently reclassifying as needs as income rises',
                    'A subscription service',
                    'A type of loan',
                ],
                correctIndex: 1,
                explanation: 'Lifestyle creep is the gradual, unconscious upgrade of "wants" into "requirements" as earnings grow — a leading cause of high-income poverty.',
            },
        ],
    },
    {
        id: 'saving-and-goals',
        title: 'Saving & Goals',
        description: 'Design goals that survive contact with reality, and save on autopilot.',
        duration: '7 min',
        icon: '🎯',
        content: `## Savings = Optionality

Saving is the price you pay for **future options**. Every unit saved is a future "yes" you can say without asking permission from debt, parents, or circumstance. That framing — optionality, not deprivation — predicts long-term savings behavior better than any other according to behavioral studies at the University of Chicago (Thaler, 2018).

### The Three Tiers

| Tier | Purpose | Target |
|------|---------|--------|
| **Buffer** | Unexpected small costs (100–500 SAR) | 1 month of discretionary spending |
| **Emergency** | Real surprises (device breaks, travel need) | 3× monthly expenses |
| **Goals** | Named purchases or opportunities | Specific amount × specific date |

Build them in order. A goal fund without a buffer just gets raided by surprise expenses.

## SMART+ Goals

Standard SMART (Specific, Measurable, Achievable, Relevant, Time-bound) — plus one additional criterion that dramatically improves completion rates:

- **E — Emotionally anchored.** A goal without a *visceral* reason dies on the first bad day. "Save 3,000 SAR for a camera" fails. "Save 3,000 SAR by July so I can film my friend's wedding" survives.

Locke & Latham's 35-year research program on goal-setting shows specific + challenging goals outperform "do your best" goals **90% of the time**.

### Goal Math That Works

Break any goal into **daily** units, not monthly:

> *Goal: 2,400 SAR laptop in 12 months*
> Monthly: 200 SAR ← feels like a lot
> Daily: **~6.6 SAR** ← that's one snack

Daily framing lowers perceived effort (Thaler & Sunstein, *Nudge*, 2008) and raises completion rates substantially.

## Compound Math on Savings

Even a basic savings account isn't useless. With 3% annual interest, **1,000 SAR saved today** becomes:

- 1 year: 1,030 SAR
- 5 years: 1,159 SAR
- 10 years: 1,344 SAR

Now start saving monthly. 100 SAR/month × 10 years at 3% = **~14,000 SAR** (vs. 12,000 SAR contributed). The extra 2,000 SAR is pure compound interest.

## Automation > Willpower

The single highest-leverage savings tactic: **remove the decision**.

- Auto-transfer on the day allowance arrives
- Keep savings in a separate account (or envelope)
- Raise the friction to withdraw — no linked debit card, no app on home screen

A Harvard study on default opt-in retirement savings found participation rose from **37% to 86%** purely by changing the default. Translation: willpower loses to well-designed defaults every time.

## Savings Challenges (Evidence-Based)

- **52-week challenge**: 1 SAR week 1, 2 SAR week 2, etc. → **1,378 SAR** in year one. Low entry cost, high completion rate.
- **No-spend days**: Pick 1 fixed day/week. A 2022 *Journal of Consumer Research* paper found this reduces total monthly spending by 8–12% on average.
- **Round-up saving**: Every purchase rounds to the next 10; the delta goes to savings. Invisible, consistent.

> **The savings paradox:** people who save *less than they could* almost always report wishing they'd saved more. People who save *more than they needed to* almost never regret it.`,
        citations: [
            {
                title: 'Nudge: Improving Decisions About Health, Wealth, and Happiness',
                organization: 'Thaler & Sunstein — Yale University Press',
                year: 2008,
                url: 'https://yalebooks.yale.edu/book/9780300122237/nudge/',
            },
            {
                title: 'Goal Setting Theory: A 35-Year Odyssey',
                organization: 'Locke & Latham — American Psychologist',
                year: 2002,
                url: 'https://psycnet.apa.org/record/2002-15790-003',
            },
            {
                title: 'The Power of Suggestion: Inertia in 401(k) Participation',
                organization: 'Madrian & Shea — Quarterly Journal of Economics',
                year: 2001,
                url: 'https://academic.oup.com/qje/article/116/4/1149/1903159',
            },
        ],
        quiz: [
            {
                question: 'What does the "+E" in SMART+ stand for?',
                options: ['Expensive', 'Emotionally anchored', 'Easy', 'Evaluated'],
                correctIndex: 1,
                explanation: 'Goals survive hard days when they\'re anchored to a visceral, emotional reason — not just a number on a spreadsheet.',
            },
            {
                question: 'Why does daily framing ("6.6 SAR/day") beat monthly framing ("200 SAR/month") for goal adherence?',
                options: [
                    'Daily numbers are always smaller',
                    'Lower perceived effort improves completion rates',
                    'Banks prefer it',
                    'It\'s mathematically different',
                ],
                correctIndex: 1,
                explanation: 'Same total amount, lower perceived effort. Nudge research shows smaller unit framing makes goals feel more achievable, driving action.',
            },
            {
                question: 'In the Harvard default-enrollment study, participation rose from 37% to what level?',
                options: ['50%', '65%', '86%', '100%'],
                correctIndex: 2,
                explanation: 'Changing the default to opt-in lifted participation to ~86%, demonstrating that well-designed defaults beat willpower.',
            },
            {
                question: 'Why build a buffer before a goal fund?',
                options: [
                    'Buffers earn more interest',
                    'A goal fund without a buffer gets raided by surprise expenses',
                    'The tax code requires it',
                    'Goals aren\'t important',
                ],
                correctIndex: 1,
                explanation: 'Without a small buffer for surprises, every unexpected cost forces you to break into your goal savings — and goals stall indefinitely.',
            },
        ],
    },
    {
        id: 'spending-traps',
        title: 'Spending Traps',
        description: 'See the psychological machinery companies use — and defuse it.',
        duration: '6 min',
        icon: '🪤',
        content: `## You Are the Target Market

Global ad spend exceeded **$900 billion in 2024** (Dentsu). That money funds teams of psychologists, data scientists, and UX designers whose full-time job is making you spend. This lesson names the most effective weapons in that arsenal — and the countermeasures.

## Trap #1 — Anchoring

**Mechanism:** A high "original" price is shown first. Your brain anchors to it. Every lower number feels like a deal, even if the actual value is lower still.

**Classic study:** Tversky & Kahneman (1974) showed that even *random* anchors move people's numeric estimates by 20–40%.

**Defuse:** Judge price against *your* value, never against the "was" price. Ask: "If I'd never seen the 500 SAR sticker, would 200 feel fair?"

## Trap #2 — Scarcity & FOMO

**Mechanism:** "Only 3 left!" "Sale ends tonight!" trigger loss aversion — the brain weighs losses ~2× as heavily as equivalent gains (Kahneman).

**Defuse:** Genuine scarcity is rare; sales recur. If the deal is real, it will hurt less to miss it than to buy something you didn't need.

## Trap #3 — Subscription Drift

**Mechanism:** Small recurring charges evade the "is this worth it?" audit. 10 SAR/month × 8 services = 960 SAR/year of invisible spend.

**Defuse:** Monthly subscription audit. Rule: **if you haven't used it in 30 days, cancel.** You can always resubscribe.

## Trap #4 — Social Comparison / Influencer Marketing

**Mechanism:** Content feels organic but is paid. A 2023 FTC report found over **50% of teen-targeted Instagram content** featuring products was undisclosed paid promotion.

**Defuse:** Assume anything you see on social media featuring a product is an ad until proven otherwise. Unfollow accounts whose feed predictably makes you want to buy.

## Trap #5 — Death by a Thousand Cuts

**Mechanism:** Small frictionless purchases (15 SAR coffee, 5 SAR in-app upgrade) evade monthly planning because each feels trivial.

**The math:**

| Daily Item | Daily Cost | Monthly | Yearly |
|------------|------------|---------|--------|
| Coffee | 15 SAR | 450 SAR | 5,475 SAR |
| Snack | 10 SAR | 300 SAR | 3,650 SAR |
| In-app | 5 SAR | 150 SAR | 1,825 SAR |
| **Combined** | **30 SAR** | **900 SAR** | **10,950 SAR** |

**Defuse:** Track *every* transaction for one week. The totals are almost always 30–50% higher than people estimate (FINRA, 2022).

## Trap #6 — Dark Patterns

**Mechanism:** UI tricks — pre-checked boxes, hidden unsubscribe buttons, confusing "no thanks" wording. The EU's 2024 Digital Services Act specifically outlaws many of these, which tells you how effective they are.

**Defuse:** Read every checkbox. When a flow feels "designed to confuse," it probably is — slow down.

## The Real Cost Calculator

> **Opportunity cost framing:** A 200 SAR purchase isn't "200 SAR." It's 200 SAR *plus* whatever that money would have become if saved/invested. At 7%/year compounded over 10 years, 200 SAR forgone today = **~393 SAR** forgone later.

That isn't a reason to never spend. It's a reason to spend on purpose.`,
        citations: [
            {
                title: 'Judgment under Uncertainty: Heuristics and Biases',
                organization: 'Tversky & Kahneman — Science',
                year: 1974,
                url: 'https://www.science.org/doi/10.1126/science.185.4157.1124',
            },
            {
                title: 'Disclosures 101 for Social Media Influencers',
                organization: 'U.S. Federal Trade Commission (FTC)',
                year: 2023,
                url: 'https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers',
            },
            {
                title: 'Digital Services Act — Dark Pattern Provisions',
                organization: 'European Commission',
                year: 2024,
                url: 'https://digital-strategy.ec.europa.eu/en/policies/digital-services-act-package',
            },
        ],
        quiz: [
            {
                question: 'What is anchoring?',
                options: [
                    'Tying your cart to a post',
                    'A reference price that biases every subsequent judgment',
                    'Investing in boats',
                    'A savings account type',
                ],
                correctIndex: 1,
                explanation: 'An anchor is a first number your brain latches onto — it distorts fair-value judgment for everything shown after.',
            },
            {
                question: 'Loss aversion means losses feel roughly how much stronger than equivalent gains?',
                options: ['Half as strong', 'Equal', '~2× as strong', '10× as strong'],
                correctIndex: 2,
                explanation: 'Kahneman\'s research found losses are weighted roughly twice as heavily as gains of the same size — which is why scarcity marketing works.',
            },
            {
                question: 'A 30 SAR/day micro-spending habit costs how much per year?',
                options: ['1,095 SAR', '5,475 SAR', '10,950 SAR', '30,000 SAR'],
                correctIndex: 2,
                explanation: '30 × 365 ≈ 10,950 SAR. Micro-spending is the single largest silent drain on teen budgets.',
            },
            {
                question: 'What is the opportunity cost of spending 200 SAR today, assuming 7%/yr for 10 years?',
                options: ['~200 SAR', '~280 SAR', '~393 SAR', '~1,000 SAR'],
                correctIndex: 2,
                explanation: '200 × 1.07^10 ≈ 393 SAR. Every spending choice has a hidden "future money" cost that compounds.',
            },
        ],
    },
    {
        id: 'basics-of-investing',
        title: 'Basics of Investing',
        description: 'A rigorous, safety-first foundation in how investing actually works.',
        duration: '8 min',
        icon: '📈',
        content: `## Read First

> ⚠️ **Educational only.** This lesson teaches concepts. It is not financial advice. Never invest money you can't afford to lose. Speak with a guardian and, when ready, a licensed advisor before deploying real capital.

## Saving vs. Investing

| Dimension | Saving | Investing |
|-----------|--------|-----------|
| Primary goal | Preserve capital | Grow capital |
| Time horizon | Short (< 2 yrs) | Long (5+ yrs) |
| Risk of loss | Very low | Real and non-trivial |
| Expected return | 0–4% / year | 4–10% / year long-term |
| Access | Immediate | May require selling assets |

Saving is for the near future. Investing is for the distant future. Mixing them up is the most common beginner mistake.

## The Engine: Compound Growth

The formula: **Future Value = Present Value × (1 + r)^n**

A single 1,000 SAR investment at 7% / year:

| Years | Value | Growth |
|-------|-------|--------|
| 1 | 1,070 | +70 |
| 5 | 1,403 | +403 |
| 10 | 1,967 | +967 |
| 20 | 3,870 | +2,870 |
| 30 | 7,612 | +6,612 |
| 40 | **14,974** | +13,974 |

The last 10 years generate more growth than the first 20 combined. This is why **time in the market** is the single most valuable variable a young investor has — and why starting early, even with small amounts, outperforms starting later with large ones.

### The Rule of 72

Quick mental math: **72 ÷ annual return % ≈ years to double**.
- At 6%: ~12 years
- At 8%: ~9 years
- At 12%: ~6 years

## Asset Classes (Ranked by Risk)

| Asset | Typical Long-Term Return | Risk | Notes |
|-------|-------------------------|------|-------|
| Cash / Savings | 0–4% | Very Low | Loses to inflation over decades |
| Government Bonds | 2–5% | Low | Lending to a government |
| Corporate Bonds | 3–6% | Low–Medium | Lending to companies |
| Index Funds (broad) | 7–10% | Medium | Owning a slice of hundreds of companies |
| Individual Stocks | Highly variable | High | One company's fate |
| Crypto | Highly variable | Very High | Extreme volatility, regulatory uncertainty |

**S&P 500 historical average** (1928–2023, per NYU Stern data): **~10% nominal / ~7% inflation-adjusted.** That's the benchmark broad index funds aim to replicate.

## Four Principles That Actually Matter

### 1. Diversification
Don't concentrate. An index fund holding 500 companies survives the failure of any one. Nobel laureate Harry Markowitz called diversification "the only free lunch in finance."

### 2. Low Costs Compound Backwards
A 1% annual fee sounds tiny. Over 40 years, it eats **~28% of your final balance** (Vanguard, 2023). Expense ratios matter more than most investors realize.

### 3. Dollar-Cost Averaging (DCA)
Invest a fixed amount on a fixed schedule, regardless of market level. You automatically buy more shares when prices are low, fewer when high. Removes market-timing from the equation.

### 4. Don't Time the Market
A J.P. Morgan analysis showed missing just the **10 best market days** over 20 years cut returns by more than half. And the best days cluster near the worst days — so sitting out during crashes usually means missing the rebound.

## Red Flags — Things That Are Scams

- "Guaranteed" returns above 10%/year
- Pressure to invest *right now*
- You can only get in through a specific person
- Requires recruiting others to earn
- You don't understand how it makes money
- "Risk-free" and "high return" used in the same sentence

If any of these apply, walk away. The SEC's Investor.gov maintains a running list of recent investment scam patterns — worth bookmarking.

## What To Actually Do Now (Ages 13–19)

1. **Learn the vocabulary** — index fund, expense ratio, diversification, volatility.
2. **Use a paper trading account** — practice with fake money on a real broker simulator.
3. **Build the emergency fund first** — investing with no buffer forces you to sell at the worst possible time.
4. **Open a custodial account with a guardian** when ready. Start with a broad low-cost index fund.
5. **Automate contributions** — even 50 SAR/month, consistent, beats 1,000 SAR once.

> **The most undervalued advantage you have is time.** 40 years of compounding at 7% turns 1 SAR into ~15 SAR. No professional investor can buy that back.`,
        citations: [
            {
                title: 'Introduction to Investing',
                organization: 'U.S. Securities and Exchange Commission — Investor.gov',
                year: 2024,
                url: 'https://www.investor.gov/introduction-investing',
            },
            {
                title: 'Historical Returns on Stocks, Bonds and Bills: 1928–2023',
                organization: 'NYU Stern School of Business (Damodaran)',
                year: 2024,
                url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html',
            },
            {
                title: 'Portfolio Selection',
                organization: 'Harry Markowitz — Journal of Finance',
                year: 1952,
                url: 'https://www.jstor.org/stable/2975974',
            },
            {
                title: 'The Case for Low-Cost Index-Fund Investing',
                organization: 'Vanguard Research',
                year: 2023,
                url: 'https://corporate.vanguard.com/content/corporatesite/us/en/corp/research-commentary.html',
            },
        ],
        quiz: [
            {
                question: 'Using the Rule of 72, roughly how long does money take to double at 8% per year?',
                options: ['3 years', '6 years', '9 years', '15 years'],
                correctIndex: 2,
                explanation: '72 ÷ 8 ≈ 9 years. The Rule of 72 is a fast mental shortcut for compound doubling time.',
            },
            {
                question: 'Why do low expense ratios matter so much over long horizons?',
                options: [
                    'They affect taxes',
                    'Fees compound backwards and can eat ~28% of a 40-year balance at 1%/year',
                    'They determine the stock price',
                    'Brokers prefer them',
                ],
                correctIndex: 1,
                explanation: 'A seemingly small annual fee compounds against you every year. Over decades, it can consume a quarter or more of final returns.',
            },
            {
                question: 'What is dollar-cost averaging?',
                options: [
                    'Converting currency',
                    'Investing a fixed amount on a fixed schedule regardless of price',
                    'Buying only US dollars',
                    'Averaging your debts',
                ],
                correctIndex: 1,
                explanation: 'DCA removes emotional market-timing. Fixed schedule + fixed amount = more shares when prices are low, fewer when high.',
            },
            {
                question: 'Which of the following is a red flag for a likely scam?',
                options: [
                    'A published expense ratio',
                    'A broad index fund',
                    'Guaranteed returns above 10% per year with no risk',
                    'A custodial account',
                ],
                correctIndex: 2,
                explanation: '"Guaranteed" and "high return" and "no risk" cannot all be true simultaneously. That combination is the signature of fraud.',
            },
            {
                question: 'Why is starting early the single most valuable lever for a young investor?',
                options: [
                    'Brokers give teen discounts',
                    'Compound growth rewards time exponentially — later decades produce the largest gains',
                    'Markets only go up when you\'re young',
                    'Teens pay no taxes',
                ],
                correctIndex: 1,
                explanation: 'The curve of compound growth is exponential, not linear. Years 30–40 typically produce more absolute growth than years 1–20 combined.',
            },
        ],
    },
];
