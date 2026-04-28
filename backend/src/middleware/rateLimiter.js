import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Initialize Redis using environment variables
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

// Global Rate Limiter: 80 requests per 20 seconds (Safely supports 10+ page refreshes without banning normal use)
const globalLimiter = new Ratelimit({
  redis: redis,
  limiter: Ratelimit.slidingWindow(80, "20 s"),
  analytics: true,
  prefix: "@upstash/ratelimit/global"
});

// Auth Rate Limiter: 5 requests per 20 seconds (Strict restriction for brute-forcing login/signup)
const authLimiter = new Ratelimit({
  redis: redis,
  limiter: Ratelimit.slidingWindow(5, "20 s"),
  analytics: true,
  prefix: "@upstash/ratelimit/auth"
});

const handleRateLimit = async (limiter, req, res, next) => {
  try {
    const ip = req.headers["x-forwarded-for"] || req.connection?.remoteAddress || "anonymous";
    const { success, limit, reset, remaining } = await limiter.limit(ip);

    res.setHeader("X-RateLimit-Limit", limit);
    res.setHeader("X-RateLimit-Remaining", remaining);
    res.setHeader("X-RateLimit-Reset", reset);

    if (!success) {
      return res.status(429).json({
        success: false,
        message: "Too many requests. Please try again later.",
      });
    }

    next();
  } catch (error) {
    console.error("Rate limiting error:", error);
    next();
  }
};

export const rateLimiterMiddleware = (req, res, next) => handleRateLimit(globalLimiter, req, res, next);
export const authLimiterMiddleware = (req, res, next) => handleRateLimit(authLimiter, req, res, next);
