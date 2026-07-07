import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { Philosophy } from "@/components/philosophy"
import { Work } from "@/components/work"
import { Newsletter } from "@/components/newsletter"
import { QuoteBand } from "@/components/quote-band"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="overflow-hidden">
      <SiteNav />
      <main>
        <Hero />
        <Philosophy />
        <Work />
        <Newsletter />
        <QuoteBand />
      </main>
      <SiteFooter />
    </div>
  )
}
