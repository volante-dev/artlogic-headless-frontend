# Carrousel mobile de la fiche Lucas Ratton

La variante `PRESENTATION_ARTWORK_VIEW=lucas-ratton` conserve la lecture native et
agrandit son carrousel existant sur mobile. Le desktop garde son zoom ×2. Aucun
nouveau contrat, endpoint ou déploiement API n'est nécessaire.

## Séquence GSAP

| Ouverture | Début | Durée |
| --- | --- | --- |
| Le plus sort à droite ; les flèches disparaissent | 0 ms | 140 ms |
| Le carrousel s'étend, pousse la lecture et s'aligne par scroll natif | 140 ms | 600 ms |
| Les flèches réapparaissent sur les côtés | 660 ms | 140 ms |
| La timeline monte depuis le bas | 720 ms | 240 ms |
| Le moins entre depuis la droite | 960 ms | 180 ms |

Le retour dure 880 ms, conserve la photo sélectionnée et restaure le scroll de
lecture. Les clics répétés et le changement de photo sont bloqués pendant ces
transitions. Échap réduit d'abord le carrousel avant de fermer la fiche.

`useGSAP`, ses callbacks `contextSafe` et les labels de timeline possèdent la
cinématique. Une animation de hauteur est nécessaire pour pousser le contenu
dans son flux ; la géométrie est mesurée en début d'opération. Aucun rendu React
ni relevé de géométrie n'est effectué à chaque frame. Les photos restent entières
en `contain`, avec les sources responsives habituelles et trois photos montées au
maximum. L'agrandissement ne force pas le fichier HD de référence.

Un redimensionnement, un passage en arrière-plan ou l'activation du mouvement
réduit termine l'opération en cours. Le mouvement réduit conserve seulement de
courts fondus. Le contexte GSAP et les écouteurs sont nettoyés au démontage.

## Continuité de l'ouverture

Le fond du cadre simple apparaît en 360 ms. Le premier contenu validé apparaît
en 240 ms, même s'il arrive après le cadre ; une revalidation ne rejoue pas cette
entrée. Les langues gardent leur place et leur référence pendant le chargement.
Le cadre provisoire reste présent jusqu'au montage du cadre streamé définitif.
Les contrôles de fraîcheur et de visibilité du contenu restent appliqués.

## Qualification locale du 24 novembre 2026

- Build Next de production, TypeScript, lint des fichiers modifiés et 33 tests
  unitaires validés.
- 10 scénarios WebKit mobile : séquence observée image par image, géométrie plein
  écran, restauration de lecture, rotation, mouvement réduit, revalidation,
  séries de 0/1/2/12 photos et continuité des langues avec une réponse retardée.
- 16 scénarios Chromium : navigation, lecture, erreurs locales d'image, rendu
  sans JavaScript et compatibilité API N-1.
- 4 scénarios Chromium mobile : même séquence, interruption par Échap, photo
  unique, rotation et continuité du cadre.
- Captures locales relues en lecture mobile, carrousel agrandi et lecture desktop.

Le contrôle historique `gallery-opening-polish.spec.ts` passe sur la largeur
390 px. Son assertion finale d'alignement à 1 440 px échoue avec le même écart de
80 px sur le code courant et sur le commit précédent `99e0350`, vérifié dans le
même checkout avec restauration des changements. Ce défaut préexistant de la
variante générique est hors du périmètre de cette cinématique Ratton.

Les données et images de ces scénarios sont locales. La recette ne constitue pas
un essai sur un iPhone physique.

## Préparation des images et finition, 30 novembre 2026

Le bloc d’informations garde 20 px sous le trait sur desktop ; le padding mobile existant est conservé. Le compteur reste centré et les flèches occupent les deux extrémités du carrousel, sans fond ni ombre dans leurs états normal, survolé et désactivé. Les cibles tactiles restent de 44 px et le focus clavier reste visible.

