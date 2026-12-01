import { abs, site } from "./site";

export const ids = {
  org: `${site.url}/#organization`,
  website: `${site.url}/#website`,
  business: `${site.url}/#business`,
};

const sameAs = [site.parentUrl, ...Object.values(site.social)].filter(Boolean);

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ids.org,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: { "@type": "ImageObject", url: abs("/brand/engrity-logo.png"), width: 800, height: 800 },
    image: abs("/opengraph-image.png"),
    description: site.description,
    parentOrganization: { "@type": "Organization", name: site.parentName, url: site.parentUrl, foundingDate: String(site.foundedParent) },
    areaServed: { "@type": "Country", name: site.country },
    sameAs,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
  };
}

export function localBusinessSchema() {
  return {
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": ids.business,
    name: site.name,
    url: site.url,
    image: abs("/opengraph-image.png"),
    logo: abs("/brand/engrity-logo.png"),
    description: site.description,
    priceRange: "Quote on request",
    areaServed: { "@type": "Country", name: site.country },
    address: {
      "@type": "PostalAddress",
      addressCountry: site.countryCode,
      ...(site.contact.address ? { streetAddress: site.contact.address } : {}),
    },
    parentOrganization: { "@id": ids.org },
    knowsAbout: [
      "Quality assurance and quality control", "Non-destructive testing", "Welding inspection", "Construction compliance verification",
      "Technical training", "Technical staffing", "Oil and gas inspection", "Inspection and Test Plans",
    ],
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    ...(site.contact.hours ? { openingHours: site.contact.hours } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Engrity Guyana services",
      itemListElement: [
        ["Inspection & Testing", "/inspection"],
        ["Compliance Verification", "/compliance"],
        ["Technical Training", "/training"],
        ["Skilled Staffing", "/staffing"],
      ].map(([name, href]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url: abs(href) } })),
    },
    sameAs,
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: site.url,
    name: site.name,
    inLanguage: "en",
    publisher: { "@id": ids.org },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function webPageSchema(opts: { name: string; description: string; path: string; type?: string }) {
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.org },
    inLanguage: "en",
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; serviceType: string }) {
  return {
    "@type": "Service",
    "@id": `${abs(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: abs(opts.path),
    provider: { "@id": ids.business },
    areaServed: { "@type": "Country", name: site.country },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function articleSchema(opts: {
  title: string; description: string; path: string; image: string; datePublished: string; dateModified?: string; author: string;
}) {
  return {
    "@type": "BlogPosting",
    "@id": `${abs(opts.path)}#article`,
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: abs(opts.path),
    image: opts.image.startsWith("http") ? opts.image : abs(opts.image),
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: { "@type": "Person", name: opts.author },
    publisher: { "@id": ids.org },
    inLanguage: "en",
  };
}

export function videoSchema(opts: { name: string; description: string; thumbnail: string; uploadDate: string; embedUrl?: string; contentUrl?: string }) {
  return {
    "@type": "VideoObject",
    name: opts.name,
    description: opts.description,
    thumbnailUrl: opts.thumbnail.startsWith("http") ? opts.thumbnail : abs(opts.thumbnail),
    uploadDate: opts.uploadDate,
    ...(opts.embedUrl ? { embedUrl: opts.embedUrl } : {}),
    ...(opts.contentUrl ? { contentUrl: opts.contentUrl.startsWith("http") ? opts.contentUrl : abs(opts.contentUrl) } : {}),
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
