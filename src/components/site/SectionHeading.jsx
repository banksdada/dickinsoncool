import Reveal from "./Reveal";

export default function SectionHeading({ index, eyebrow, title, accent, intro, light = false, children }) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        <p className={`eyebrow flex items-center gap-3 ${light ? "text-white/60" : "text-muted-foreground"}`}>
          {index && <span className="text-primary">{index}</span>}
          <span className={`h-px w-8 ${light ? "bg-white/30" : "bg-foreground/25"}`} />
          {eyebrow}
        </p>
        <h2 className={`mt-5 text-[34px] font-bold leading-[1.05] sm:text-[46px] ${light ? "text-white" : ""}`}>
          {title} {accent && <span className={`serif-accent ${light ? "text-accent" : "text-primary"}`}>{accent}</span>}
        </h2>
      </div>
      {(intro || children) && (
        <div className={`text-[17px] leading-relaxed lg:col-span-5 lg:pt-10 ${light ? "text-white/70" : "text-muted-foreground"}`}>
          {intro && <p>{intro}</p>}
          {children}
        </div>
      )}
    </Reveal>
  );
}