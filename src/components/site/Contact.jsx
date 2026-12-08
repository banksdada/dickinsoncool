import ContactInfo from "./ContactInfo";
import EnquiryForm from "./EnquiryForm";
import Reveal from "./Reveal";

export default function Contact({ prefill }) {
  return (
    <section id="contact" className="bg-primary py-24 text-white sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5"><ContactInfo /></Reveal>
        <Reveal delay={0.1} className="lg:col-span-7"><EnquiryForm prefill={prefill} /></Reveal>
      </div>
    </section>
  );
}