import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/banquet-halls", label: "Banquet Halls" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold/25 bg-surface-dark/95 text-background backdrop-blur-md">
      {/* Top local SEO & quick-action bar */}
      <div className="border-b border-gold/15 bg-black/30 px-4 py-1.5 text-xs text-gold-light">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
            <span>
              2nd Floor, TSHB Commercial Complex, Opp. Metro Pillar 730,
              Kukatpally
            </span>
          </p>
          <a
            href={SITE_CONFIG.phoneHref}
            className="flex items-center gap-1.5 font-medium hover:text-white transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-gold" />
            <span>{SITE_CONFIG.phoneFormatted}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        <Link href="/" className="group flex flex-col">
          <span className="font-serif text-2xl font-bold tracking-wide text-gold transition-colors group-hover:text-gold-light">
            TABLA
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-background/80">
            Restaurant &amp; Banquet
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium tracking-wide text-background/90 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href={SITE_CONFIG.phoneHref}
            className="hidden items-center gap-1.5 rounded-sm border border-gold/60 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-gold transition-colors hover:bg-gold/10 sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call {SITE_CONFIG.phone}</span>
          </a>
          <Link
            href="/banquet-halls#book-banquet"
            className="rounded-sm border border-gold bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-wider text-surface-dark transition-all hover:bg-gold-light"
          >
            Book Banquet
          </Link>
        </div>
      </nav>
    </header>
  );
}
