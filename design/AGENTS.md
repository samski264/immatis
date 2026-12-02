# Maquette Immatis : tout sort du design system

Fichier : `design/immatis.pen`. Le design system (DS) est dans ce fichier et nulle part ailleurs :

- les variables du fichier (`color/*`, `font/*`, `space/*`, `radius/card`, `border/upload`, `blur/*`, `focus/*`) ;
- la frame « Immatis — Design tokens » (`bX0Kg`) : couleurs, typographie, espacements, arrondis, effets ;
- la frame « Immatis — Composants » (`AZmXE`) : composants et états interactifs.

## La règle

Tout ce qui est posé sur le canvas sort du DS. Si le DS ne contient pas ce qu'il faut (une variable, un composant, un effet, un état, ou la frame DS elle-même), on ne le crée pas. On s'arrête et on pose la question.

On n'invente rien. On ne prend pas « le plus proche » en silence. On ne complète pas le DS de sa propre initiative.

La question tient en une fois : ce qui manque, où on en a besoin, ce que le DS a de plus proche. Puis on attend la réponse.

## Avant de toucher

1. `get_app_state()` : le document actif est `design/immatis.pen`. Sinon on s'arrête.
2. `read_skill()` : les instructions de pen.dev (schéma, opérations). Elles disent comment faire, ce fichier dit ce qui est permis. En cas de conflit, ce fichier gagne.
3. Lire les variables et les composants réutilisables du fichier. Les listes ci-dessous sont un repère, le fichier fait foi.
4. Lire la frame visée avant de l'éditer.

## Valeurs

- **Couleurs** : fill, stroke et couleur d'ombre sont des `$color/*`. Aucun hex, aucune nouvelle couleur, aucune opacité ajoutée pour en fabriquer une. Seule exception : le transparent.
- **Typographie** : famille `$font/family/display` ou `$font/family/body`, graisse `$font/weight/*`, taille `$font/size/*` (63, 35, 22, 14, 12), interlettrage `$font/tracking/*`. Aucune autre police, aucune autre taille.
- **Espacements** : gap et padding sont des `$space/*` (3, 7, 10, 14, 17, 20, 23, 39, 45, 68, 81, 172). Pas de valeur intermédiaire, pas d'arrondi vers une grille de 4 ou de 8. Marge latérale de page : `space/172`. Entre sections : `space/81`.
- **Arrondis et bordures** : `$radius/card` ou 0. Contour de la zone d'envoi : `$border/upload`.
- **Effets** : les 4 de « 05 Effets », avec leurs couches telles que spécifiées : `effect/hero-progressive-blur`, `effect/panel-glass`, `effect/upload-glass`, `effect/text-blur`. Flous : `$blur/glass`, `$blur/glass-button`. Pas de nouvelle ombre, de nouveau flou, de dégradé, d'opacité, de rotation ni de mode de fusion.
- **États** : survol et focus viennent de « 06 États interactifs ». Le focus est l'anneau `$color/state/focus-ring`, `$focus/ring-width`, `$focus/ring-offset`. Il ne remplace jamais le survol.
- **Icônes** : Lucide uniquement.
- **Images** : celles déjà dans `design/immatis-assets/`. Pas d'image générée, pas de photo de stock.
- **Variables** : on n'en crée pas, on n'en renomme pas, on n'en supprime pas, on ne change pas leur valeur. Pas de thème.
- **`get_style`** : on ne l'appelle pas. Ce sont des styles de référence de pen.dev. Ici le style est le DS.

## Composants

| Composant | ID |
| --- | --- |
| Logo | `K0kso` |
| Nav bar | `zoHLm` |
| Dropzone | `BKxyX` |
| step_bloc | `MHweX` |
| Carte sortie | `e4JMFF` |
| Champ lu | `m4Rlg7` |
| Rail de décision | `xaVwq` |
| Bloc texte | `bo6jx` |
| Garanties | `xTEi9` |

