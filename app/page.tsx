import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { QuoteLink } from "@/components/QuoteLink";
import { Waves } from "@/components/Waves";
import { extras, plans, projects, site } from "@/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  founder: { "@type": "Person", name: site.owner },
  areaServed: "FR",
  makesOffer: plans.map((p) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: p.name },
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: Number(p.price.replace(/\D/g, "")),
      priceCurrency: "EUR",
    },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="hero">
        <Waves />
        <Header />
        <div className="hero-body wrap" id="contenu">
          <h1>Votre site web,<br /><span>sans complication.</span></h1>
          <div className="hero-intro">
            <p>
              Sites, boutiques en ligne et applications mobiles. Un développeur indépendant, un prix clair,
              un projet mené jusqu'à la mise en ligne.
            </p>
            <div className="actions">
              <a href="#contact" className="button accent">Démarrer un projet</a>
              <a href="#projets" className="button outline">Voir les réalisations</a>
            </div>
          </div>
        </div>
      </div>

      <main>
        <section id="services" className="wrap">
          <h2>Quatre savoir-faire,<br /><span>un seul interlocuteur.</span></h2>
          <div className="grid-lines">
            <div className="service-main">
              <div>
                <h3>Sites internet</h3>
                <p>Site vitrine, page de lancement ou refonte. Pensé pour le mobile, rapide, et prêt pour Google.</p>
              </div>
              <svg viewBox="0 0 420 230" aria-hidden="true">
                <rect x="1" y="1" width="418" height="228" rx="10" fill="#F4F5F3" stroke="#0C0D0C" strokeWidth="2" />
                <path d="M1 32H419" stroke="#0C0D0C" strokeWidth="2" />
                <circle cx="20" cy="17" r="4" /><circle cx="35" cy="17" r="4" />
                <rect x="28" y="62" width="170" height="20" rx="3" />
                <rect x="28" y="92" width="128" height="20" rx="3" fill="#B4BAB4" />
                <rect x="28" y="138" width="84" height="26" rx="4" fill="#FF7A3D" />
                <rect x="236" y="62" width="154" height="138" rx="6" fill="#D9DDD8" />
                <path d="M236 176L282 128L316 160L344 134L390 180V194A6 6 0 0 1 384 200H242A6 6 0 0 1 236 194Z" />
                <circle cx="356" cy="92" r="13" fill="#FF7A3D" />
              </svg>
            </div>
            <div className="thirds">
              <div className="dark">
                <h3>Boutiques en ligne</h3>
                <p>Shopify ou WordPress. Produits, paiement et livraison réglés, puis une prise en main avec vous.</p>
              </div>
              <div>
                <h3>Applications mobiles</h3>
                <p>iPhone et Android avec un seul code, jusqu'à la publication sur les stores.</p>
              </div>
              <div>
                <h3>Outils de vente</h3>
                <p>Tunnel de vente, diagnostic guidé ou configurateur de produit, ajoutés à votre site.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="projets" className="wrap">
          <h2>Des projets concrets,<br /><span>pour de vrais clients.</span></h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name}>
                <div className="shot" style={{ background: p.bg, color: p.fg }}>
                  {p.image ? (
                    <Image src={p.image} alt={`Capture du projet ${p.name}`} fill sizes="(max-width: 700px) 100vw, 580px" />
                  ) : (
                    <span aria-hidden="true">{p.name}</span>
                  )}
                </div>
                <h3>{p.url ? <a href={p.url} target="_blank" rel="noopener">{p.name}</a> : p.name}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="tarifs" className="wrap">
          <h2>Des prix affichés,<br /><span>un devis gratuit.</span></h2>
          <div className="grid-lines thirds">
            {plans.map((p) => (
              <div key={p.name} className={p.featured ? "plan dark" : "plan"}>
                <h3>{p.name}</h3>
                <p className="price"><small>dès </small>{p.price}</p>
                <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <QuoteLink project={p.name} className={p.featured ? "button accent" : "button outline"} />
              </div>
            ))}
          </div>
          <dl className="extras">
            {extras.map((e) => (
              <div key={e.name}><dt>{e.name}</dt><dd>{e.price}</dd></div>
            ))}
          </dl>
        </section>

        <section id="apropos" className="wrap about">
          {site.portrait && (
            <div className="portrait"><Image src={site.portrait} alt={site.owner} fill sizes="380px" /></div>
          )}
          <h2>Vous parlez à celui<br /><span>qui développe.</span></h2>
          <div className="about-text">
            <p className="lead">
              Je suis Brice Vignal, développeur indépendant en Île-de-France. Je vous présente une maquette,
              vous la validez, je développe.
            </p>
            <p>Le prix est fixé avant de commencer, et tous les accès sont créés à votre nom.</p>
          </div>
        </section>

        <section id="contact" className="wrap">
          <div className="contact">
            <div>
              <h2>Une idée de projet ?<br /><span>Racontez-la-moi.</span></h2>
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
    </>
  );
}
