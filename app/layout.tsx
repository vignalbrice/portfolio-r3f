import type { Metadata, Viewport } from "next";
import "@fontsource-variable/host-grotesk";
import "./globals.css";
import Link from "next/link";
import { plans, site } from "@/content";
import { services } from "@/services";

const title = "Développeur web freelance en Île-de-France | VignalDevIT";
const description =
  `Création de site vitrine dès ${plans[0].price}, boutique en ligne dès ${plans[1].price} et application mobile. Un développeur freelance, des prix affichés, un devis gratuit.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | VignalDevIT" },
  description,
  openGraph: { title, description, url: "/", siteName: site.name, locale: "fr_FR", type: "website" },
  ...(site.googleVerification && { verification: { google: site.googleVerification } }),
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#F4F5F3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <a className="skip" href="#contenu">Aller au contenu</a>
        {children}
        <footer className="footer">
          <nav className="wrap footer-links" aria-label="Services">
            {services.map((r) => <Link key={r.slug} href={`/${r.slug}`}>{r.label}</Link>)}
          </nav>
          <div className="wrap">
            <span>
              {site.name}, {site.owner}, entrepreneur individuel. SIREN {site.siren}
              {site.vatNotice && `. ${site.vatNotice}`}
            </span>
            <a href="/mentions-legales">Mentions légales et confidentialité</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
