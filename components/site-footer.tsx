export function SiteFooter() {
  return (
    <footer className="border-t border-foreground/12 bg-cream px-7 py-10 text-muted-foreground">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-7 text-xs font-bold uppercase tracking-[0.18em]">
        <span>&copy; 2026 Randy Highsmith</span>
        <a
          href="mailto:randy@apexpodcast.co"
          className="transition-colors duration-200 hover:text-foreground"
        >
          randy@apexpodcast.co
        </a>
        <span>Sweeter After Difficulty · Apex Podcast Co.</span>
      </div>
    </footer>
  )
}
