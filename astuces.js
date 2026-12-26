// Astuces de départ, pour iPhone 13 Pro. Une ligne = un conseil.
// Ne jamais réutiliser ni changer un id : c'est lui qui relie l'astuce à la version modifiée sur l'iPhone.
const ASTUCES = [
['paysage-1','paysage','Lever ou coucher de soleil',`Objectif 1x, le plus lumineux.
Touche le ciel près du soleil, pas le soleil lui-même, puis baisse un peu l’exposition en glissant le doigt vers le bas.
Maintiens le doigt pour verrouiller la mise au point et l’exposition (AE/AF).
Reste 15 à 20 minutes après le coucher : les couleurs montent souvent à ce moment-là.`],
['paysage-2','paysage','Grand panorama avec un premier plan',`Objectif 0,5x, iPhone bas et bien droit.
Place un rocher, une fleur ou une barque tout près, en bas de l’image.
Active la grille et pose l’horizon sur une ligne, pas au milieu.
Garde les visages et les arbres loin des bords : le 0,5x les étire.`],
['paysage-3','paysage','Cascade ou vagues en effet filé',`Active Live Photo et cale l’iPhone sur un trépied ou un rocher.
Prends la photo sans bouger pendant 3 secondes.
Dans Photos, touche le bouton Live Photo, puis choisis Pose longue.
Préfère l’ombre ou un ciel couvert.`],
['paysage-4','paysage','Photo à retoucher ensuite',`Active Apple ProRAW dans Réglages, Appareil photo, Formats, puis touche RAW dans l’appareil photo.
Utile quand le ciel est très clair et le sol très sombre.
Compte environ 25 Mo par photo : garde-le pour les plus belles scènes.
ProRAW ne marche ni avec Live Photo ni en mode Portrait.`],

['digiscopie-1','digiscopie','Faire disparaître le cercle noir',`Objectif 1x, bien centré sur l’oculaire.
Approche ou éloigne l’iPhone de quelques millimètres jusqu’à ce que l’image s’ouvre.
Zoome ensuite vers 1,5x à 2x pour sortir le bord noir du cadre.
Un adaptateur à la taille de ton oculaire garde l’alignement et bloque la lumière parasite.`],
['digiscopie-2','digiscopie','L’iPhone change d’objectif tout seul',`Si près de l’oculaire, il peut passer en macro sur le 0,5x.
Active le contrôle de la macro dans Réglages, Appareil photo.
Quand la fleur apparaît à l’écran, touche-la pour couper la macro.
Reste sur 1x et vérifie que l’image ne saute plus.`],
['digiscopie-3','digiscopie','Oiseau posé',`Fais d’abord la netteté avec la bague de la longue-vue, puis touche l’œil de l’oiseau à l’écran.
Verrouille la mise au point et l’exposition (AE/AF) en maintenant le doigt.
Commence au grossissement le plus faible : l’image est plus claire et tremble moins.
Déclenche avec le retardateur de 3 s ou une télécommande Bluetooth.`],
['digiscopie-4','digiscopie','Oiseau blanc ou à contre-jour',`Aigrette en plein soleil : baisse l’exposition jusqu’à revoir le détail des plumes.
Oiseau sombre sur ciel clair : monte-la un peu, même si le ciel devient blanc.
Place-toi avec le soleil dans le dos dès que possible.`],
['digiscopie-5','digiscopie','Oiseau qui bouge sans arrêt',`Prends une rafale en glissant le bouton de prise de vue vers la gauche, puis garde la meilleure.
Ou filme en 4K à 60 images par seconde.
Laisse un peu d’espace devant le bec.
Il faut beaucoup de lumière : évite les forts grossissements.`],

['voielactee-1','voielactee','Première photo de la Voie lactée',`Trépied obligatoire et objectif 1x, le plus lumineux.
En mode Nuit, règle la durée sur Max. Sur trépied, elle peut monter jusqu’à 30 s.
Utilise le retardateur de 3 ou 10 s pour ne pas faire bouger l’iPhone.
Coupe le flash et baisse la luminosité de l’écran.`],
['voielactee-2','voielactee','Choisir la bonne nuit',`Vise la semaine autour de la nouvelle lune, loin des lampadaires.
Le centre de la Voie lactée se voit surtout de mars à septembre, vers le sud.
Prépare l’heure et la direction dans PhotoPills.
Laisse tes yeux s’habituer au noir une vingtaine de minutes.`],
['voielactee-3','voielactee','Les 30 secondes ne s’affichent pas',`L’iPhone doit être parfaitement immobile : vérifie le trépied et le vent.
La scène doit être vraiment sombre.
Touche le bouton du mode Nuit, puis pousse le curseur vers Max.
Sinon, une appli à réglages manuels permet de choisir la durée et la sensibilité.`],
['voielactee-4','voielactee','Garder du détail pour la retouche',`Active ProRAW : il fonctionne aussi en mode Nuit.
Prends une dizaine de photos du même cadre pour choisir, ou les assembler plus tard.
Ajoute une silhouette au premier plan : palmier, rocher, personne immobile.
Évite le 0,5x et le 3x, moins lumineux.`],

['portrait-1','portrait','Portrait avec un fond flou',`Mode Portrait, d’abord en 3x, avec du recul.
Éloigne la personne du fond : plus il est loin, plus il paraît flou.
Attends que le nom de l’éclairage devienne jaune avant de déclencher.
Le flou se règle après coup dans Photos, avec Modifier.`],
['portrait-2','portrait','Plein soleil',`Mets la personne à l’ombre, tournée vers la lumière.
Sinon, place le soleil derrière elle, touche son visage et monte un peu l’exposition.
Évite midi : les ombres creusent les yeux.`],
['portrait-3','portrait','Le soir ou en intérieur',`Passe en 1x, bien plus lumineux que le 3x.
Rapproche la personne d’une fenêtre ou d’une lampe douce.
Demande-lui de ne pas bouger pendant le mode Nuit.
Une petite lumière placée sur le côté vaut mieux que le flash.`],
['portrait-4','portrait','Peaux foncées',`Touche le visage pour y faire la mise au point.
Ajuste l’exposition sur la peau, pas sur le fond ni les vêtements.
Cherche une lumière douce de côté, qui dessine le relief.
Compare deux ou trois expositions : l’automatique éclaircit parfois trop.`],

['eau-1','eau','Avant de mettre l’iPhone à l’eau',`Utilise toujours un caisson ou une pochette étanche. Apple déconseille d’immerger l’iPhone, et sa garantie ne couvre pas les dégâts liés aux liquides.
Teste le caisson vide dans une bassine avant chaque sortie.
Vérifie le joint : ni cheveu, ni sable.
Mode avion, batterie pleine, puis rinçage à l’eau douce en sortant.`],
['eau-2','eau','Près de la surface, en snorkeling',`Approche-toi : moins il y a d’eau entre toi et le sujet, plus l’image est nette et colorée.
Objectif 1x ou 0,5x, sans zoom.
Garde le soleil dans le dos pour les couleurs.
Vise le matin, par mer calme.`],
['eau-3','eau','Image trop bleue ou trop verte',`Les rouges disparaissent avec la profondeur : reste peu profond ou ajoute une lampe pour les sujets proches.
Un filtre rouge aide surtout entre 5 et 15 m, par beau temps. Plus haut, il rougit trop.
Corrige ensuite la chaleur et la teinte dans Photos.
ProRAW laisse plus de marge pour rattraper les couleurs.`],
['eau-4','eau','L’écran ne répond plus sous l’eau',`C’est normal : l’eau perturbe l’écran tactile.
Ouvre l’appareil photo et choisis l’objectif avant de plonger.
Déclenche avec le bouton de volume ou les commandes du caisson.
Tu peux aussi filmer en 4K et extraire une image plus tard.`],
['eau-5','eau','Tortues et poissons',`Garde au moins 5 m avec une tortue, sans la toucher ni la poursuivre. Vérifie les règles du lieu.
Reste sur le côté et laisse-la venir ou remonter respirer.
Filme plutôt que d’enchaîner les photos.
Pour les poissons, attends sans bouger, à leur hauteur.`],

['animaux-1','animaux','Animal en mouvement',`Prends une rafale en glissant le bouton de prise de vue vers la gauche.
Cherche la pleine lumière : elle permet une vitesse plus rapide.
Fais la mise au point là où il va passer.
Coupe le mode Nuit, qui rendrait l’animal flou.`],
['animaux-2','animaux','Animal craintif, à distance',`Objectif 3x. Au-delà, le zoom numérique perd du détail.
Approche lentement, en biais, et arrête-toi s’il te regarde.
Coupe le son et le flash.
Pour aller plus loin, passe à la digiscopie.`],
['animaux-3','animaux','Portrait de ton animal',`Mets l’iPhone à la hauteur de ses yeux.
Touche l’œil le plus proche pour la mise au point.
Mode Portrait s’il reste calme, mode Photo s’il bouge.
Demande à quelqu’un de tenir une friandise près de l’objectif.`],
['animaux-4','animaux','Lézard ou colibri',`Lézard : passe en 3x pour garder tes distances.
Colibri : choisis une fleur qu’il visite, cadre-la et attends.
Filme en ralenti, 1080p à 240 images par seconde, en plein soleil.
Verrouille la mise au point sur la fleur.`],

['macro-1','macro','Fleur ou insecte de tout près',`L’iPhone passe en macro tout seul, jusqu’à environ 2 cm du sujet.
Avance et recule doucement jusqu’à la netteté, puis déclenche.
Prends plusieurs photos : à cette distance, le moindre mouvement compte.
Attention à l’ombre de l’iPhone.`],
['macro-2','macro','Garder la main sur la macro',`Active le contrôle de la macro dans Réglages, Appareil photo.
Touche la fleur à l’écran pour l’activer ou la couper.
Pour garder ton choix, active-le aussi dans Conserver les réglages.
Coupe-la si le 1x suffit : il est plus lumineux.`],
['macro-3','macro','Vent ou insecte qui bouge',`Sors tôt : l’air est calme et les insectes bougent moins.
Tiens la tige entre deux doigts, hors du cadre.
Prends une rafale et garde l’image la plus nette.
Ajoute une petite lumière de côté pour figer le mouvement.`],
['macro-4','macro','Gouttes et textures',`Éclaire de côté ou par-derrière pour faire briller les gouttes.
Place l’iPhone parallèle au sujet pour garder toute la surface nette.
Baisse un peu l’exposition si les reflets sont blancs.
Un brumisateur imite très bien la rosée.`]
].map(a => ({ id: a[0], g: a[1], s: a[2], r: a[3], i: 'iPhone 13 Pro', t: 0 }));
