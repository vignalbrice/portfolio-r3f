import type { Metadata, Viewport } from "next";
import "@fontsource-variable/host-grotesk";
import "./globals.css";
import { site } from "@/content";

const title = "VignalDevIT, création de sites, boutiques et applications";
const description =
  "Développeur indépendant en Île-de-France. Site vitrine dès 390 €, boutique en ligne dès 690 €, application mobile. Prix affichés et devis gratuit.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  title: { default: title, template: "%s | VignalDevIT" },
  description,
  openGraph: { title, description, url: "/", siteName: site.name, locale: "fr_FR", type: "website" },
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
