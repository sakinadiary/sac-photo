# Mon sac photo

Appli web pour ranger son matériel de photo sur iPhone et ses envies, par usage. Elle s'ouvre sans réseau une fois ajoutée à l'écran d'accueil.

Les listes restent sur l'appareil : rien n'est envoyé ici.

À chaque modification, changer `VERSION` dans `sw.js`, sinon l'iPhone garde l'ancienne version.

`plus.js` contient la recherche, Autour de moi, les notes (images à faire, réglages, entretien) et l’idée du jour. La position n’est ni gardée ni envoyée.

Les astuces de départ sont dans `astuces.js`. Ne change jamais leur `id` : l'appli garde sur l'iPhone les astuces modifiées, reliées par cet `id`. Les sources des guides Vidéo et Filtres sont en commentaire dans le fichier.

Les espèces de Martinique sont dans `especes.js`, leurs photos dans `especes/`. Là aussi, les `id` ne changent jamais. Pour remplacer une photo, donner un nouveau nom de fichier : l'iPhone garde les photos déjà téléchargées.

Photos des espèces : publiées sur iNaturalist sous licence CC0, CC BY ou CC BY-SA, recadrées et réduites. Auteur, licence et observation d'origine sont dans le champ `p` de chaque espèce et affichés dans l'appli. Les photos CC BY-SA recadrées restent sous CC BY-SA.

L'inventaire du street art est dans `rue.js` (liens vers les sources, aucune photo copiée). Ses `id` ne changent jamais non plus.

Les images d'exemple des astuces sont dans `exemples.js` et `exemples/`, avec leur auteur et leur licence. Beaucoup viennent de Flickr (CC BY 2.0), trouvées dans Open Images. Les « avant, après » sont retouchés à partir des photos d'espèces, sous la même licence.

Les défis d'une semaine sont dans `defis.js`, avec des `id` qui ne changent jamais.

Les photos ajoutées dans l'appli restent dans l'IndexedDB de l'appareil (`sac-photo-photos`) et ne sortent que par le fichier de sauvegarde.

Le calendrier nature est dans `calendrier.js`, avec ses sources et ce qui reste incertain.

L'historique des prêts et le carnet de sorties restent aussi sur l'appareil. « Sauvegarde » accepte un fichier `images` (id d'objet, photo, vignette) qui complète les objets sans photo, sans rien écraser. Ne jamais mettre ce fichier dans ce dépôt.

Police : Gabarito, sous licence SIL OFL 1.1 (`OFL.txt`).

Les sacs (type « Sacs ») ont un volume, des situations et peuvent porter ou non un trépied : « Préparer mon sac » s'en sert pour en conseiller un. La place prise par chaque objet est une estimation par type (`PLACE` dans `index.html`).

La roue chromatique (guide Couleurs) est dessinée dans `index.html`, sans dépendance. Roue « Peinture » : rouge, jaune, bleu. Roue « Écran » : rouge, vert, bleu.

Cadrage : chaque astuce a son schéma, dessiné dans `astuces.js` (SCHEMAS). Astrophoto garde l'identifiant `voielactee` : ne pas le changer, le matériel déjà classé y est relié.

Inspirations (dans Guides) : même stockage que le matériel (`l: 'inspi'`), champ `inspi` dans la sauvegarde. Aucune liste dans ce dépôt.

Guide Applis : catalogue APPLIS et choix par situation CHOIX dans `astuces.js`. Les applis ne comptent pas dans Préparer mon sac, elles y ont leur propre liste.

Lieux et fêtes (onglet « À voir ») : `lieux.js`, `id` fixes. Les dates connues (`dt`) sont à compléter chaque année, et les accès à revérifier. Les visites sont gardées avec le street art, marquées `k: 'l'`.

Guide Son : `MICROS` et `CHOIX_SON` dans `astuces.js`. Les micros sont reconnus par leur nom dans les listes de l'iPhone ; aucun matériel personnel dans ce dépôt.

`expositions.json` est mis à jour chaque semaine, à part. L’appli le lit sur le réseau et garde la dernière copie : ne pas l’ajouter à `sw.js`.
