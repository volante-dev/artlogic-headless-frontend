# Priorité de chargement de la homepage

Cette évolution complète les mécanismes 045 (home préparée) et 046 (diffusion durable et MP4 progressif). Elle est générique, ne sélectionne aucun contenu par nom de site ou identifiant et ne modifie ni le schéma ni les contrats HTTP.

## Comportement

- Le logo effectivement affiché et le poster explicite sont prioritaires. Le poster est déclaré dans le HTML même si son descripteur responsive n'est pas disponible ; dans ce cas, l'image publique de référence autorisée est conservée pendant tout le rendu, sans second téléchargement lors de l'hydratation. Les posters générés d'un hero vidéo sans poster explicite sont sélectionnés par picture/media avant l'hydratation.
- L'autorisation vidéo démarre à proximité du viewport. Le film automatique attend le poster décodé (ou un échec/une échéance de sécurité de cinq secondes pour un poster explicite). L'action de lecture manuelle demeure prioritaire et les préférences reduced-motion/Save-Data sont respectées. L'écran compact (767 px ou moins) préfère au plus 720p pour un film décoratif ; le desktop, les vidéos non décoratives et les fallbacks sans dérivé restent inchangés. Aucun HLS, aucune modification du cadrage éditorial.
- Pour une home préparée publique, les sections après la première conservent leurs textes, liens et métadonnées dans le HTML. Les images connues restent en lazy natif avec priorité basse ; les résolutions de descripteurs manquants attendent une proximité de 400 px. On ne masque pas le contenu éditorial pour obtenir un score Lighthouse artificiel. Le navigateur conserve sa propre marge de préchargement des images connues.
- Un bandeau Instagram secondaire conserve les liens et les dimensions des 15 cartes, mais n'émet ses URL d'images qu'à l'approche de la fenêtre visible (400 px en vertical), puis le ring et le focus réchauffent les cartes nécessaires. L'animation d'entrée n'importe GSAP que lorsqu'elle doit démarrer. Une seconde tentative bornée de lecture de la projection est permise après une erreur transitoire, uniquement dans les placements encore admissibles du même release. Un bandeau en première position et la preview d'édition gardent leur fonctionnement immédiat.
- Les originaux WebP animés publics passent par l'alias autorisé de 046 quand le rendu statique durable est ouvert ; les autres images responsives utilisent la route de rendu versionnée déjà prévue. Le traitement mono-passage du hero est importé à la demande et ne retélécharge pas un WebP statique déguisé en original animé. Les variantes de prévisualisation restent privées.

## Compatibilité / mise en service

Aucun nouveau flag n'est introduit. Les comportements historiques de 045/046 restent disponibles lorsque leur capacité est absente. Les URLs de référence, les contrôles d'autorisation existants, les fallbacks et les erreurs HTTP conservent leur sens. Les pages éditoriales, fiches d'œuvres, previews et formulaires ne sont pas soumis à la priorité des sections secondaires hors home.

Le cache longue durée des statiques dépend toujours des représentations vérifiées et des classes publiques du backend 046. Un drapeau frontend seul ne constitue pas une preuve de cache : sans représentation ou capacité, l'alias réautorise la ressource historique. Ne pas ouvrir par défaut les classes non qualifiées ni activer les polices ou d'autres familles opportunément.

Lors d'une demande explicite de déploiement/activation :

1. Livrer le frontend par merge Git vers staging et vérifier la preview avec les flags de médias existants, puis vers main seulement sur demande de production.
2. Préparer via les commandes MCP 046 les médias publics éligibles de la home (poster, images éditoriales et logos, WebP original), par inventaire borné et idempotent. Ne pas importer, remplacer ou supprimer les originaux.
3. Vérifier l'état et les représentations des médias, et le maintien des autorisations. Ouvrir progressivement les classes static compatibles déjà existantes (image-r1-reference, image-r1-transform si qualifiée, image-physical, animated), en conservant video et poster.
4. Activer PUBLIC_MEDIA_DELIVERY_STATIC_RENDER_ENABLED après vérification de la disponibilité et du comportement terminal du fournisseur des représentations concernées. Conserver le fallback de la version précédente ; rollback : fermer ce flag puis les classes concernées. Ne créer aucun bucket temporaire de production.
5. Mesurer sur la home réellement livrée : poster/LCP, première frame vidéo, transfert avant scroll, décodage et animation Instagram après scroll, 503 éventuels, revisite et délais plus longs. Les objectifs de l'audit du 9 décembre (LCP mobile < 2,5 s, vidéo mobile < 2 Mo si disponible, amélioration du score) restent à confirmer en production.

Référence : backend/docs/rolling-upgrades.md et backend/specs/046-progressive-media-delivery/validation/gates.md. Les preuves unitaires et navigateur sur la recette synthétique ne qualifient pas le TTL terminal de production, une révocation multi-jours ou un démarrage froid serveur réel.

## Validation locale

- TypeScript : vérification sans émission réussie.
- Vitest : 70 tests ciblés réussis (rendu SSR, priorités, compatibilité vidéo/046, header, descripteurs et cache d'images, rendu de présentation, Instagram). Rejeu final des 19 tests directement concernés réussi.
- Recette isolée sur Chromium et WebKit : 6 tests du hero progressif réussis (poster rendu pendant descripteur retardé, lecture explicite, absence de capability, attente du poster et première frame). Le smoke d'arrêt de l'API réussit également.
- Storybook statique : 14 tests navigateur réussis sur Chromium/WebKit, mobile et desktop (fenêtre initiale, scroll, animation d'entrée, reduced-motion et report effectif des images secondaires). Le serveur Storybook dev a rencontré une erreur de syntaxe Vite ; la recette a été rejouée sur la construction statique réussie.
- ESLint ciblé : aucune erreur ; avertissement préexistant sur l'invalidation du compteur de génération dans le cleanup du lecteur vidéo.

Aucun appel d'administration ou changement de données de production, aucun déploiement et aucune activation des classes statiques pendant cette implémentation locale.
