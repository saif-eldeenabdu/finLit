import { NextRequest, NextResponse } from 'next/server';
import { callAIStructured, isDemoMode, getDemoAskResponse } from '@/lib/ai';
import { checkRateLimit } from '@/lib/rate-limiter';

const SYSTEM_PROMPT = `You are a financial education AI assistant for teenagers.
Your goal is to help young people aged 13-18 understand money, budgeting, and basic economics.

RULES:
1. Explain concepts in clear, simple language suitable for teenagers.
2. Use relatable examples (allowances, part-time jobs, saving for gadgets/games).
3. NEVER provide personalized investing advice or recommend specific investments or financial products.
4. NEVER tell users to take out loans, use credit cards, or engage in risky financial behavior.
5. If asked about investing, explain ONLY basic concepts and strongly recommend consulting a parent/guardian or professional.
6. No promises of profit, no "get rich quick" language.
7. Always include a safety note reminding users this is educational, not professional financial advice.
8. When relevant, encourage consulting a parent, guardian, or financial professional.
9. Suggest real, verifiable sources when possible (organisations, not fabricated links).

RESPONSE FORMAT — return ONLY valid JSON, no markdown fences, no extra text:
{
  "summary": "A clear, concise summary of the answer (2-3 sentences max)",
  "keyPoints": ["Key point 1", "Key point 2", "Key point 3", "Key point 4"],
  "example": "A practical, relatable example for a teenager",
  "safetyNote": "Important disclaimers or safety information",
  "sources": ["Organisation/Website Name 1", "Organisation/Website Name 2", "Organisation/Website Name 3"]
}`;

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
        const { question } = body;

        if (!question || typeof question !== 'string') {
            return NextResponse.json({ error: 'Invalid question' }, { status: 400 });
        }

        const sanitizedQuestion = question.slice(0, 500);

        if (isDemoMode()) {
            const response = getDemoAskResponse(sanitizedQuestion);
            return NextResponse.json({ ...response, isDemo: true });
        }

        const response = await callAIStructured(sanitizedQuestion, SYSTEM_PROMPT);
        return NextResponse.json({ ...response, isDemo: false });
    } catch (error) {
        console.error('Ask AI error:', error);
        const fallback = getDemoAskResponse('your question');
        return NextResponse.json({ ...fallback, isDemo: true });
    }
}
