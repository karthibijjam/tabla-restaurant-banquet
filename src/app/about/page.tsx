import { createPageMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "About Us — Classic Dining & Hospitality in Kukatpally",
  description:
    "Learn about Tabla Restaurant & Banquet at TSHB Commercial Complex, KPHB Colony, Kukatpally. Our culinary philosophy, hospitality, and landmark location.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="border-b border-gold/25 pb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Our Story
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-foreground">
            About {SITE_CONFIG.name}
          </h1>
        </header>

        <article className="mt-10 space-y-6 text-base leading-relaxed text-muted">
          <p>
            Situated in the bustling heart of Kukatpally at{" "}
            <strong className="text-foreground">
              {SITE_CONFIG.address.full}
            </strong>
            , {SITE_CONFIG.name} brings together classic Indian hospitality,
            time-honored recipes, and spacious banquet facilities under one
            roof.
          </p>
          <p>
            Whether you are joining us for a family dinner after a movie at
            Shiva Parvati Theatre, arriving conveniently via Metro Pillar
            Number 730, or hosting a milestone celebration, our team is
            dedicated to making every moment memorable.
          </p>
        </article>
      </div>
    </>
  );
}
