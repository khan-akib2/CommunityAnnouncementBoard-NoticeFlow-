/**
 * In-memory rate limiter — max 5 attempts per IP per 15 minutes.
 * NOTE: On serverless (Vercel), this resets per cold start per instance.
 * This is still effective as a basic brute-force deterrent.
 * For production-grade limiting, replace with Upstash Redis.
 */
const store = new Map();

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

export function checkRateLimit(ip) {
  try {
    const now = Date.now();
    const key = ip || "unknown";
    const entry = store.get(key);

    if (!entry || now - entry.start > WINDOW_MS) {
      store.set(key, { count: 1, start: now });
      return { allowed: true, remaining: MAX_ATTEMPTS - 1 };
    }

    if (entry.count >= MAX_ATTEMPTS) {
      const retryAfter = Math.ceil((WINDOW_MS - (now - entry.start)) / 1000);
      return { allowed: false, retryAfter };
    }

    entry.count += 1;
    return { allowed: true, remaining: MAX_ATTEMPTS - entry.count };
  } catch {
    // Fail open — never block login due to rate limiter error
    return { allowed: true, remaining: MAX_ATTEMPTS };
  }
}

export function resetRateLimit(ip) {
  try {
    store.delete(ip || "unknown");
  } catch {}
}
