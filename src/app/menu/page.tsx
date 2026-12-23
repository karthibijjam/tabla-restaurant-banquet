import { Phone } from "lucide-react";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site-config";
import { InteractiveMenu } from "@/components/menu/InteractiveMenu";
import { ClassicDivider } from "@/components/ui/Motion3D";

export const metadata = createPageMetadata({
  title: "Menu — Hyderabadi Biryani, Andhra & North Indian Multicuisine",
  description:
    "Explore the Tabla Restaurant & Banquet menu in Kukatpally, Hyderabad. Authentic Hyderabadi Dum Biryani, Chicken Fry Piece Biryani, Guthi Vankaya, Tandoor & Chinese dishes.",
  path: "/menu",
  keywords: [
    "Tabla restaurant menu Kukatpally",
    "Chicken Fry Piece Biryani Kukatpally",
    "Hyderabadi biryani KPHB",
    "best family restaurant Kukatpally",
  ],
});

export default function MenuPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Menu", path: "/menu" },
        ])}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="border-b border-gold/25 pb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Culinary Heritage • Approx. ₹800 for Two
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-foreground">
            Tabla Multicuisine Menu
          </h1>
          <ClassicDivider className="mt-3" />
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">
            Filter by cuisine, vegetarian/non-vegetarian preference, or search
            your favorite Hyderabadi Biryani and Andhra delicacies.
          </p>
          <div className="mt-5">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm bg-burgundy px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-burgundy/90"
            >
              <Phone className="h-3.5 w-3.5 text-gold-light" />
              <span>Book a Table / Order Takeaway: {SITE_CONFIG.phone}</span>
            </a>
          </div>
        </header>

        <section className="mt-10">
          <InteractiveMenu />
        </section>
      </div>
    </>
  );
}
