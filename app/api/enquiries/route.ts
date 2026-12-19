import { enquiry } from "@/lib/enquiry";
import { salesEmail } from "@/lib/contact";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
let limiter: Ratelimit | undefined;
export async function POST(req: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status });
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return fail(415);
  if (Number(req.headers.get("content-length")) > 16000) return fail(413);
  const result = enquiry.safeParse(await req.json().catch(() => null));
  if (!result.success) return fail(400);
  const {
    RESEND_API_KEY,
    ENQUIRY_FROM,
    ENQUIRY_TO,
    UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN,
  } = process.env;
  if (
    !RESEND_API_KEY ||
    !ENQUIRY_FROM ||
    !UPSTASH_REDIS_REST_URL ||
    !UPSTASH_REDIS_REST_TOKEN
  )
    return fail(503);
  try {
    limiter ??= new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "solar",
    });
    const ip =
      req.headers.get("x-vercel-forwarded-for") ??
      req.headers.get("x-forwarded-for")?.split(",")[0] ??
      "local";
    if (!(await limiter.limit(ip)).success) return fail(429);
    const data = result.data;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: "Bearer " + RESEND_API_KEY,
        "Content-Type": "application/json",
        "Idempotency-Key":
          "solar-" +
          Buffer.from(
            await crypto.subtle.digest(
              "SHA-256",
              new TextEncoder().encode(JSON.stringify(data)),
            ),
          ).toString("hex"),
      },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: [ENQUIRY_TO || salesEmail],
        subject: data.property + " solar enquiry",
        text: Object.entries(data)
          .filter(([, v]) => v)
          .map(([k, v]) => k + ": " + v)
          .join("\n"),
      }),
    });
    if (!response.ok || !(await response.json()).id) return fail(502);
    return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
}
