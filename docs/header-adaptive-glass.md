# Header adaptatif (047)

Le composant commun `SiteHeader` conserve le contrôleur 044, sa géométrie, ses priorités et ses seuils. Pas de changement de route, contrat API, flag, donnée ni dépendance. Le header immersif naturel de la home et son volet restent sur le traitement original.

Le contrôleur expose l'apparence effective après stabilisation de l'ouverture compacte. Le menu capture cette apparence jusqu'à sa fermeture complète (réouverture pendant la fermeture comprise). Le CSS résout la palette à partir de cette capture ; les positions restent contrôlées par 044.

## Composition

Quatre feuilles décoratives hors flux, non interactives, à rayon fixe (3, 8, 16 et 24 px), et un voile thématique indépendant. Les masques verticaux se recouvrent pour restaurer graduellement les détails du contenu. La retombée est limitée à 96 px. Aucun filtre, masque ou opacité de groupe sur le header, le frame ou les ancêtres du volet fixe. Pas d'ajout d'écouteur de scroll, de requête ou de ressource. Les couches ne sont peintes que dans les états flottants ordinaires ; elles sont retirées au parcage et à la priorité d'une surface externe. Le menu ordinaire ouvert depuis un header flottant conserve les feuilles du header pendant toute son animation, afin de ne pas substituer un fond opaque au verre. Le menu immersif naturel ne change pas.

Le fond naturel ordinaire conserve une bordure structurelle transparente et le fond du thème. Le menu ordinaire utilise la palette du thème, le menu immersif conserve l'inverse. Le fallback sans filtre/masque, en transparence réduite ou couleurs forcées, est lisible sans modification des actions.

Lors d'une réapparition flottante, le header reste à sa position finale : les cinq feuilles du verre fondent pendant 120 ms, puis le logo, les commandes et la navigation apparaissent pendant 140 ms (fondu et léger déplacement vertical). La disparition inverse les deux phases. Les opacités réellement peintes servent de point de départ lors d'une inversion rapide du scroll. La Web Animations API anime seulement les feuilles et les éléments de contenu ; le contrôleur conserve la géométrie et les cas particuliers de retour à l'origine, de focus, de menu et de surface prioritaire. En mouvement réduit, la stabilisation reste immédiate ; sans Web Animations API, le mouvement positionnel historique est conservé.

## Compatibilité et recette

Le navigateur Safari contrôle seul son chrome Liquid Glass. La page conserve viewport-fit cover et la gestion de visualViewport/safe areas de 044. Les tests Chromium et WebKit desktop n'établissent pas une preuve sur iPhone physique ou Chrome Android. Voir la matrice et les limites dans `../specs/047-adaptive-glass-header/review/qualification.md` côté workspace backend.

```sh
pnpm editorial:check
pnpm exec vitest run tests/unit/header-glass-state.test.ts tests/unit/header-scroll-reveal.test.ts tests/unit/header-scroll-intent.test.ts
pnpm build-storybook --output-dir .runtime/glass047-v1
STORYBOOK_BUILD_DIR=.runtime/glass047-v1 pnpm test:storybook header-glass
```

Le test pixel compare le fond, le filtre réel et exactement la même teinte sans filtre. La capture de référence requiert explicitement `GLASS_BASELINE_CAPTURE=true` sur un build V0 ; la comparaison V1 requiert `GLASS_BASELINE_COMPARE=true`. Un run ordinaire ne réécrit jamais la référence. L'origine de recette et capacités média restent locales. Les ressources produites dans .runtime ne sont pas livrées.

Retour arrière indépendant : revert du commit frontend concerné sur la branche de livraison puis push Git selon les règles du workspace, sans migration ni changement de flag.
