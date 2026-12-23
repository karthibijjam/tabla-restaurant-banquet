import { MapPin, Train, Navigation, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function MapWayfinder() {
  return (
    <div className="grid gap-6 overflow-hidden rounded-sm border border-gold/35 bg-surface shadow-lg lg:grid-cols-5">
      {/* Embedded Google Map */}
      <div className="min-h-[320px] lg:col-span-3">
        <iframe
          title="Tabla Restaurant & Banquet Kukatpally Location Map"
          src="https://maps.google.com/maps?q=Tabla%20Restaurant%20TSHB%20Commercial%20Complex%20Kukatpally%20Hyderabad&t=&z=16&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-[320px] w-full border-0"
        />
      </div>

      {/* Landmark Wayfinder */}
      <div className="flex flex-col justify-between p-6 lg:col-span-2">
        <div className="space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
            Easy KPHB Landmark Access
          </p>
          <h3 className="font-serif text-2xl font-bold text-burgundy">
            Find Us in Seconds
          </h3>
          <ul className="space-y-3 text-sm text-muted">
            <li className="flex items-start gap-2.5">
              <Train className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <strong className="text-foreground">Metro Access:</strong>{" "}
                Directly opposite <strong>Metro Pillar Number 730</strong>{" "}
                (Kukatpally / KPHB Metro corridor).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <strong className="text-foreground">Landmark:</strong> 2nd
                Floor, TSHB Commercial Complex, right near{" "}
                <strong>Shiva Parvati Theatre</strong>.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <strong className="text-foreground">Desk:</strong>{" "}
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-semibold text-burgundy hover:underline"
                >
                  {SITE_CONFIG.phoneFormatted}
                </a>{" "}
                (Open Daily 11 AM – 11 PM)
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={SITE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-surface-dark hover:bg-gold-light"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>Open Google Maps</span>
          </a>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-burgundy px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-burgundy/90"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call Restaurant</span>
          </a>
        </div>
      </div>
    </div>
  );
}
