import { useEffect, useRef, useState } from "react";

const TURNSTILE_SITEKEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { submitEnquiry } from "@/lib/server-fns";
import { SERVICE_OPTIONS, WASTE_TYPES, SKIPS, PHONE } from "@/lib/site-data";

const EMPTY = { name: "", email: "", phone: "", service: "Skip hire", customer_type: "Domestic", postcode: "", waste_type: "", skip_size: "", message: "" };
const field = "mt-2 h-12 w-full border-0 border-b border-foreground/20 bg-transparent px-0 text-[16px] outline-none transition focus:border-primary";

export default function EnquiryForm({ prefill }) {
  const [form, setForm] = useState(EMPTY);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef(null);

  // Cloudflare Turnstile widget (global_test.md #4) — only when a site key
  // is configured; server-side verification is gated on the secret key.
  useEffect(() => {
    if (!TURNSTILE_SITEKEY || !turnstileRef.current) return;
    let cancelled = false;
    const render = () => {
      if (cancelled || !turnstileRef.current || !window.turnstile) return;
      window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITEKEY,
        callback: (t) => setTurnstileToken(t),
        "expired-callback": () => setTurnstileToken(""),
      });
    };
    if (window.turnstile) {
      render();
    } else if (!document.querySelector('script[src*="turnstile/v0/api.js"]')) {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      s.async = true;
      s.defer = true;
      s.onload = render;
      document.head.appendChild(s);
    } else {
      const iv = setInterval(() => { if (window.turnstile) { clearInterval(iv); render(); } }, 200);
    }
    return () => { cancelled = true; };
  }, []);

  useEffect(() => { if (prefill) setForm((f) => ({ ...f, ...prefill })); }, [prefill]);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!consent) { setError("Please agree to our privacy policy before continuing."); return; }
    setError(""); setStatus("sending");
    try {
      await submitEnquiry({ data: { ...form, turnstile_token: turnstileToken || undefined } });
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError(`Something went wrong sending your enquiry. Please call us on ${PHONE}.`);
    }
  };

  if (status === "sent") {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-md bg-card p-10 text-card-foreground">
        <CheckCircle2 className="h-10 w-10 text-primary" />
        <h3 className="mt-6 text-[28px] font-bold">Thanks, {form.name.split(" ")[0]}.</h3>
        <p className="mt-3 text-[16px] text-muted-foreground">Your enquiry has been received. Our team will be in touch within 24 hours with your price. Need it sooner? Call {PHONE}.</p>
        <button onClick={() => { setForm(EMPTY); setConsent(false); setStatus("idle"); }} className="mt-8 border-b border-foreground pb-1 text-[14px] font-semibold">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form id="quote" onSubmit={submit} className="scroll-mt-28 rounded-md bg-card p-7 text-card-foreground sm:p-10">
      <p className="eyebrow text-primary">Request a free quote</p>
      <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <label className="block"><span className="text-[13px] font-semibold">Your name *</span><input required maxLength={100} value={form.name} onChange={set("name")} className={field} /></label>
        <label className="block"><span className="text-[13px] font-semibold">Your email *</span><input required type="email" maxLength={150} value={form.email} onChange={set("email")} className={field} /></label>
        <label className="block"><span className="text-[13px] font-semibold">Your telephone *</span><input required type="tel" maxLength={30} value={form.phone} onChange={set("phone")} className={field} /></label>
        <label className="block"><span className="text-[13px] font-semibold">Service interested in *</span>
          <select value={form.service} onChange={set("service")} className={field}>{SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select></label>
        <label className="block"><span className="text-[13px] font-semibold">I'm a</span>
          <select value={form.customer_type} onChange={set("customer_type")} className={field}><option value="Domestic">Homeowner</option><option value="Commercial">Business / trade</option></select></label>
        <label className="block"><span className="text-[13px] font-semibold">Delivery postcode</span><input maxLength={10} value={form.postcode} onChange={set("postcode")} className={`${field} font-mono uppercase`} /></label>
        <label className="block"><span className="text-[13px] font-semibold">Waste type</span>
          <select value={form.waste_type} onChange={set("waste_type")} className={field}><option value="">Not sure</option>{WASTE_TYPES.map((w) => <option key={w}>{w}</option>)}</select></label>
        <label className="block"><span className="text-[13px] font-semibold">Skip size</span>
          <select value={form.skip_size} onChange={set("skip_size")} className={field}><option value="">Help me choose</option>{SKIPS.map((s) => <option key={s.id}>{s.name}</option>)}</select></label>
        <label className="block sm:col-span-2"><span className="text-[13px] font-semibold">Anything else we should know?</span>
          <textarea rows={2} maxLength={1000} value={form.message} onChange={set("message")} className={`${field} h-auto resize-none py-3`} /></label>
      </div>
      <label className="mt-6 flex items-start gap-3 text-[13px] text-muted-foreground">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[hsl(var(--primary))]" />
        <span>Please tick this box to agree to our <a href="https://www.jdickinson.co.uk/privacy-policy/" target="_blank" rel="noopener noreferrer" className="underline">privacy policy</a> before continuing. We do not sell or share your data with any other companies.</span>
      </label>
      {TURNSTILE_SITEKEY && <div ref={turnstileRef} className="mt-6" />}
      {error && <p className="mt-4 text-[14px] text-primary">{error}</p>}
      <button disabled={status === "sending"} className="group mt-7 flex w-full items-center justify-center gap-2 rounded-sm bg-primary py-4 text-[14px] font-semibold uppercase tracking-wide text-primary-foreground transition hover:bg-primary/90 disabled:opacity-70">
        {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Send my quote request <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
      </button>
    </form>
  );
}