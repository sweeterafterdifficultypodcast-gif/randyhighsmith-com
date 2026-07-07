const beliefs = [
  {
    number: "01",
    title: "Meaning first.",
    body: "Content matters most when it helps people understand their own lives more clearly.",
  },
  {
    number: "02",
    title: "Voice matters.",
    body: "The right conversation can uncover the part of someone they forgot was still there.",
  },
  {
    number: "03",
    title: "Difficulty can become direction.",
    body: "The hardest chapters can become the source of wisdom, courage, service, and connection.",
  },
]

export function Philosophy() {
  return (
    <section id="about" className="px-7 py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-14 grid items-start gap-16 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-6 text-sm font-extrabold uppercase tracking-[0.32em] text-sand-dark">
              The Philosophy
            </p>
            <h2 className="font-serif text-[clamp(2.6rem,5.2vw,5.8rem)] font-normal leading-[0.92] tracking-[-0.055em] text-balance">
              Honest stories. Better questions. Deeper work.
            </h2>
          </div>
          <p className="max-w-[670px] text-lg leading-relaxed text-charcoal text-pretty">
            Randy Highsmith&rsquo;s work lives at the intersection of story,
            recovery, creativity, production, and human transformation. Whether
            through a podcast, a stage, a coaching session, or a client project,
            the mission is the same: help people say the true thing clearly
            enough that someone else feels less alone.
          </p>
        </div>

        <div className="grid border-l border-t border-foreground/15 md:grid-cols-3">
          {beliefs.map((belief) => (
            <article
              key={belief.number}
              className="flex min-h-[260px] flex-col justify-between border-b border-r border-foreground/15 p-8"
            >
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-sand-dark">
                  {belief.number}
                </p>
                <h3 className="mb-4 mt-7 font-serif text-3xl font-normal leading-none tracking-[-0.03em]">
                  {belief.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {belief.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
