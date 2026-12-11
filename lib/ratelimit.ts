import { db } from "./db";
import { RateLimit } from "./models";
// Persistent (MongoDB-backed, auto-expiring) rate limiter; works across serverless instances.
export async function limited(key: string, max: number, windowMs: number) {
  await db();
  const n = await RateLimit.countDocuments({ key, at: { $gte: new Date(Date.now() - windowMs) } });
  if (n >= max) return true;
  await RateLimit.create({ key }); return false;
}
