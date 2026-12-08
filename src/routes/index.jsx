import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import SiteHeader from "@/components/site/SiteHeader";
import Hero from "@/components/site/Hero";
import AboutIntro from "@/components/site/AboutIntro";
import SkipRange from "@/components/site/SkipRange";
import WhyChoose from "@/components/site/WhyChoose";
import Process from "@/components/site/Process";
import Services from "@/components/site/Services";
import Environment from "@/components/site/Environment";
import Pricing from "@/components/site/Pricing";
import Reviews from "@/components/site/Reviews";
import Areas from "@/components/site/Areas";
import Faqs from "@/components/site/Faqs";
import Commitment from "@/components/site/Commitment";
import Contact from "@/components/site/Contact";
import SiteFooter from "@/components/site/SiteFooter";
import MobileCtaBar from "@/components/site/MobileCtaBar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Skip Hire Bolton | Fast, Affordable Local Skip Hire | J Dickinson & Sons" },
      { name: "description", content: "Family-run skip hire in Bolton since 1939. Next-day delivery, fair price guarantee and a 0% to landfill goal across Greater Manchester." },
    ],
  }),
  component: Home,
});

function Home() {
  const [prefill, setPrefill] = useState(null);

  const startQuote = (data) => {
    setPrefill((p) => ({ ...(p || {}), ...data }));
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero onQuote={startQuote} />
        <AboutIntro />
        <SkipRange onSelect={(skip_size) => startQuote({ skip_size, service: "Skip hire" })} />
        <WhyChoose />
        <Process />
        <Services onEnquire={startQuote} />
        <Environment />
        <Pricing />
        <Reviews />
        <Areas />
        <Faqs />
        <Commitment />
        <Contact prefill={prefill} />
      </main>
      <SiteFooter />
      <MobileCtaBar />
    </div>
  );
}