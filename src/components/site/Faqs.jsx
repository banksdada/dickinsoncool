import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "./Reveal";
import { FAQS, PHONE, PHONE_HREF } from "@/lib/site-data";

export default function Faqs() {
  return (
    <section id="faqs" className="py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow flex items-center gap-3 text-muted-foreground"><span className="text-primary">09</span><span className="h-px w-8 bg-foreground/25" />FAQs</p>
            <h2 className="mt-5 text-[34px] font-bold leading-[1.05] sm:text-[46px]">Bolton skip hire <span className="serif-accent text-primary">FAQs</span></h2>
            <p className="mt-5 text-[17px] text-muted-foreground">Got questions about our Bolton skip hire? See if we’ve answered them below.</p>
            <a href={PHONE_HREF} className="mt-8 inline-block border-b border-foreground pb-1 text-[14px] font-semibold hover:border-primary hover:text-primary">Still unsure? Call {PHONE}</a>
          </div>
        </Reveal>
        <Accordion type="single" collapsible className="border-t border-border lg:col-span-8">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="py-6 text-left font-heading text-[18px] font-semibold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="space-y-3 pb-6 text-[16px] leading-relaxed text-muted-foreground">
                {f.a.map((p) => <p key={p}>{p}</p>)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}