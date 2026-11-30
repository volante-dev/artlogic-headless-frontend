# Conclusion de la fiche classique

La scène intégrée et la lecture mobile partagent la classe de base `scene` avec le composant autonome. Cette base utilise `position: relative` et un fond clair ; leurs classes d’intégration imposent un positionnement fixe et un fond transparent avec une spécificité supérieure. Leur géométrie ne doit jamais dépendre de l’ordre des feuilles CSS chargées par Next.

Régression observée le 30 novembre 2026 sur la fiche publique classique : à 390 × 844, la scène était calculée en `position: relative`, avec son bord supérieur à 844 px. Les cartes décoratives et le fond étaient donc hors écran, laissant une bande blanche au-dessus de la lecture. Le correctif porte uniquement sur les deux sélecteurs d’intégration ; les trajectoires GSAP et les données de la fiche restent identiques.

La recette charge les images responsives, parcourt les cinq photographies, puis ajoute en dernier la vraie règle CSS de base pour reproduire l’ordre défavorable rencontré en production. Elle vérifie le positionnement fixe, la transparence du panneau de lecture, les cinq images dans le viewport et la restauration des dimensions au retour.

Depuis `backend/`, sur les services locaux de test :

```sh
TEST_ARTWORK_VIEW=generic TEST_RESPONSIVE_IMAGES=true pnpm exec tsx scripts/test-gallery-browser.ts --dev --finale tests/gallery-finale-responsive.spec.ts tests/gallery-finale-zoom.spec.ts --project=chromium
```

Le harnais respecte le même paramètre `TEST_RESPONSIVE_IMAGES` que les recettes publiques et éditoriales. Il n’active ce mode que pour la recette demandée. Le correctif ne change aucun contrat API, aucune migration et aucun paramètre du site réel. Le frontend reste livrable séparément ; une publication du site public exige sa mise en production explicite.

Validation du 30 novembre : quatre scénarios Chromium réussis (390 et 1440 px, pile/retour et zoom/réduction des animations), types frontend/backend et lint ciblé réussis. Sur la fiche publique observée dans un navigateur temporaire, l’application locale de ces deux règles fait passer la scène de `relative`, top 844 px, à `fixed`, top 0 ; les cartes sont dans le viewport. Cette manipulation n’a rien publié sur le serveur.

La première recette historique `gallery-finale.spec.ts` a été bloquée sur un clic intercepté par le bandeau de confidentialité ; son deuxième scénario a réussi. Les quatre scénarios ciblés ci-dessus sont ceux utilisés pour valider le correctif. Aucune assertion historique n’a été affaiblie.
