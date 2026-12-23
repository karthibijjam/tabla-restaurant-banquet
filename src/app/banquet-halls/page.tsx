import { Phone, MessageCircle } from "lucide-react";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema, getFaqSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site-config";
import { BanquetBookingWizard } from "@/components/banquet/BanquetBookingWizard";

export const metadata = createPageMetadata({
  title: "Banquet & Party Halls in Kukatpally near Metro Pillar 730",
  description:
    "Book spacious AC banquet halls at Tabla Restaurant & Banquet, KPHB Colony, Kukatpally. Ideal for weddings, engagements, birthday parties & corporate events.",
  path: "/banquet-halls",
  keywords: [
    "banquet halls in Kukatpally",
    "party hall KPHB Colony",
    "birthday party hall near Metro Pillar 730",
    "wedding reception hall Kukatpally",
  ],
});

const BANQUET_FAQS = [
  {
    question: "Where is Tabla Banquet Hall located in Kukatpally?",
    answer:
      "Tabla Restaurant & Banquet is located on the 2nd Floor, TSHB Commercial Complex, near Shiva Parvati Theatre, opposite Metro Pillar Number 730, KPHB Colony, Kukatpally, Hyderabad 500072.",
  },
  {
    question: "What events can be hosted at Tabla Banquet Hall?",
    answer:
      "Our AC banquet halls host engagements, wedding receptions, birthday parties, naming ceremonies, family get-togethers, and corporate meetings with customized multicuisine catering.",
  },
  {
    question: "How can I book or enquire about banquet packages?",
    answer:
      "Use the interactive Banquet Quote & Booking tool on this page or call us directly at +91 78425 93399 for availability and customized per-plate packages.",
  },
];

export default function BanquetHallsPage() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Banquet Halls", path: "/banquet-halls" },
          ]),
          getFaqSchema(BANQUET_FAQS),
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="border-b border-gold/25 pb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Grand Celebrations in KPHB
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-foreground">
            Banquet &amp; Party Halls in Kukatpally
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">
            Configure your event hall, guest count, and catering package for an
            instant estimate, or speak directly with our Banquet Manager.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm bg-burgundy px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-burgundy/90"
            >
              <Phone className="h-4 w-4 text-gold-light" />
              <span>Call Banquet Desk: {SITE_CONFIG.phone}</span>
            </a>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-emerald-700 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 hover:bg-emerald-50"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </header>

        {/* Interactive Banquet Booking Wizard */}
        <section id="book-banquet" className="mt-10">
          <BanquetBookingWizard />
        </section>

        {/* Events & FAQs */}
        <section className="mt-14 grid gap-10 lg:grid-cols-2">
          <div className="space-y-4 rounded-sm border border-gold/25 bg-surface p-6">
            <h2 className="font-serif text-2xl font-bold text-burgundy">
              Events We Host
            </h2>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>• Weddings, Engagements &amp; Sangeet Ceremonies</li>
              <li>• Birthday Parties, Anniversaries &amp; Naming Ceremonies</li>
              <li>• Corporate Conferences, Team Lunches &amp; Seminars</li>
              <li>• Customized Veg &amp; Non-Veg Buffet Packages</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-burgundy">
              Frequently Asked Questions
            </h2>
            <dl className="space-y-3">
              {BANQUET_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-sm border border-gold/20 bg-surface p-4"
                >
                  <dt className="font-serif text-base font-semibold text-foreground">
                    {faq.question}
                  </dt>
                  <dd className="mt-1 text-sm text-muted">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </>
  );
}
