import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Projects } from "@/components/Projects";
import { QuoteLink } from "@/components/QuoteLink";
import { Waves } from "@/components/Waves";
import { extras, plans, projects, site } from "@/content";
import { businessJsonLd } from "@/seo";
import { services } from "@/services";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <JsonLd data={businessJsonLd} />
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
                <h3><Link href="/creation-site-vitrine">Sites internet</Link></h3>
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
                <h3><Link href="/creation-boutique-en-ligne">Boutiques en ligne</Link></h3>
                <p>Shopify ou WordPress. Produits, paiement et livraison réglés, puis une prise en main avec vous.</p>
              </div>
              <div>
                <h3><Link href="/developpement-application-mobile">Applications mobiles</Link></h3>
                <p>iPhone et Android avec un seul code, jusqu'à la publication sur les stores.</p>
              </div>
              <div>
                <h3><Link href="/tunnel-de-vente-diagnostic">Outils de vente</Link></h3>
                <p>Tunnel de vente, diagnostic guidé ou configurateur de produit, ajoutés à votre site.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="projets" className="wrap">
          <h2>Des projets concrets,<br /><span>pour de vrais clients.</span></h2>
          <Projects items={projects} />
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

        <section className="wrap split">
          <h2>Chaque service<br /><span>en détail.</span></h2>
          <ul className="links">
            {services.map((r) => (
              <li key={r.slug}><Link href={`/${r.slug}`}>{r.label}</Link></li>
            ))}
          </ul>
        </section>

        <Contact />
      </main>
    </>
  );
}
