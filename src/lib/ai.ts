import OpenAI from 'openai';

// ---------------------------------------------------------------------------
// OpenAI client — initialised lazily so missing key never crashes the import
// ---------------------------------------------------------------------------
let _client: OpenAI | null = null;

function getClient(): OpenAI | null {
    if (!process.env.OPENAI_API_KEY) return null;
    if (!_client) {
        _client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
    return _client;
}

const MODEL = 'gpt-4o-mini';

// ---------------------------------------------------------------------------
// Demo-mode fallback responses
// ---------------------------------------------------------------------------
const DEMO_BUDGET_RESPONSES = [
    "Great question! Based on your allowance, I'd suggest the 50/30/20 rule: 50% for needs (school supplies, transport), 30% for wants (entertainment, snacks), and 20% for savings. This is a popular budgeting method recommended by financial experts. **[Demo Mode]**",
    "That's a smart goal! To save for it, try setting aside a fixed amount each week. Even small amounts add up over time. For example, saving 20 SAR per week gives you 1,040 SAR in a year! **[Demo Mode]**",
    "Here's a tip: Track your spending for one week before making a budget. You might be surprised where your money goes! Many teens find they spend more on snacks and drinks than they realized. **[Demo Mode]**",
    "A good budgeting strategy is to separate your money into categories as soon as you receive your allowance. You could use envelopes (physical or digital) for each category. This is called the 'envelope method'. **[Demo Mode]**",
    "Remember, a budget isn't about restricting yourself — it's about making sure your money goes where YOU want it to go. Think of it as a spending plan that puts you in control! **[Demo Mode]**",
];

const DEMO_ASK_RESPONSES: Record<
    string,
    { summary: string; keyPoints: string[]; example: string; safetyNote: string; sources: string[] }
> = {
    default: {
        summary:
            "Financial literacy is the ability to understand and use various financial skills, including personal financial management, budgeting, and saving. It's one of the most important life skills you can develop as a teenager.",
        keyPoints: [
            'Start with the basics: income, expenses, savings, and goals',
            'Understanding the difference between needs and wants helps you make better spending decisions',
            'Compound interest means your savings can grow over time — the earlier you start, the better',
            'A budget is simply a plan for how you will use your money',
        ],
        example:
            "If you receive 500 SAR monthly allowance and save 20% (100 SAR), you'll have 1,200 SAR saved in just one year!",
        safetyNote:
            'This is educational information only — not professional financial advice. Always discuss major financial decisions with a parent or guardian.',
        sources: [
            'Khan Academy — Personal Finance Course (khanacademy.org)',
            'Jump$tart Coalition for Personal Financial Literacy (jumpstart.org)',
            'Consumer Financial Protection Bureau — Youth Resources (consumerfinance.gov)',
        ],
    },
};

let responseIndex = 0;

export function getDemoBudgetResponse(): string {
    const response = DEMO_BUDGET_RESPONSES[responseIndex % DEMO_BUDGET_RESPONSES.length];
    responseIndex++;
    return response;
}

export function getDemoAskResponse(question: string) {
    return {
        ...DEMO_ASK_RESPONSES.default,
        summary: `Regarding "${question.slice(0, 50)}...": ${DEMO_ASK_RESPONSES.default.summary}`,
    };
}

// ---------------------------------------------------------------------------
// OpenAI-powered calls
// ---------------------------------------------------------------------------

/**
 * Budget chatbot — returns a plain-text response string.
 */
export async function callAI(
    messages: { role: string; content: string }[],
    systemPrompt: string,
): Promise<string> {
    const client = getClient();
    if (!client) return getDemoBudgetResponse();

    try {
        const completion = await client.chat.completions.create({
            model: MODEL,
            temperature: 0.4,
            max_tokens: 1000,
            messages: [
                { role: 'system', content: systemPrompt },
                ...messages.map((m) => ({
                    role: m.role as 'user' | 'assistant',
                    content: m.content,
                })),
            ],
        });

        return completion.choices[0]?.message?.content || getDemoBudgetResponse();
    } catch (error) {
        console.error('OpenAI budget call failed:', error);
        return getDemoBudgetResponse();
    }
}

/**
 * Ask AI — returns a structured JSON response.
 */
export async function callAIStructured(
    question: string,
    systemPrompt: string,
): Promise<{ summary: string; keyPoints: string[]; example: string; safetyNote: string; sources: string[] }> {
    const client = getClient();
    if (!client) return getDemoAskResponse(question);

    try {
        const completion = await client.chat.completions.create({
            model: MODEL,
            temperature: 0.4,
            max_tokens: 1500,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: question },
            ],
        });

        const content = completion.choices[0]?.message?.content;
        if (!content) return getDemoAskResponse(question);

        try {
            return JSON.parse(content);
        } catch {
            // AI didn't return valid JSON — wrap the plain text
            return {
                summary: content,
                keyPoints: [],
                example: '',
                safetyNote: 'This is educational information only — not professional financial advice.',
                sources: [],
            };
        }
    } catch (error) {
        console.error('OpenAI ask call failed:', error);
        return getDemoAskResponse(question);
    }
}

export function isDemoMode(): boolean {
    return !process.env.OPENAI_API_KEY;
}
