---
name: "ecrire-un-article-immatis"
description: "Rédiger ou réécrire un article du blog Immatis (import de véhicule : homologation, AVDT, RTI, TVA, malus, coût de la carte grise, volets, radiation) directement comme écran dans la maquette design/immatis.pen. Sources : les écrans d'articles déjà dans la maquette et packages/core. Ton pédagogue et neutre, composants et maillage du blog. À utiliser dès que Samy demande un article, une page de blog, un pilier ou un satellite pour Immatis ; remplace redaction pour ce contenu."
---

# Écrire un article Immatis

Un article = un écran dans `design/immatis.pen`. Pas de fichier markdown, pas de doc, pas d'artifact.

## 1. Sources

- Les écrans d'articles déjà présents dans la maquette (frames `/guide-import/...`). Les lire en entier avant chaque article : ils évoluent.
- `packages/core/rules.ts` et `packages/core/json/` pour ce que fait l'outil et les barèmes qu'il applique.

Ne sont pas des sources : le web, les connaissances générales, le souvenir d'un article précédent hors maquette.

Règles qui en découlent :

- Chaque phrase factuelle se retrouve dans un écran existant ou dans `packages/core`. Sinon elle est supprimée.
- Aucun prix, délai, pièce de dossier ou étape de procédure hors de ces sources.
- Matière mince : article court. Ce qui manque tient en une phrase sous « Ce que cette page ne couvre pas ». Ne pas combler, ne pas complexifier.
- Sujet sans matière dans les sources : ne pas créer l'écran. Le dire et nommer ce qui manque.
- Aucune référence légale (code, article, texte, « §25a ») ni bloc « sources » dans le corps.

### Règle et outil : deux choses

- La règle : ce que l'administration applique.
- L'outil : ce que fait Immatis (`packages/core`), qui s'écarte parfois de la règle.

Le corps de l'article expose la règle. La section finale « Immatis » dit ce que l'outil lit et ce qu'il ne fait pas. Ne jamais présenter un comportement de l'outil comme la règle, ni l'inverse.

## 2. Lecteur et ton

Le lecteur est un particulier qui a repéré une voiture à l'étranger et ne connaît rien à l'homologation.

- Chaque terme et chaque sigle est défini à sa première apparition.
- Une idée par phrase. Phrases courtes, présent de l'indicatif.
- Neutre : les faits et les règles, sans commentaire. Aucune prise de parti. Pas de « piège », « arnaque », « vraiment », « enfin ».
- Pas d'anecdote, pas de cas terrain, pas de mise en scène.
- Pas d'argument commercial pour Immatis dans le corps (le bandeau de fin existant suffit).

## 3. Vocabulaire

- « rubrique » suivie de son code (rubrique K, rubrique D.2). Pas « champ », pas « case ».
- « carte grise étrangère » dans le texte courant ; « certificat d'immatriculation définitif et harmonisé » quand la distinction avec provisoire ou export compte.
- Libellés des rubriques : ceux de `packages/core/json/minimal_coc.json`, à l'identique.
- Les trois voies : aucune démarche, AVDT, RTI.
- Verdict de l'outil sans donnée : « indéterminable ».

## 4. Construire l'écran

1. Copier l'écran d'article existant le plus proche (pilier ou satellite du même silo), jamais partir de zéro. Le placer à droite des écrans d'articles, même `y`, 200 px d'écart.
2. Nommer la frame par son URL : `/guide-import/<silo>` pour un pilier, `/guide-import/<silo>/<nom>` pour un satellite (minuscules, tirets, sans accents).
3. Remplacer le contenu dans la structure copiée :
   - fil d'Ariane (Guide de l'import › Silo › Article) ;
   - Titre (la requête du lecteur dedans), Chapeau (2 à 3 phrases qui donnent la réponse), Date « Mis à jour le <jour mois année> » du jour ;
   - un H2 par question du lecteur, Paragraphe, H3 si besoin ;
   - « Ce que cette page ne couvre pas » seulement si la matière manque ;
   - « Immatis » toujours en dernier : 2 à 4 phrases, rubriques lues, verdict rendu, ce que l'outil ne fait pas.
4. Réutiliser les composants et blocs existants, ne pas en dessiner de nouveaux :
   - `Nav bar` ; bloc « Rubrique lue sur la carte grise » (`Champ lu`) pour la rubrique clé ; tableaux (Cellule) dès qu'une règle a des conditions ou un barème ; puces numérotées (01, 02…) pour un ordre de lecture ; `Rail de décision` pour une suite de conditions ;
   - carte de sortie de l'outil (`Carte sortie` et ses variantes) dans la colonne latérale, avec un exemple cohérent avec l'article ;
   - sommaire des silos dans la colonne latérale, cartes « En détail / Page pilier / Dossier suivant » en bas, bandeau de fin et pied de page.
5. Pas de FAQ, pas de conclusion, pas d'appel à l'action en plus du bandeau existant.
6. Ajuster la hauteur de l'écran au contenu, vérifier qu'aucun texte n'est coupé, puis faire une capture.

## 5. Silos et maillage

| Silo | Question du lecteur | Écran pilier | Sorties de l'outil |
| --- | --- | --- | --- |
| homologation | Pourra-t-elle être immatriculée en France ? | `/guide-import/homologation` | voie : aucune, AVDT, RTI |
| taxes | Combien en plus du prix ? | `/guide-import/taxes` | TVA, malus, coût de la carte grise |
| papiers | Les papiers sont-ils bons ? | `/guide-import/papiers` | volets, radiation |

- Ordre entre silos : homologation → taxes → papiers (cartes « Dossier suivant / précédent » des piliers).
- Un satellite a une carte « Page pilier » vers son pilier. Le pilier a une carte « En détail » par satellite.
- Nouveau satellite : l'ajouter au sommaire des silos de **tous** les écrans d'articles, et ajouter sa carte « En détail » sur le pilier.
- Lien dans le corps : seulement vers un écran qui existe.
- Sujet hors des trois silos : ne pas créer de silo, poser la question.

## 6. Relecture avant de rendre

1. Chaque fait se retrouve dans un écran existant ou dans `packages/core`.
2. Aucun comportement de l'outil dans le corps, aucune règle inventée dans la section « Immatis ».
3. Chaque terme est défini à sa première apparition.
4. Aucun jugement, aucune anecdote, aucune référence légale.
5. Sommaire des silos et cartes de maillage à jour sur tous les écrans ; aucun texte coupé.

## Réponse à Samy

Trois lignes au plus : le nom de l'écran, les sources utilisées, ce qui a été écarté faute de matière.
