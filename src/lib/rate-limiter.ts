const rateLimit = new Map<string, { count: number; resetTime: number }>();

const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 10; // 10 requests per minute

export function checkRateLimit(identifier: string): { allowed: boolean; retryAfter?: number } {
    const now = Date.now();
    const entry = rateLimit.get(identifier);

    if (!entry || now > entry.resetTime) {
        rateLimit.set(identifier, { count: 1, resetTime: now + WINDOW_MS });
        return { allowed: true };
    }

    if (entry.count >= MAX_REQUESTS) {
        const retryAfter = Math.ceil((entry.resetTime - now) / 1000);
        return { allowed: false, retryAfter };
    }

    entry.count++;
    return { allowed: true };
}

// Cleanup old entries periodically
if (typeof setInterval !== 'undefined') {
    setInterval(() => {
        const now = Date.now();
        Array.from(rateLimit.entries()).forEach(([key, value]) => {
            if (now > value.resetTime) {
                rateLimit.delete(key);
            }
        });
    }, 5 * 60 * 1000);
}
