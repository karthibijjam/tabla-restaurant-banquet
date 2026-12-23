import { Star, ExternalLink, Quote } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";
import { ClassicDivider } from "@/components/ui/Motion3D";

const GUEST_REVIEWS = [
  {
    name: "Srinivas Rao",
    occasion: "Family Dinner • KPHB Colony",
    rating: 5,
    text: "One of the best family restaurants near Metro Pillar 730. The Chicken Fry Piece Biryani and Guthi Vankaya are consistently delicious with generous portions.",
  },
  {
    name: "Anusha Reddy",
    occasion: "Birthday Banquet • 110 Guests",
    rating: 5,
    text: "Hosted our daughter's birthday party at Tabla Banquet Hall. Clean AC hall, warm hospitality, and everyone loved the Hyderabadi Dum Biryani and starters.",
  },
  {
    name: "Karthik Varma",
    occasion: "Corporate Team Lunch",
    rating: 4,
    text: "Very convenient location opposite Kukatpally Metro. Great value for money (around ₹800 for two) and spacious seating for large office groups.",
  },
];

export function GoogleReviewsSection() {
  return (
    <section className="bg-surface-dark px-4 py-16 text-background sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-black/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-light">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            <span>4.0★ Rated Across 3,500+ Local Guest Reviews</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
            Loved by Families &amp; Event Hosts in Kukatpally
          </h2>
          <ClassicDivider className="mt-4" />
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {GUEST_REVIEWS.map((review) => (
            <Tilt3DCard
              key={review.name}
              className="flex h-full flex-col justify-between rounded-sm border border-gold/25 bg-black/35 p-6 backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-gold text-gold"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-gold/40" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-background/85">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-gold/15 pt-3">
                <p className="font-serif text-base font-semibold text-gold-light">
                  {review.name}
                </p>
                <p className="text-xs text-background/60">{review.occasion}</p>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={SITE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold hover:text-gold-light"
          >
            <span>Read &amp; Leave Reviews on Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
