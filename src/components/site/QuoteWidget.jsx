import { useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { WASTE_TYPES, PHONE, PHONE_HREF } from "@/lib/site-data";

export default function QuoteWidget({ onQuote }) {
  const [customerType, setCustomerType] = useState("Domestic");
  const [postcode, setPostcode] = useState("");
  const [wasteType, setWasteType] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!postcode.trim() || !wasteType) {
      setError("Please add your delivery postcode and waste type.");
      return;
    }
    setError("");
    onQuote({ postcode: postcode.trim().toUpperCase(), waste_type: wasteType, customer_type: customerType });
  };

  return (
    <form onSubmit={submit} className="rounded-md bg-card p-6 text-card-foreground shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] sm:p-8">
      <div className="flex items-center justify-between">
        <p className="eyebrow text-muted-foreground">Instant quote</p>
        <p className="font-mono text-[11px] text-primary">Next-day delivery</p>
      </div>
      <h2 className="mt-3 text-2xl font-bold">Get a price in 30 seconds</h2>

      <div className="mt-6 grid grid-cols-2 rounded-sm bg-muted p-1" role="radiogroup" aria-label="Customer type">
        {["Domestic", "Commercial"].map((t) => (
          <button key={t} type="button" role="radio" aria-checked={customerType === t} onClick={() => setCustomerType(t)}
            className={`rounded-[3px] py-2.5 text-[13px] font-semibold transition ${customerType === t ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
            {t === "Domestic" ? "Home" : "Business & trade"}
          </button>
        ))}
      </div>

      <label className="mt-5 block">
        <span className="text-[13px] font-semibold">Delivery postcode</span>
        <input value={postcode} onChange={(e) => setPostcode(e.target.value)} placeholder="e.g. BL6 5BN" maxLength={10}
          className="mt-2 h-12 w-full rounded-sm border border-input bg-background px-4 font-mono text-[15px] uppercase outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15" />
      </label>
      <label className="mt-4 block">
        <span className="text-[13px] font-semibold">Waste type</span>
        <select value={wasteType} onChange={(e) => setWasteType(e.target.value)}
          className="mt-2 h-12 w-full rounded-sm border border-input bg-background px-4 text-[15px] outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15">
          <option value="">Choose waste type</option>
          {WASTE_TYPES.map((w) => <option key={w}>{w}</option>)}
        </select>
      </label>
      {error && <p className="mt-3 text-[13px] text-primary">{error}</p>}

      <button type="submit" className="group mt-6 flex h-13 w-full items-center justify-center gap-2 rounded-sm bg-primary py-4 text-[14px] font-semibold uppercase tracking-wide text-primary-foreground transition hover:bg-primary/90">
        Get a price <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
      <a href={PHONE_HREF} className="mt-4 flex items-center justify-center gap-2 text-[13px] text-muted-foreground hover:text-foreground">
        <Phone className="h-3.5 w-3.5" /> Prefer to talk? Call <span className="font-semibold text-foreground">{PHONE}</span>
      </a>
    </form>
  );
}