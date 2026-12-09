import { createServerFn } from "@tanstack/react-start";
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

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((input) => Enquiry.parse(input))
  .handler(async ({ data }) => {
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
