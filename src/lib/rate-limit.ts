import "server-only";

/**
 * Simple sliding-window in-memory rate limiter.
 * Sufficient for a single-admin portfolio on one Vercel region;
 * swap for @upstash/ratelimit if horizontal scale is needed.
 */
const buckets = new Map<string, number[]>();

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 5;

export function checkRateLimit(key: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  const attempts = (buckets.get(key) ?? []).filter((t) => t > windowStart);

  if (attempts.length >= MAX_ATTEMPTS) {
    const oldest = attempts[0];
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((oldest + WINDOW_MS - now) / 1000),
    };
  }

  attempts.push(now);
  buckets.set(key, attempts);

  // Periodic cleanup to avoid unbounded growth
  if (buckets.size > 1000) {
    for (const [k, v] of buckets) {
      if (!v.some((t) => t > windowStart)) buckets.delete(k);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimit(key: string) {
  buckets.delete(key);
}
