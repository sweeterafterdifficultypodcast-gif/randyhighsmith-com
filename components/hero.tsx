export function Hero() {
  return (
    <header className="relative flex min-h-screen items-center px-7 pb-18 pt-32">
      {/* decorative ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-18vw] top-24 h-[56vw] min-h-[560px] w-[56vw] min-w-[560px] rounded-full border border-sand/25"
      />
      <div className="relative z-[1] mx-auto grid w-full max-w-[1240px] items-end gap-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.72fr)]">
        <div>
          <p className="mb-6 text-sm font-extrabold uppercase tracking-[0.32em] text-sand-dark">
            Producer · Coach · Speaker · Storyteller
          </p>
          <h1 className="max-w-[920px] font-serif text-[clamp(4.3rem,11vw,10.5rem)] font-normal leading-[0.86] tracking-[-0.075em] text-balance">
            Your story isn&rsquo;t over.
          </h1>
          <p className="mt-8 max-w-[670px] text-[clamp(1.1rem,1.5vw,1.32rem)] leading-relaxed text-charcoal text-pretty">
            I help people find meaning, discover their authentic voice, and turn
            honest conversations into work that changes lives.
          </p>
          <div className="mt-10 flex flex-wrap gap-3.5">
            <a
              href="#newsletter"
              className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-foreground bg-foreground px-7 text-xs font-extrabold uppercase tracking-[0.18em] text-cream transition-colors duration-200 hover:border-sand hover:bg-sand hover:text-foreground"
            >
              Get the Free Workbook
            </a>
            <a
              href="#work"
              className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-foreground/35 px-7 text-xs font-extrabold uppercase tracking-[0.18em] text-foreground transition-colors duration-200 hover:border-foreground hover:bg-foreground hover:text-cream"
            >
              Explore the Work
            </a>
          </div>
        </div>

        <aside className="relative flex min-h-[560px] flex-col justify-between overflow-hidden bg-foreground p-8 text-cream shadow-[0_24px_90px_rgba(13,13,13,0.18)]">
          <img
            src="/images/randy-portrait.png"
            alt="Portrait of Randy Highsmith"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-95"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground via-foreground/35 to-foreground/70"
          />
          <div className="relative z-[1] flex items-start justify-between gap-6">
            <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-sand">
              Randy Highsmith
            </span>
            <span className="text-sm text-cream/60">2026</span>
          </div>
          <div className="relative z-[1] border-t border-cream/20 pt-7">
            <p className="leading-relaxed text-cream/80">
              Home of Sweeter After Difficulty, Apex Podcast Co., speaking,
              coaching, production, and story-driven projects rooted in one
              belief: meaningful conversations can change a life.
            </p>
          </div>
        </aside>
      </div>
    </header>
  )
}
