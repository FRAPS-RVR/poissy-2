# Poissy 2

Version autonome pour le dépôt séparé `poissy-2`, à partir de Poissy au commit `5017ff01e6fdc3ad1ee180da2ae93864680150d0`. La page, les illustrations, les polices et le service worker sont statiques. Aucune compilation nécessaire.

## Installation après accord de publication

La destination prévue est GitHub Pages, branche `main`, dossier racine du nouveau dépôt. L’adresse prévue est `https://fraps-rvr.github.io/poissy-2/`. Conserver les fichiers à la racine, avec le dossier `assets` complet. L’application utilise le service Google déjà déployé. Aucun changement de script ou du premier dépôt n’est nécessaire.

1. Sur l’iPhone, ouvrir l’adresse de Poissy 2 dans Safari. Si la liaison du premier Poissy est disponible sur cette même origine, Poissy 2 la lit. Si Safari la sépare du premier raccourci, coller le **lien privé actuel** de Poissy dans le champ masqué. Le format accepté contient le fragment `#k=…&p=…`. Aucune création de clé. Ne jamais transmettre ce lien ni l’ajouter au dépôt.
2. Conserver l’icône proposée ou toucher **Choisir ma photo**, recadrer, puis valider. La photo choisie pour l’icône reste dans le stockage du navigateur. Sur l’écran d’installation, l’adresse contient temporairement le fragment privé pour permettre le premier démarrage depuis l’écran d’accueil. Garder cette adresse confidentielle.
3. Dans Safari, choisir **Partager → Sur l’écran d’accueil**, garder l’ouverture comme app web puis ajouter **Poissy 2**. Lancer cette nouvelle icône en conservant celle de Poissy. Le mode autonome mémorise la liaison puis retire le fragment de la barre d’adresse. Si iOS isole le stockage ou retire le fragment, réutiliser le même lien privé.
4. Sous Windows, ouvrir l’adresse dans un navigateur moderne et employer la même liaison existante si nécessaire.

## Utilisation

- **Accueil** affiche le plus grand total de pas du jour le plus récent renseigné. Toucher le nombre jaune pour voir les jours du plus récent au plus ancien. Les lignes « Pas Suunto JJ/MM/AAAA : nombre » et « Pas Santé JJ/MM/AAAA : nombre » du journal Sport peuvent se terminer par une heure comme « (relevé à 21h19) ». Pour chaque date, seul le maximum est retenu, quel que soit l’ordre des lignes. En cas d’égalité entre les deux sources, le total apparaît une seule fois sans privilégier une source. Les dates impossibles sont ignorées. Un zéro enregistré est affiché. Sans relevé valide, un tiret remplace la valeur.
- **Programme** présente les silhouettes de face et de dos. Les zones orange indiquent les muscles sollicités par les exercices identifiés. Sélectionner la salle puis toucher une zone ou ouvrir la liste.
- **Programme → Progression → Par muscle** permet de faire tourner le personnage en glissant horizontalement, avec les commandes de vue ou les flèches du clavier. Toucher un muscle pour le mettre en lumière et zoomer. La croix ou Échap retrouve la vue de départ. Le titre de la fiche ouvre directement la liste. Une flèche fait tourner de 15°, Maj avec une flèche de 2°. Début et Fin donnent la face et le dos. Entrée ouvre la liste. Le réglage système de réduction des animations supprime les transitions et l’élan.
- Les 92 prises du film, images 1674 à 1765, sont alignées sur le même axe. Huit vues intermédiaires sont calculées pour raccorder le dernier angle au dos symétrique. Le miroir assure la deuxième moitié du tour. Les quatre planches locales ne sont chargées en mémoire qu’à l’ouverture du corps. Le dessin ne change pas à l’arrêt. Les zones suivent des points de repère relevés sur plusieurs angles.
- Le dessin haute définition reprend le personnage de la vidéo. Des courbes vectorielles redessinent la tête et les 15 groupes musculaires par-dessus les images détourées. Les mains et les pieds gardent la définition du film. Pour chaque muscle, le tracé du contour sert aussi au remplissage blanc et à la sélection tactile. En cas de chevauchement, le groupe au premier plan a priorité.
- Un glissement puis un lâcher rapide prolongent le mouvement par inertie. Maintenir le doigt avant de le lever permet de garder un angle précis. Toucher un autre muscle en vue rapprochée déplace la caméra directement vers celui-ci.
- Les exercices et cibles de l’agenda et du carnet de la salle sélectionnée précèdent les anciens exercices et les classiques **hors programme**. Les associations utilisent les noms reconnus par Poissy et le catalogue complémentaire. Les mouvements inconnus ne reçoivent pas d’affectation arbitraire.
- La **progression de charge** compare, par exercice et dans la même salle, la première et la dernière charge de la période. Pour une séance à charges variables, elle retient la charge la plus lourde. Le pourcentage du muscle est la moyenne des variations relatives des exercices comparables. Toucher le pourcentage pour voir les dates et les kilos. Il faut deux dates distinctes et une charge initiale positive. Les cibles prévues et les exercices non effectués sont exclus. Sans comparaison possible, la fiche le signale.
- **Par séance** reprend les suivis Push, Pull, Jambes et Course. Les autres onglets donnent accès à la semaine, à la santé et à la nutrition.

## Données et fonctionnement hors ligne

Les deux versions lisent et enregistrent les bilans dans le même journal. Actualiser l’autre application après un enregistrement. Éviter d’éditer simultanément le même brouillon dans les deux applications.

Les écritures locales de Poissy 2 utilisent le préfixe `p2:`. Sur le domaine prévu, seules la liaison et l’icône existantes peuvent être lues dans le stockage du premier Poissy. Les deux raccourcis partagent une origine web, donc conserver cette origine sous contrôle. Le cache statique `p2-static:` est limité au chemin du nouveau dépôt. Il ne contient ni clé, ni requête Google, ni photo personnelle. Après un premier chargement en ligne, l’application peut afficher la dernière copie locale et garder un brouillon sans réseau. L’enregistrement dans le journal nécessite une connexion.

## Vérifications locales

Essais avec des données synthétiques, WebKit en format iPhone et Chromium en format ordinateur. Vérifications de la liaison existante, du recadrage, du stockage séparé, des pas, des changements de salle, de la rotation et du zoom, de la progression, du calendrier, des pesées, des séries et du mode hors ligne. Les deux versions ont lu les bilans l’une de l’autre via un service simulé. La validation sur appareil physique et avec le vrai journal reste à faire après autorisation de mise en ligne.

Les données de démonstration, captures de test et fichiers source personnels ne font pas partie du site. Les illustrations proviennent des captures et de la vidéo fournies. Les licences d’Archivo et de Manrope figurent dans `assets`.
