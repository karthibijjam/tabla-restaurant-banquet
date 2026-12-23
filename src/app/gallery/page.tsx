import { createPageMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Photo Gallery — Restaurant Ambience & Banquet Halls",
  description:
    "View photos of Tabla Restaurant & Banquet in Kukatpally, Hyderabad — classic dining interiors, grand banquet halls, and signature dishes.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="border-b border-gold/25 pb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Visual Showcase
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-foreground">
            Ambience &amp; Banquet Gallery
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">
            Gallery grid structure ready for curated Google Maps image
            references of Tabla Restaurant &amp; Banquet.{" "}
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-burgundy underline"
            >
              View on Google Maps
            </a>
            .
          </p>
        </header>

        <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Main Dining Hall",
            "Grand Banquet Hall",
            "Signature Hyderabadi Biryani",
            "Tandoor & Starters",
            "Event Stage & Decor",
            "TSHB Complex Entrance",
          ].map((slot) => (
            <div
              key={slot}
              className="flex aspect-[4/3] items-center justify-center rounded-sm border border-dashed border-gold/50 bg-surface p-6 text-center text-sm font-medium text-muted"
            >
              {slot} (Google Maps Reference)
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
