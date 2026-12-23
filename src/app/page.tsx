import Link from "next/link";
import {
  Phone,
  Sparkles,
  Users,
  UtensilsCrossed,
  Star,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { createPageMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/site-config";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";
import { Reveal3D, ClassicDivider } from "@/components/ui/Motion3D";
import { GoogleReviewsSection } from "@/components/reviews/GoogleReviewsSection";
import { MapWayfinder } from "@/components/location/MapWayfinder";
import { LeadCaptureForm } from "@/components/leads/LeadCaptureForm";

export const metadata = createPageMetadata({
  title: "Best Restaurant & Banquet Hall in Kukatpally, Hyderabad",
  description:
    "Visit Tabla Restaurant & Banquet at TSHB Commercial Complex, opposite Metro Pillar 730, Kukatpally. Authentic Hyderabadi Biryani, Andhra & North Indian dining & AC banquet halls.",
  path: "/",
});

const SIGNATURE_DISHES = [
  {
    name: "Special Chicken Fry Piece Biryani",
    tag: "Kukatpally Bestseller",
    price: "₹340",
    desc: "Aromatic Hyderabadi basmati rice topped with crispy spiced Andhra-style chicken fry pieces.",
  },
  {
    name: "Hyderabadi Chicken Dum Biryani",
    tag: "Royal Nizami",
    price: "₹310",
    desc: "Slow-cooked saffron dum biryani with tender marinated chicken, caramelized onions & mint.",
  },
  {
    name: "Guthi Vankaya & Andhra Specials",
    tag: "Traditional Classic",
    price: "₹240",
    desc: "Authentic stuffed brinjal curry, Kodi Kura, and homestyle Andhra spice blends.",
  },
];

const BANQUET_SPACES = [
  {
    name: "Royal Darbar Banquet Hall",
    capacity: "150 – 300 Guests",
    ideal: "Weddings, Receptions & Grand Sangeet",
    features: "Pillarless AC Hall • Stage & LED • Valet Parking",
  },
  {
    name: "Nizam Celebration Hall",
    capacity: "60 – 150 Guests",
    ideal: "Engagements, Birthdays & Anniversaries",
    features: "Custom Buffet • DJ & Sound • Private Dining",
  },
  {
    name: "Executive Dining Lounge",
    capacity: "25 – 60 Guests",
    ideal: "Corporate Meets, Naming Ceremonies & Kitty Parties",
    features: "AV Projector Ready • Dedicated Waitstaff",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-20 pb-20">
      {/* 1. Classic Luxury Dual-Audience Hero */}
      <section className="relative overflow-hidden bg-surface-dark px-4 py-20 text-background sm:px-6 lg:px-8 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(200,155,60,0.18),_transparent_60%)]"
        />
        <div className="relative mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-black/40 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-light">
            <MapPin className="h-3.5 w-3.5 text-gold" />
            <span>
              Kukatpally • Opp. Metro Pillar 730 • Near Shiva Parvati Theatre
            </span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {SITE_CONFIG.name}
          </h1>
          <ClassicDivider className="mt-5" />

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-background/80 sm:text-lg">
            Timeless Hyderabadi &amp; Andhra fine dining paired with grand AC
            banquet halls in KPHB Colony, Hyderabad. Crafted for unforgettable
            family dinners and milestone celebrations.
          </p>

          {/* Dual-Audience CTAs */}
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/banquet-halls#book-banquet"
              className="inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-surface-dark shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-gold-light"
            >
              <Sparkles className="h-4 w-4" />
              <span>Book Banquet Hall</span>
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm bg-burgundy px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-burgundy/90"
            >
              <Phone className="h-4 w-4 text-gold-light" />
              <span>Call {SITE_CONFIG.phone}</span>
            </a>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-sm border border-gold/60 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-gold transition-colors hover:bg-gold/10"
            >
              <UtensilsCrossed className="h-4 w-4" />
              <span>Explore Menu</span>
            </Link>
          </div>

          {/* Trust & Quick Facts Bar */}
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 border-t border-gold/20 pt-8 sm:grid-cols-4">
            <div>
              <p className="flex items-center justify-center gap-1 font-serif text-2xl font-bold text-gold">
                <span>4.0</span>
                <Star className="h-4 w-4 fill-gold text-gold" />
              </p>
              <p className="mt-1 text-xs text-background/70">
                3,500+ Local Reviews
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-gold">
                25 – 300
              </p>
              <p className="mt-1 text-xs text-background/70">
                Banquet Guest Capacity
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-gold">₹800</p>
              <p className="mt-1 text-xs text-background/70">
                Approx. Cost for Two
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-gold">
                11 AM – 11 PM
              </p>
              <p className="mt-1 text-xs text-background/70">
                Open All 7 Days
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Culinary Highlights */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal3D>
          <header className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Culinary Excellence
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Signature Hyderabadi &amp; Andhra Classics
            </h2>
            <ClassicDivider className="mt-3" />
          </header>
        </Reveal3D>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <Reveal3D key={dish.name} delay={idx * 0.08}>
              <Tilt3DCard className="flex h-full flex-col justify-between rounded-sm border border-gold/35 bg-surface p-6 shadow-md hover:border-gold hover:shadow-xl">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-sm bg-gold/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-burgundy">
                      {dish.tag}
                    </span>
                    <span className="font-serif text-lg font-bold text-burgundy">
                      {dish.price}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold text-foreground">
                    {dish.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {dish.desc}
                  </p>
                </div>
                <Link
                  href="/menu"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-burgundy hover:text-gold"
                >
                  <span>View Full Menu</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      {/* 3. Banquet Halls Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal3D>
          <header className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Weddings • Birthdays • Corporate Events
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Grand AC Banquet Halls in Kukatpally
            </h2>
            <ClassicDivider className="mt-3" />
          </header>
        </Reveal3D>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {BANQUET_SPACES.map((hall, idx) => (
            <Reveal3D key={hall.name} delay={idx * 0.08}>
              <Tilt3DCard className="flex h-full flex-col justify-between rounded-sm border border-burgundy/25 bg-surface p-6 shadow-md hover:border-burgundy">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold">
                    <Users className="h-4 w-4 text-burgundy" />
                    <span>{hall.capacity}</span>
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-bold text-burgundy">
                    {hall.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    {hall.ideal}
                  </p>
                  <p className="mt-2 text-xs text-muted">{hall.features}</p>
                </div>
                <Link
                  href="/banquet-halls#book-banquet"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm bg-burgundy px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-burgundy/90"
                >
                  <span>Calculate Quote &amp; Book</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      {/* 4. Google Reviews Social Proof */}
      <GoogleReviewsSection />

      {/* 5. Embedded Google Map & Wayfinder */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal3D>
          <header className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Visit Tabla Today
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Opposite Metro Pillar 730, KPHB Colony
            </h2>
            <ClassicDivider className="mt-3" />
          </header>
          <MapWayfinder />
        </Reveal3D>
      </section>

      {/* 6. Direct Table & Banquet Lead Form */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal3D>
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Reserve Your Table or Banquet Hall
            </h2>
            <p className="mt-2 text-sm text-muted">
              Request an instant callback or call{" "}
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-semibold text-burgundy hover:underline"
              >
                {SITE_CONFIG.phoneFormatted}
              </a>
              .
            </p>
          </div>
          <div className="mt-8">
            <LeadCaptureForm />
          </div>
        </Reveal3D>
      </section>
    </div>
  );
}
