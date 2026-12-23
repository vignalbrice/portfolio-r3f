import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { site } from "@/content";

export const metadata: Metadata = {
  title: "Mentions légales et confidentialité",
  description: "Éditeur, hébergeur et protection des données du site VignalDevIT.",
  alternates: { canonical: "/mentions-legales" },
};

export default function Legal() {
  const mail = site.email && <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <>
      <Header />
      <main id="contenu" className="wrap legal">
        <h1>Mentions légales</h1>
        <h2>Éditeur du site</h2>
        <p>
          {site.owner}, entrepreneur individuel (EI), exerçant sous le nom {site.name}<br />
          SIREN : {site.siren}<br />
          SIRET : {site.siret}<br />
          Activité : {site.activity}<br />
          {site.registration}
          {site.address && <><br />Adresse : {site.address}</>}
          {site.phone && <><br />Téléphone : {site.phone}</>}
          {mail && <><br />E-mail : {mail}</>}
          {site.vatNotice && <><br />{site.vatNotice}</>}
        </p>
        <p>Directeur de la publication : {site.owner}</p>
        {site.host && <><h2>Hébergement</h2><p>{site.host}</p></>}

        <h2 id="confidentialite">Confidentialité</h2>
        <p>
          Quand vous envoyez une demande de devis, votre nom, votre e-mail et votre message sont transmis à {site.owner}
          {" "}par e-mail, au moyen du service Formspree (États-Unis). Ils servent uniquement à répondre à votre demande et à préparer
          un devis. Ils ne sont ni vendus ni utilisés pour de la publicité.
        </p>
        <p>
          Sans suite donnée à votre demande, ces données sont supprimées au plus tard trois ans après le dernier échange.
          Vous pouvez demander à les consulter, les corriger ou les supprimer{mail ? <> en écrivant à {mail}</> : " depuis le formulaire de contact"}.
          {" "}Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).
        </p>
        <p>Ce site n'utilise ni cookie publicitaire ni outil de mesure d'audience.</p>
      </main>
    </>
  );
}