- Un composant existe pour le besoin : on pose une instance (`ref`). On ne le redessine pas, on ne le copie pas à plat, on ne détache pas l'instance.
- Une variation passe par les surcharges de l'instance (textes, propriétés exposées). Si elle demande de changer la structure, c'est une question.
- Le composant source ne se modifie que sur demande explicite : il met à jour chaque écran qui l'utilise.
- Boutons et liens : ceux de « 06 États interactifs » (Bouton plein, Bouton contour, Lien texte), repris à l'identique.
- Pas de nouveau composant, pas de `reusable: true` ajouté de soi-même.

## Structure

- Conteneurs en layout (vertical ou horizontal) avec gap et padding. Pas de positionnement absolu pour empiler ou aligner. Rien ne se chevauche, rien n'est coupé.
- Une frame par route, nommée comme la route (`/taxes/malus`). Un nouvel écran ne se crée que sur demande, dans un espace vide du canvas.
- Calques nommés en français, par rôle (« En-tête », « Titre »), comme l'existant. Pas de « Frame 12 ».
- On édite un nœud en place. On ne le supprime pas pour le recréer : le code cite les IDs (`Pencil BKxyX`, `Pencil zoHLm`).

## Périmètre

- On ne touche que les frames nommées dans la demande. Pas de nettoyage, d'alignement ni de renommage au passage.
- Intouchables sans demande explicite : « Immatis — Design tokens », « Immatis — Composants », « Ancien symbole (archive) », « Ancien logo (archive) », « Frame 11 » (exploration, qui porte aussi les sources de Dropzone et step_bloc).
- L'habillage des deux frames de documentation (Inter, JetBrains Mono, gris en dur) n'est pas le DS. On ne le reprend pas sur un écran.
- Des écrans portent des valeurs en dur hors DS (gap 24, tailles 16 / 28 / 13, rayon 999…). Ce ne sont pas des précédents. On ne les recopie pas, on ne les corrige pas sans demande, on les signale. Si un nouvel élément doit s'aligner sur l'une d'elles, c'est une question.
- Pas de variantes, pas d'agents en parallèle, pas d'exploration « Style » ou « Creative » sans demande.
- Édition par le MCP pencil uniquement. Pas d'édition directe du JSON (`sed`, script). La lecture seule est permise.
- Pas de `save` sans demande.

## Contenu

- Les textes viennent de la demande, de l'écran existant ou de `apps/web`. On n'invente ni chiffre, ni règle, ni libellé de verdict. Pas de lorem ipsum : s'il manque un texte, c'est une question.
- Une maquette ne change pas le verdict : `.cursor/rules/regles-metier.mdc` s'applique. Si une carte contredit `packages/core/rules.test.ts`, on nomme l'écart, on ne choisit pas.

## De la maquette au code

- On lit les nœuds, les variables et les instances, pas une capture d'écran.
- Les tokens sont dans `apps/web/src/app/globals.css`. Une valeur de maquette absente des tokens ne devient pas un nouveau token CSS : question.
- Un composant de maquette correspond à un composant de code, avec `Pencil <ID>` en commentaire de tête, comme dans `Dropzone.module.css`.

## Après

- Capture de chaque frame modifiée : rien de coupé, rien qui déborde, rien qui se chevauche.
- Compte rendu : nœuds créés ou modifiés (nom et ID), variables et composants utilisés, valeurs hors DS rencontrées, questions ouvertes.

## Exemple

Demande : « ajoute un bandeau d'alerte orange sur /result ». Le DS n'a ni orange ni bandeau. Il a `color/status/warn-bg`, `color/status/warn-text` et la Carte sortie. On ne crée pas d'orange, on ne dessine pas de bandeau. On demande : « Ni orange ni bandeau dans le DS. Le plus proche : une Carte sortie, ou un bloc en `warn-bg` / `warn-text`. Lequel ? »
