import { plans, site } from "./content";
import { services, type Service } from "./services";

const id = (hash: string) => `${site.url}/#${hash}`;
const amount = (price: string) => Number(price.replace(/\D/g, ""));
const [street, city] = site.address.split(", ");
const [, postalCode, locality] = city?.match(/^(\d{5}) (.+)$/) ?? [];

/** Fiche de l'entreprise, commune à tout le site. */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": id("site"), url: site.url, name: site.name, inLanguage: "fr-FR", publisher: { "@id": id("entreprise") } },
    {
      "@type": "ProfessionalService",
      "@id": id("entreprise"),
      name: site.name,
      url: site.url,
      image: `${site.url}/opengraph-image.png`,
      telephone: site.phone.replace(/\s/g, "").replace(/^0/, "+33"),
      ...(site.email && { email: site.email }),
      priceRange: `Dès ${plans[0].price}`,
      address: { "@type": "PostalAddress", streetAddress: street, postalCode, addressLocality: locality, addressRegion: "Île-de-France", addressCountry: "FR" },
      areaServed: { "@type": "Country", name: "France" },
      founder: { "@id": id("brice-vignal") },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((s) => ({ "@type": "Offer", url: `${site.url}/${s.slug}`, itemOffered: { "@type": "Service", name: s.label } })),
      },
    },
    { "@type": "Person", "@id": id("brice-vignal"), name: site.owner, jobTitle: "Développeur web et mobile", worksFor: { "@id": id("entreprise") }, sameAs: site.profiles },
  ],
};

export const serviceJsonLd = (s: Service) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${site.url}/${s.slug}#service`,
      name: s.label,
      description: s.description,
      url: `${site.url}/${s.slug}`,
      areaServed: { "@type": "Country", name: "France" },
      provider: { "@type": "ProfessionalService", "@id": id("entreprise"), name: site.name, url: site.url },
      offers: { "@type": "Offer", priceCurrency: "EUR", priceSpecification: { "@type": "PriceSpecification", minPrice: amount(s.price), priceCurrency: "EUR" } },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: site.url },
        { "@type": "ListItem", position: 2, name: s.label, item: `${site.url}/${s.slug}` },
      ],
    },
  ],
});
