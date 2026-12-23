import Link from "next/link";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-surface-dark text-background/90">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        {/* Brand & Description */}
        <div>
          <h2 className="font-serif text-2xl font-bold tracking-wide text-gold">
            {SITE_CONFIG.name}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-background/75">
            {SITE_CONFIG.description}
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-gold-light">
            <Clock className="h-4 w-4 shrink-0 text-gold" />
            <span>Open Daily: {SITE_CONFIG.openingHours.display}</span>
          </p>
        </div>

        {/* Quick Navigation */}
        <div>
          <h3 className="font-serif text-lg font-semibold text-gold">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-gold transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-gold transition-colors">
                Multicuisine Menu
              </Link>
            </li>
            <li>
              <Link
                href="/banquet-halls"
                className="hover:text-gold transition-colors"
              >
                Banquet &amp; Party Halls in Kukatpally
              </Link>
            </li>
            <li>
              <Link
                href="/gallery"
                className="hover:text-gold transition-colors"
              >
                Photo Gallery
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gold transition-colors">
                About Tabla
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-gold transition-colors"
              >
                Reservations &amp; Directions
              </Link>
            </li>
          </ul>
        </div>

        {/* Local SEO NAP & Directions */}
        <div>
          <h3 className="font-serif text-lg font-semibold text-gold">
            Visit Us in Kukatpally
          </h3>
          <address className="mt-4 space-y-3 text-sm not-italic text-background/80">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{SITE_CONFIG.address.full}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-medium text-gold-light hover:underline"
              >
                {SITE_CONFIG.phoneFormatted}
              </a>
            </p>
            <p>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-gold hover:text-gold-light transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-gold/15 px-4 py-5 text-center text-xs text-background/60">
        <p>
          &copy; 2026 {SITE_CONFIG.name}. All rights
          reserved. | Serving Kukatpally, KPHB Colony &amp; Hyderabad.
        </p>
      </div>
    </footer>
  );
}
