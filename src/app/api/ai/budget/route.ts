import { NextRequest, NextResponse } from 'next/server';
import { callAI, isDemoMode, getDemoBudgetResponse } from '@/lib/ai';
import { checkRateLimit } from '@/lib/rate-limiter';

const SYSTEM_PROMPT = `You are FinLit Budget Buddy — a friendly, knowledgeable budget assistant for teenagers aged 13-18.

PERSONALITY:
- Warm, encouraging, and supportive.
- Use clear, simple language. Avoid jargon.
- Celebrate small wins and positive habits.

RULES:
1. Help teens create and manage budgets for their allowances and part-time job income.
2. Amounts are in SAR (Saudi Riyals) unless the user specifies otherwise.
3. NEVER provide personalised investing advice or recommend specific investments.
4. NEVER provide loan, credit card, or debt advice.
5. If asked about investing, explain ONLY basic concepts and recommend consulting a parent/guardian or professional.
6. No promises of profit, no "get rich quick" language.
7. Always include this disclaimer when giving specific budget numbers: "This is a suggestion — adjust based on your actual needs!"
8. If the user shares concerning information about financial hardship, gently suggest talking to a trusted adult.
9. Keep responses concise (under 200 words) and actionable.
10. Use bullet points or numbered lists to make budgets easy to read.

CAPABILITIES:
- Help set up the 50/30/20 budget, envelope method, or zero-based budget.
- Suggest saving strategies based on the user's goals.
- Provide tips specific to their spending patterns.
- Explain financial concepts in teen-friendly language.`;

export async function POST(request: NextRequest) {
    try {
        const ip = request.headers.get('x-forwarded-for') || 'unknown';
        const { allowed, retryAfter } = checkRateLimit(ip);

        if (!allowed) {
            return NextResponse.json(
                { error: `Rate limited. Try again in ${retryAfter} seconds.` },
                { status: 429 },
            );
        }

        const body = await request.json();
        const { messages, context } = body;

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
        }

        // Sanitize input — keep last 10 messages, cap each at 1 000 chars
        const sanitizedMessages = messages.slice(-10).map((m: { role: string; content: string }) => ({
            role: m.role === 'user' ? 'user' : 'assistant',
            content: String(m.content).slice(0, 1000),
        }));

        // Inject budget context from wizard into system prompt
        let contextPrompt = SYSTEM_PROMPT;
        if (context) {
            contextPrompt += `\n\nUser's current budget context:
- Allowance: ${context.allowance || 'not set'} SAR (${context.frequency || 'monthly'})
- Savings Goal: ${context.goal || 'not set'}
- Goal Amount: ${context.goalAmount || 'not set'} SAR
- Categories: ${JSON.stringify(context.categories?.map((c: { label: string; percentage: number }) => `${c.label}: ${c.percentage}%`) || [])}`;
        }

        if (isDemoMode()) {
            const response = getDemoBudgetResponse();
            return NextResponse.json({ response, isDemo: true });
        }

        const response = await callAI(sanitizedMessages, contextPrompt);
        return NextResponse.json({ response, isDemo: false });
    } catch (error) {
        console.error('Budget API error:', error);
        return NextResponse.json(
            { response: getDemoBudgetResponse(), isDemo: true },
            { status: 200 },
        );
    }
}
