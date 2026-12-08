import { Phone, ArrowRight } from "lucide-react";
import { PHONE_HREF } from "@/lib/site-data";

export default function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background/95 p-3 backdrop-blur-xl lg:hidden">
      <a href={PHONE_HREF} className="flex items-center justify-center gap-2 rounded-sm border border-foreground py-3.5 text-[13px] font-semibold uppercase tracking-wide">
        <Phone className="h-4 w-4" /> Call us
      </a>
      <a href="#quote" className="flex items-center justify-center gap-2 rounded-sm bg-primary py-3.5 text-[13px] font-semibold uppercase tracking-wide text-primary-foreground">
        Get a price <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}