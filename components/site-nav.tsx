const links = [
  { label: "About", href: "#about" },
  { label: "The Work", href: "#work" },
  { label: "Workbook", href: "#newsletter" },
  { label: "Contact", href: "mailto:randy@apexpodcast.co" },
]

export function SiteNav() {
  return (
    <nav className="fixed left-0 top-0 z-10 w-full border-b border-foreground/10 bg-cream/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-7 px-7 py-4">
        <a
          href="#"
          className="font-serif text-base uppercase leading-tight tracking-[0.18em]"
        >
          Randy
          <br />
          Highsmith
        </a>
        <div className="hidden items-center gap-7 text-xs font-bold uppercase tracking-[0.22em] md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
