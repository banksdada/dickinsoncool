import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";

// One enquiry = one email, sent through Resend from the server. No database:
// the enquiry is the email.
//
// Env (Coolify → resource → Environment Variables, runtime):
//   RESEND_API_KEY  required — resend.com → API Keys
//   ENQUIRY_TO      optional — defaults to the address published on the site
//   ENQUIRY_FROM    optional — must be a sender verified in Resend
const Enquiry = z.object({
  name: z.string().min(1).max(100),
  email: z.string().max(150).email(),
  phone: z.string().min(5).max(30),
  service: z.string().max(60),
  customer_type: z.string().max(30),
  postcode: z.string().max(10),
  waste_type: z.string().max(60),
  skip_size: z.string().max(60),
  message: z.string().max(2000).optional().default(""),
  turnstile_token: z.string().optional(),
});

const body = (d) =>
  [
    `New enquiry from ${d.name}`,
    ``,
    `Service:        ${d.service}`,
    `Customer type:  ${d.customer_type}`,
    `Skip size:      ${d.skip_size || "-"}`,
    `Waste type:     ${d.waste_type || "-"}`,
    `Postcode:       ${d.postcode || "-"}`,
    `Telephone:      ${d.phone}`,
    `Email:          ${d.email}`,
    ``,
    `Message:`,
    d.message || "(none)",
  ].join("\n");


// Abuse guards on this cost endpoint (global_test.md #1): per-IP rate
// limit, a 10-minute per-email cooldown, and a daily send cap that
// hard-stops. In-memory per isolate — on Cloudflare a fresh isolate
// starts empty, so this is the cheap first line; move the counters to
// KV/Durable Objects if enquiry volume ever grows.
const ipHits = new Map(); // ip -> timestamps (ms)
const emailHits = new Map(); // email -> timestamps (ms)
let dayStamp = "";
let dayCount = 0;
const HOUR_MS = 3_600_000;
const TEN_MIN_MS = 600_000;

function guardEnquiry(ip, email) {
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (today !== dayStamp) {
    dayStamp = today;
    dayCount = 0;
  }
  const dailyCap = parseInt(process.env.ENQUIRY_DAILY_CAP || "100", 10);
  if (dayCount >= dailyCap) {
    console.error(`[ALERT] enquiry daily cap reached (${dailyCap}/day) — hard-stopped`);
    throw new Error("We're experiencing high demand — please call us instead.");
  }
  const ipCap = parseInt(process.env.ENQUIRY_IP_HOURLY_CAP || "5", 10);
  const recentIp = (ipHits.get(ip) || []).filter((t) => now - t < HOUR_MS);
  if (recentIp.length >= ipCap) {
    throw new Error("Too many enquiries from your connection — please try again later.");
  }
  const recentEmail = (emailHits.get(email) || []).filter((t) => now - t < TEN_MIN_MS);
  if (recentEmail.length >= 1) {
    throw new Error("You've just sent an enquiry — please wait a few minutes before sending another.");
  }
  recentIp.push(now);
  ipHits.set(ip, recentIp);
  recentEmail.push(now);
  emailHits.set(email, recentEmail);
  dayCount++;
}

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((input) => Enquiry.parse(input))
  .handler(async ({ data }) => {
    let ip = "unknown";
    try {
      ip = getRequestIP({ xForwardedFor: true }) || "unknown";
    } catch {
      // No request context (e.g. a test call) — the daily cap still applies.
    }
    guardEnquiry(ip, data.email.toLowerCase());

    // Cloudflare Turnstile (global_test.md #4): enforced only when
    // TURNSTILE_SECRET_KEY is set; the widget key is VITE_TURNSTILE_SITE_KEY.
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    if (turnstileSecret) {
      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: data.turnstile_token || "",
          remoteip: ip,
        }),
      });
      const verifyJson = await verifyRes.json().catch(() => ({}));
      if (!verifyJson.success) {
        console.error("[ALERT] Turnstile verification failed", verifyJson["error-codes"]);
        throw new Error("Bot check failed — please try again.");
      }
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not set — enquiry not sent");
      throw new Error("Enquiry is not configured");
    }
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM || "J Dickinson website <onboarding@resend.dev>",
        to: [process.env.ENQUIRY_TO || "sales@jdickinson.co.uk"],
        reply_to: [data.email],
        subject: `Website enquiry: ${data.service} — ${data.name}`,
        text: body(data),
      }),
    });
    if (!res.ok) {
      console.error(`Resend ${res.status}: ${await res.text()}`);
      throw new Error("Could not send the enquiry");
    }
    return { ok: true };
  });
