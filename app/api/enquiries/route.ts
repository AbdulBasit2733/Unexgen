import { enquiry } from "../../../lib/enquiry.ts";
import { sendEnquiry } from "../../../lib/enquiry-mail.ts";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
let limiter: Ratelimit | undefined;
const maxBytes = 16000;
export async function POST(req: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status });
  if (
    req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return fail(415);
  if (Number(req.headers.get("content-length")) > maxBytes) return fail(413);
  if (!req.body) return fail(400);
  let payload: unknown;
  try {
    // A streamed request may not include Content-Length.
    const reader = req.body.getReader();
    const bytes = new Uint8Array(maxBytes);
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (size + value.length > maxBytes) {
        await reader.cancel();
        return fail(413);
      }
      bytes.set(value, size);
      size += value.length;
    }
    payload = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)),
    );
  } catch {
    return fail(400);
  }
  const result = enquiry.safeParse(payload);
  if (!result.success) {
    const errors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && key !== "website")
        errors[key] ??= issue.message;
    }
    return Response.json({ ok: false, errors }, { status: 400 });
  }
  const password = process.env.SMTP_PASS;
  if (!password) return fail(503);
  const ip =
    (
      req.headers.get("x-vercel-forwarded-for") ??
      req.headers.get("x-forwarded-for")
    )
      ?.split(",")[0]
      .trim() || "local";
  try {
    if (!(await allowSubmission(ip))) return fail(429);
  } catch {
    console.error("Enquiry rate limiter unavailable");
    return fail(503);
  }
  try {
    await sendEnquiry(result.data, password);
    return Response.json({ ok: true });
  } catch (error) {
    // Avoid logging credentials, SMTP responses or customer details.
    console.error(
      "Enquiry delivery failed",
      error instanceof Error && "code" in error ? error.code : "SMTP",
    );
    return fail(502);
  }
}

// Single-instance fallback when shared Redis limits are not configured.
const attempts = new Map<string, number[]>();
async function allowSubmission(ip: string) {
  const { UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = process.env;
  if (UPSTASH_REDIS_REST_URL || UPSTASH_REDIS_REST_TOKEN) {
    if (!UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN)
      throw new Error("Incomplete Redis configuration");
    limiter ??= new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "solar",
    });
    return (await limiter.limit(ip)).success;
  }
  const now = Date.now();
  const cutoff = now - 600000;
  // Map order tracks the last accepted attempt for each address.
  for (const [key, times] of attempts) {
    if (times[times.length - 1] > cutoff) break;
    attempts.delete(key);
  }
  const recent = (attempts.get(ip) ?? []).filter((time) => time > cutoff);
  if (recent.length >= 5 || (!recent.length && attempts.size >= 10000))
    return false;
  attempts.delete(ip);
  attempts.set(ip, [...recent, now]);
  return true;
}
