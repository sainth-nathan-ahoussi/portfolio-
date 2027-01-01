# Portfolio de Sainth-Nathan Ahoussi

Site one-page en React (Create React App), plus la page `/mentions-legales`.
Le design reprend la maquette Figma Portfolio v3 : hero bleu royal vers bleu
nuit avec espace latent interactif, projets phares, certificats vérifiables,
frise d'expérience en serpent, passions, contact et musique de fond
démarrant au premier geste du visiteur.

## Lancer en local

```bash
npm ci
npm start
```

Le site est alors disponible sur http://localhost:3000.

## Build de production

```bash
npm run build
```

Le résultat est généré dans `build/`. Le fichier `.htaccess` assure le
routage côté serveur pour `/mentions-legales`.

## Tests

```bash
npm test
```

## Structure

- `src/App.js` : assemblage de la one-page et route des mentions légales
- `src/components/` : une section par composant (Hero, Présentation, Skills,
  Projets phares, Certificats, Expérience, Passions, Contact, Footer,
  musique de fond)
- `src/data/content.js` : liens, compétences, certificats et expériences
- `src/index.css` : thème et styles de toutes les sections
- `src/Images/` : images utilisées par la page (portrait, logo, projets
  phares, certificats)
- `public/` : CV PDF, musique de fond, icônes et manifest
