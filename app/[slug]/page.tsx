import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Projects } from "@/components/Projects";
import { projects, site } from "@/content";
import { serviceJsonLd } from "@/seo";
import { serviceBySlug, services } from "@/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: `/${s.slug}` },
    openGraph: {
      title: s.title, description: s.description, url: `/${s.slug}`, siteName: site.name, locale: "fr_FR", type: "website",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "VignalDevIT, votre site web sans complication" }],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const examples = projects.filter((p) => s.projects.includes(p.name));
  const related = s.related.map(serviceBySlug).filter((r) => r !== undefined);

  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <Header />
      <main id="contenu">
        <div className="wrap service-hero">
          <nav aria-label="Fil d'Ariane" className="crumbs">
            <Link href="/">Accueil</Link> <span aria-hidden="true">/</span> <span aria-current="page">{s.label}</span>
          </nav>
          <h1>{s.h1[0]}<br /><span>{s.h1[1]}</span></h1>
          <div className="service-intro">
            <p>{s.intro}</p>
            <div className="actions">
              <a href="#contact" className="button accent">Demander un devis gratuit</a>
              <Link href="/#tarifs" className="button outline">Voir tous les tarifs</Link>
            </div>
          </div>
        </div>

        <section className="wrap split">
          <h2>{s.included.title}</h2>
          <ul className="checklist">{s.included.items.map((i) => <li key={i}>{i}</li>)}</ul>
        </section>

        <section className="wrap reading">
          {s.sections.map((b) => (
            <div key={b.title}><h2>{b.title}</h2><p>{b.text}</p></div>
          ))}
        </section>

        {examples.length > 0 && (
          <section className="wrap">
            <h2 className="mid">{examples.length > 1 ? "Des exemples récents" : "Un exemple récent"}</h2>
            <Projects items={examples} />
          </section>
        )}

        <section className="wrap split">
          <h2>Questions fréquentes</h2>
          <div className="faq">
            {s.faq.map((f) => (
              <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>
            ))}
          </div>
        </section>

        <section className="wrap">
          <h2 className="mid">À voir aussi</h2>
          <ul className="links">
            {related.map((r) => (
              <li key={r.slug}><Link href={`/${r.slug}`}>{r.label}</Link></li>
            ))}
          </ul>
        </section>

        <Contact project={s.offer} />
      </main>
    </>
  );
}
