import { useEffect, useState } from "react";
import { Phone, Menu, Star, Clock } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import Logo from "./Logo";
import { NAV, PHONE, PHONE_HREF } from "@/lib/site-data";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href="#contact" className="block bg-ink py-2.5 text-center text-[12px] font-medium text-white/85 transition-colors hover:text-white">
        <span className="mr-2 rounded-sm bg-accent px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">Businesses</span>
        New simpler recycling rules are now in effect. <span className="underline decoration-accent underline-offset-4">Book your free waste audit today</span>
      </a>
      <div className="hidden border-b border-border bg-background lg:block">
        <div className="container-x flex h-9 items-center justify-between font-mono text-[11px] text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="flex text-accent">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3 w-3 fill-current" />)}</span>
            4.6 on Google · Highly rated by our clients
          </span>
          <span className="flex items-center gap-2"><Clock className="h-3 w-3" />Office hours: Mon–Fri 7:00am–5:30pm · Sat 7:00am–12:00pm</span>
        </div>
      </div>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-border bg-background/90 backdrop-blur-xl" : "bg-background"}`}>
        <div className="container-x flex h-[76px] items-center justify-between gap-6">
          <Logo />
          <nav className="hidden items-center gap-6 xl:flex">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="whitespace-nowrap text-[14px] font-medium text-foreground/75 transition-colors hover:text-primary">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={PHONE_HREF} className="hidden items-center gap-2 whitespace-nowrap font-heading text-[15px] font-bold md:flex xl:hidden 2xl:flex">
              <Phone className="h-4 w-4 text-primary" />{PHONE}
            </a>
            <a href="#quote" className="hidden whitespace-nowrap rounded-sm bg-primary px-5 py-3 text-[13px] font-semibold uppercase tracking-wide text-primary-foreground transition hover:bg-primary/90 sm:inline-flex">
              Get a price
            </a>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button className="grid h-11 w-11 place-items-center rounded-sm border border-border xl:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[320px] bg-background">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <nav className="mt-10 flex flex-col">
                  {NAV.map((n) => (
                    <a key={n.label} href={n.href} onClick={() => setOpen(false)} className="border-b border-border py-4 font-heading text-lg font-semibold">{n.label}</a>
                  ))}
                </nav>
                <a href={PHONE_HREF} className="mt-8 flex items-center gap-2 font-heading text-xl font-bold"><Phone className="h-5 w-5 text-primary" />{PHONE}</a>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}