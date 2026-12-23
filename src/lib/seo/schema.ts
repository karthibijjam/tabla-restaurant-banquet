import { SITE_CONFIG } from "@/lib/site-config";

export function getRestaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "EventVenue", "LocalBusiness"],
    "@id": `${SITE_CONFIG.url}/#restaurant`,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phoneFormatted,
    email: SITE_CONFIG.email,
    priceRange: SITE_CONFIG.priceRange,
    servesCuisine: SITE_CONFIG.cuisines,
    acceptsReservations: "True",
    hasMap: SITE_CONFIG.googleMapsUrl,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.0",
      bestRating: "5",
      ratingCount: "3500",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.locality,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: SITE_CONFIG.openingHours.opens,
        closes: SITE_CONFIG.openingHours.closes,
      },
    ],
    areaServed: SITE_CONFIG.areaServed.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    potentialAction: [
      {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_CONFIG.url}/contact#reserve`,
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
        result: {
          "@type": "FoodEstablishmentReservation",
          name: "Table & Banquet Reservation",
        },
      },
    ],
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE_CONFIG.url).toString(),
    })),
  };
}

export function getFaqSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
