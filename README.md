# Portfolio de Fahasoavana MONJA

Site : https://fahasoavana-portfolio.vercel.app

React, TypeScript et Vite. La page est **pré-rendue au build** : le HTML livré contient déjà tout le texte, que Google lit sans exécuter de JavaScript.

## Modifier le contenu

Tous les textes (identité, expériences, projets, compétences, formation) sont dans `src/data/content.ts`.
Le CV téléchargeable est `public/cv_fahasoavana.pdf` (copie du CV A, généré dans le dossier de recherche d'emploi).
Après une modification de date importante, mettre à jour `lastmod` dans `public/sitemap.xml` et `dateModified` dans `index.html`.

## Commandes

- `npm ci` : installer les dépendances
- `npm run dev` : serveur local
- `npm run build` : compilation + pré-rendu dans `dist/`
- `npm run lint`

## Référencement (SEO)

- Titre, description, URL canonique et balises Open Graph / Twitter dans `index.html`
- Données structurées schema.org `ProfilePage` + `Person` (nom, poste, ville, école, LinkedIn, GitHub)
- `public/robots.txt`, `public/sitemap.xml`, image de partage `public/og-image.png` (1200 x 630)

Google Search Console (positions dans Google, requêtes tapées, pages indexées) :
1. https://search.google.com/search-console > Ajouter une propriété > « Préfixe de l'URL » : `https://fahasoavana-portfolio.vercel.app/`
2. Méthode « Balise HTML » : copier le code dans la balise `google-site-verification` de `index.html` (la décommenter), publier, puis cliquer sur « Valider »
3. Menu « Sitemaps » : envoyer `sitemap.xml`
4. « Inspection de l'URL » > « Demander une indexation »

## Statistiques

Google Analytics 4, propriété `G-LG3JVD6XPJ` (https://analytics.google.com).
Événements suivis (Rapports > Engagement > Événements), avec le paramètre `location` (header, hero, contact, footer…) :
`download_cv`, `cta_contact`, `click_email`, `click_phone`, `click_whatsapp`, `click_linkedin`, `click_github`, `click_project_code`, `click_project_demo`, `contact_form_sent`.

## Formulaire de contact

Créer `.env.local` à partir de `.env.example` pour activer EmailJS (identifiants publics, pas de secret serveur). Sans configuration, la section propose l'email, le téléphone et WhatsApp.
