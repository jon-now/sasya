import { Request, Response, NextFunction } from "express";

interface RequestRecord {
  count: number;
  resetTime: number;
}

const ipRequests = new Map<string, RequestRecord>();
const WINDOW_MS = 60 * 1000; // 1 minute window
const MAX_REQUESTS = 120; // 120 requests per minute per IP

export function apiRateLimiter(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || "unknown_ip";
  const now = Date.now();

  const record = ipRequests.get(ip) || { count: 0, resetTime: now + WINDOW_MS };

  if (now > record.resetTime) {
    record.count = 1;
    record.resetTime = now + WINDOW_MS;
  } else {
    record.count++;
  }

  ipRequests.set(ip, record);

  // Set standard RateLimit headers
  res.setHeader("X-RateLimit-Limit", MAX_REQUESTS.toString());
  res.setHeader("X-RateLimit-Remaining", Math.max(0, MAX_REQUESTS - record.count).toString());
  res.setHeader("X-RateLimit-Reset", Math.ceil(record.resetTime / 1000).toString());

  if (record.count > MAX_REQUESTS) {
    return res.status(429).json({
      error: "Too many requests. Please slow down.",
      retryAfterSeconds: Math.ceil((record.resetTime - now) / 1000),
    });
  }

  next();
}
