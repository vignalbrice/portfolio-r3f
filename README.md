# VignalDevIT

Site de prestations, en Next.js. Il remplace bricevignal.com.

## Lancer le site

    npm install
    cp .env.example .env.local   # puis remplir les valeurs
    npm run dev                  # http://localhost:3000

## Modifier le contenu

Tarifs, projets et coordonnées : `content.ts`.
Les prix se mettent à jour partout, y compris dans les textes affichés par Google.

Captures de projets : déposer l'image dans `public/projets/`, puis ajouter `image: "/projets/nom.jpg"` au projet.

## Référencement

Pages de services : `services.ts`. Ajouter une entrée crée la page, le lien en pied de page et la ligne du sitemap.
Penser à changer `updated` quand le contenu d'une page change vraiment.

Search Console : coller le code de validation dans `googleVerification` (`content.ts`), puis envoyer `/sitemap.xml`.

## Avant la mise en ligne

`npm run build` affiche la liste de ce qui manque.

1. `content.ts` : relire les coordonnées.
2. Dans Vercel (Settings, Environment Variables) : `NEXT_PUBLIC_CONTACT_EMAIL`, l'adresse affichée sur le site.
3. Envoyer une vraie demande depuis le formulaire et vérifier sa réception (Formspree, `formUrl` dans `content.ts`).

## Domaine

bricevignal.com et www pointent déjà vers Vercel (76.76.21.21) : rien à changer chez IONOS.
Le site se déploie depuis ce dépôt. Pour revenir à l'ancien site : dans Vercel, Deployments, choisir l'ancien déploiement puis Instant Rollback.
