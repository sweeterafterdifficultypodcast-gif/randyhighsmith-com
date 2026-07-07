const brands = [
  {
    label: "Podcast · Community · Story",
    title: "Sweeter After Difficulty",
    body: "Conversations about resilience, recovery, identity, discipline, faith, creativity, and the hard chapters that become something meaningful.",
  },
  {
    label: "Production · Coaching · Strategy",
    title: "Apex Podcast Co.",
    body: "Boutique podcast production and content coaching for people who want to find their authentic voice and turn conversations into meaningful media.",
  },
]

export function Work() {
  return (
    <section id="work" className="bg-foreground px-7 py-28 text-cream">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-14 grid items-start gap-16 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-6 text-sm font-extrabold uppercase tracking-[0.32em] text-sand">
              The Work
            </p>
            <h2 className="font-serif text-[clamp(2.6rem,5.2vw,5.8rem)] font-normal leading-[0.92] tracking-[-0.055em] text-balance">
              Two brands. One throughline.
            </h2>
          </div>
          <p className="max-w-[670px] text-lg leading-relaxed text-cream/80 text-pretty">
            Sweeter After Difficulty explores transformation through real human
            stories. Apex Podcast Co. helps people and organizations create
            authentic conversations with professional production and thoughtful
            guidance.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {brands.map((brand) => (
            <article
              key={brand.title}
              className="flex min-h-[420px] flex-col justify-between border border-cream/15 bg-cream/[0.06] p-10 transition duration-200 hover:-translate-y-1 hover:border-sand/50"
            >
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-sand">
                  {brand.label}
                </p>
                <h3 className="mb-6 mt-4 font-serif text-[clamp(2.4rem,4vw,4.2rem)] font-normal leading-[0.95] tracking-[-0.05em]">
                  {brand.title}
                </h3>
                <p className="max-w-[520px] leading-relaxed text-cream/80">
                  {brand.body}
                </p>
              </div>
              <a
                href="#"
                className="mt-9 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-sand"
              >
                Coming Soon <span aria-hidden="true">&rarr;</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