Les trois premières vues responsives sont annoncées dès la réponse serveur, avec priorité haute pour la première. Le survol, le toucher ou le focus d’une carte Ratton publique prépare également ces premières vues. À l’ouverture, la série entière est préchargée et décodée par trois opérations simultanées au maximum ; la taille correspond au carrousel normal ou agrandi, sans forcer la source HD. Le carrousel conserve au maximum trois photos dans le DOM. Fermer la visite arrête la file de préchargement ; une erreur spéculative ne consomme pas les retries du lecteur. Ces préchargements ne s’appliquent pas aux snapshots privés ni à la variante classique.

Le contenu attend le décodage de sa première photo avant son fondu de 240 ms, ou 80 ms avec mouvement réduit. La fermeture et les langues restent disponibles pendant cette attente, avec l’indicateur de chargement existant. Une série vide ou un échec terminal affiche les informations et le repli existants. La fin de l’animation du cadre ne réécrit plus l’opacité du contenu ; le droit de révéler est consommé au démarrage réel du fondu, afin de supporter les remontages et les visites suivantes sans rejouer une revalidation de la même visite.

La recette actuelle utilise `--short-addresses` pour respecter le contrat actif du checkout. Préférer le build de production local lorsque le panneau de diagnostic Next intercepte les clics de la notice :

```sh
TEST_ARTWORK_VIEW=lucas-ratton TEST_RESPONSIVE_IMAGES=true pnpm exec tsx scripts/test-gallery-browser.ts --ratton --short-addresses tests/gallery-ratton-loading.spec.ts tests/gallery-ratton-expansion.spec.ts tests/gallery-ratton-media.spec.ts --project=chromium
```

La recette retarde volontairement la première image, vérifie son décodage avant le fondu, le préchargement des douze vues de fixture, les réouvertures, les flèches transparentes et leur placement sur mobile et desktop. Les captures et fixtures restent locales.

Qualification du 30 novembre : build Next de production local réussi, 20 tests unitaires réussis, 10 scénarios Chromium réussis en 26,1 s, types et lint ciblé réussis. Les captures 390 et 1440 px ont été relues avec la même composition et les mêmes tokens. Les premières tentatives en développement ont été bloquées par le panneau de diagnostic Next et, avant activation de la fixture, par le contrat d’adresses désormais actif ; les validateurs n’ont pas été contournés. La recette de production ci-dessus est la preuve retenue pour l’entrée, la disposition, l’agrandissement et les séries de 0/1/2/12 photos.

Le scénario de photo voisine en échec puis réessayée passe également sur ce build. Le scénario historique de preview privée est bloqué avant l’iframe : la fenêtre d’aperçu se ferme pendant sa navigation dans le harnais réutilisé. Il n’est pas compté comme réussi ; aucun contrôle d’accès ni assertion n’a été affaibli pour le contourner.


## Ouverture sur le site flouté, 30 novembre 2026

La surface opaque indépendante du cadre simple est supprimée. Elle pouvait remplir
l’écran avant l’arrivée du contenu, puis disparaître au remplacement du cadre
provisoire par le cadre définitif. Le fond opaque appartient désormais à la racine
Ratton et partage exactement son fondu après décodage. Pendant la résolution de
la route et le chargement de la première photo, le cadre reste transparent et le
site d’origine reste flouté. Les langues, la fermeture et l’indicateur restent
disponibles. Le préchargement des vues et la variante classique sont conservés.

La recette `gallery-ratton-loading.spec.ts` retarde séparément la réponse de
navigation puis la première photo aux largeurs 390 et 1440 px. Elle vérifie la
transparence des cadres provisoire et définitif, la persistance du flou, puis le
fondu du lecteur décodé et de son fond commun. Aucun contrat API n’est modifié ;
le frontend reste livrable seul et le rollback revient au commit précédent.

Qualification : build Next de production réussi, 20 tests unitaires et 12
scénarios Chromium réussis (27,8 s), TypeScript et lint ciblé réussis. Les captures
de l’attente sur le site flouté et du lecteur complet ont été relues.
