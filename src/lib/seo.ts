type Address = {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
};

type BreadcrumbItem = {
  name: string;
  path: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

export const seoDefaults = {
  siteName: "ScholarX",
  siteUrl: "https://www.scholarx.com",
  defaultTitle: "ScholarX | Live Webinars, Workshops, and Conferences",
  defaultDescription:
    "Join expert-led webinars, workshops, and conferences. Learn live, grow skills, and connect with communities on ScholarX.",
  defaultImage:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=630&fit=crop",
  twitterHandle: "@ScholarX",
  locale: "en_US",
  logoPath: "/apple-touch-icon.png",
  business: {
    name: "ScholarX",
    legalName: "ScholarX Learning Inc.",
    phone: "+1-415-555-0199",
    email: "hello@scholarx.com",
    address: {
      streetAddress: "123 Market Street",
      addressLocality: "San Francisco",
      addressRegion: "CA",
      postalCode: "94103",
      addressCountry: "US",
    } satisfies Address,
    geo: {
      latitude: "37.7749",
      longitude: "-122.4194",
    },
    hours: [
      {
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    serviceAreas: [
      "San Francisco Bay Area",
      "New York City Metro",
      "Austin, TX",
      "Remote teams across the United States",
    ],
    socialProfiles: [
      "https://www.linkedin.com/company/scholarx",
      "https://twitter.com/scholarx",
      "https://www.youtube.com/@scholarx",
    ],
  },
};

export const getSiteUrl = () =>
  typeof window !== "undefined" ? window.location.origin : seoDefaults.siteUrl;

export const absoluteUrl = (path: string) => new URL(path, getSiteUrl()).toString();

const buildPostalAddress = (address: Address) => ({
  "@type": "PostalAddress",
  streetAddress: address.streetAddress,
  addressLocality: address.addressLocality,
  addressRegion: address.addressRegion,
  postalCode: address.postalCode,
  addressCountry: address.addressCountry,
});

export const buildOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: seoDefaults.business.name,
  legalName: seoDefaults.business.legalName,
  url: getSiteUrl(),
  logo: absoluteUrl(seoDefaults.logoPath),
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: seoDefaults.business.phone,
      contactType: "customer support",
      email: seoDefaults.business.email,
      areaServed: "US",
    },
  ],
  sameAs: seoDefaults.business.socialProfiles,
});

export const buildLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: seoDefaults.business.name,
  url: getSiteUrl(),
  telephone: seoDefaults.business.phone,
  email: seoDefaults.business.email,
  address: buildPostalAddress(seoDefaults.business.address),
  geo: {
    "@type": "GeoCoordinates",
    latitude: seoDefaults.business.geo.latitude,
    longitude: seoDefaults.business.geo.longitude,
  },
  areaServed: seoDefaults.business.serviceAreas.map((area) => ({
    "@type": "Place",
    name: area,
  })),
  openingHoursSpecification: seoDefaults.business.hours.map((hours) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: hours.dayOfWeek,
    opens: hours.opens,
    closes: hours.closes,
  })),
  sameAs: seoDefaults.business.socialProfiles,
});

export const buildWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: seoDefaults.siteName,
  url: getSiteUrl(),
  potentialAction: {
    "@type": "SearchAction",
    target: `${getSiteUrl()}/explore?search={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
});

export const buildBreadcrumbSchema = (items: BreadcrumbItem[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const buildFaqSchema = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
});
