"use client"

import { useState } from "react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!email) return
    const subject = encodeURIComponent("The Sweeter Workbook — count me in")
    const body = encodeURIComponent(
      `Hi Randy,\n\nPlease add me to the list and send over The Sweeter Workbook.\n\nMy email: ${email}\n\nThank you.`,
    )
    window.location.href = `mailto:randy@apexpodcast.co?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="newsletter" className="px-7 py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid items-center gap-16 border border-foreground/12 bg-warm-cream p-8 md:p-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.72fr)]">
          <div>
            <p className="mb-6 text-sm font-extrabold uppercase tracking-[0.32em] text-sand-dark">
              Free Resource
            </p>
            <h2 className="mb-7 max-w-[720px] font-serif text-[clamp(2.6rem,5.2vw,5.8rem)] font-normal leading-[0.92] tracking-[-0.055em] text-balance">
              The Sweeter Workbook
            </h2>
            <p className="max-w-[650px] text-lg leading-relaxed text-charcoal text-pretty">
              A simple reflection guide built around one belief: your story
              isn&rsquo;t over. Join the list and receive thoughtful updates,
              questions, and resources from the Sweeter After Difficulty world.
            </p>
          </div>

          <div className="border border-foreground/12 bg-cream p-8">
            {submitted ? (
              <div className="flex min-h-[180px] flex-col justify-center">
                <p className="font-serif text-3xl leading-tight">Thank you.</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  You&rsquo;re on the list. Keep an eye on your inbox for the
                  workbook and what&rsquo;s next.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <label
                  htmlFor="email"
                  className="mb-2.5 block text-xs font-extrabold uppercase tracking-[0.24em] text-muted-foreground"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mb-3.5 min-h-[54px] w-full border border-input bg-card px-4 text-base outline-none focus:border-foreground"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-foreground px-7 text-xs font-extrabold uppercase tracking-[0.18em] text-cream transition-colors duration-200 hover:bg-sand hover:text-foreground"
                >
                  Notify Me
                </button>
                <p className="mt-4.5 text-sm leading-relaxed text-muted-foreground">
                  Your request goes straight to randy@apexpodcast.co. We can
                  connect a Kit, Mailchimp, or ConvertKit list anytime you&rsquo;re
                  ready to automate it.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
