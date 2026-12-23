import { createPageMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site-config";
import { LeadCaptureForm } from "@/components/leads/LeadCaptureForm";
import { MapWayfinder } from "@/components/location/MapWayfinder";
import { ClassicDivider } from "@/components/ui/Motion3D";

export const metadata = createPageMetadata({
  title: "Contact, Reservations & Directions — Kukatpally, Hyderabad",
  description:
    "Book a table or banquet hall at Tabla Restaurant & Banquet, Kukatpally. Call 07842593399 or visit 2nd Floor, TSHB Commercial Complex, opposite Metro Pillar 730.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        <header className="border-b border-gold/25 pb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Reservations &amp; Directions
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-foreground">
            Contact {SITE_CONFIG.name}
          </h1>
          <ClassicDivider className="mt-3" />
        </header>

        <MapWayfinder />

        <section id="reserve" className="mx-auto max-w-3xl">
          <h2 className="mb-4 text-center font-serif text-2xl font-bold text-burgundy">
            Reserve a Table or Banquet Hall
          </h2>
          <LeadCaptureForm defaultInquiryType="table" />
        </section>
      </div>
    </>
  );
}
