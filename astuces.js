// Astuces de départ, pour iPhone 13 Pro. Une ligne = un conseil. Ensuite, au choix : à qui l'astuce s'adresse, puis son sous-groupe.
// Ne jamais réutiliser ni changer un id : c'est lui qui relie l'astuce à la version modifiée sur l'iPhone.
const BM = 'iPhone 13 Pro, avec Blackmagic Camera 3.6';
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
Un brumisateur imite très bien la rosée.`],

// Vidéo : vérifié le 26 décembre 2026 avec les pages Blackmagic Camera (caractéristiques, App Store, version 3.6), la fiche iPhone 13 Pro d'Apple et worldstandards.eu (50 Hz en Martinique).
// Les forces de filtre ND sont calculées pour l'objectif 1x (f/1,5) avec une sensibilité proche du minimum.
['video-1','video','Mes réglages de départ',`Résolution 4K, 25 images par seconde, codec HEVC (H.265).
Obturateur à 180°, soit 1/50 s. Sensibilité (ISO) la plus basse possible.
Balance des blancs réglée à la main, puis verrouillée.
Couleur en Rec.709.
Touche une valeur en haut de l’écran pour la changer. Le reste est dans les réglages de l’appli.`,BM],
['video-2','video','Des mouvements naturels : la règle des 180°',`Le temps de pose vaut la moitié d’une image : 1/50 s à 25 images par seconde, 1/60 s à 30, 1/120 s à 60.
Dans les réglages de la caméra, choisis d’afficher l’obturateur en angle (Shutter Measurement) et mets 180°. Il suivra tout seul si tu changes la cadence.
Plus rapide que ça, le mouvement devient saccadé. C’est utile seulement pour un effet nerveux.`,BM],
['video-3','video','Plein soleil avec un filtre ND',`Règle d’abord 25 images par seconde, 180° et la sensibilité au plus bas. L’image sera trop claire : c’est normal.
Ajoute du ND jusqu’à retrouver une bonne lumière, sans toucher à l’obturateur.
Pour commencer en 1x : ND64 à ND128 en plein soleil, ND8 à ND16 à l’ombre ou par temps couvert.
Le 3x reçoit moins de lumière : essaie environ deux crans de moins, par exemple ND16 à ND32 en plein soleil.
Retire le filtre dès que la lumière baisse.`,BM],
['video-4','video','Plein soleil sans filtre',`L’ouverture de l’iPhone 13 Pro est fixe : sans ND, seul un obturateur plus rapide assombrit assez l’image.
Garde la sensibilité au plus bas et laisse l’obturateur monter.
Évite alors les gestes rapides et les sujets qui traversent le cadre : ce sont eux qui paraissent saccadés.
Filmer à l’ombre ou en fin de journée règle souvent le problème.`,BM],
['video-5','video','Tout verrouiller avant de filmer',`Un réglage automatique qui change en plein plan se voit beaucoup.
Règle la sensibilité, l’obturateur et la balance des blancs, puis verrouille-les.
Maintiens le doigt sur le sujet pour bloquer la mise au point et l’exposition.
Active aussi le verrouillage de la balance des blancs pendant l’enregistrement (Lock White Balance on Record).
Un toucher par erreur peut relancer l’automatique : revérifie juste avant de lancer.`,BM],
['video-6','video','Garder les mêmes couleurs d’un plan à l’autre',`Balance des blancs : environ 5600 K au soleil, 6500 K sous les nuages, 3200 K sous des lampes chaudes.
Règle-la avec le filtre déjà en place, car certains ND changent un peu les couleurs.
Une feuille blanche dans la même lumière que le sujet sert de repère.
Règle-la à nouveau quand tu changes de lieu, pas au milieu d’un plan.`,BM],
['video-7','video','Voir si l’image est trop claire',`Active les zébrures (Zebra), vers 95 % : elles couvrent ce qui va devenir blanc sans détail.
Quelques zébrures sur un reflet ou le soleil, c’est normal. Sur un visage ou une aigrette, assombris.
Les fausses couleurs (False Color) montrent la lumière par zones, pratique pour garder un visage pareil dans tous les plans.
Fais un essai de quelques secondes et regarde-le : ces aides ne sont pas toujours exactes.`,BM],
['video-8','video','Mise au point qui ne pompe pas',`Passe en mise au point manuelle quand le sujet reste à la même distance.
L’aide à la mise au point (Focus Assist) colore les contours nets.
Pour passer d’un sujet à l’autre, enregistre des points de mise au point avant de filmer et fais glisser de l’un à l’autre.
Si le sujet avance vers toi, l’automatique reste souvent plus sûr.`,BM],
['video-9','video','Choisir la stabilisation',`Sur trépied : coupe-la, ou compare Off et Standard sur un essai.
À la main : Standard.
En marchant : Cinematic, ou Extreme si ça bouge beaucoup. L’image est alors plus recadrée, donc cadre un peu plus large.
Coudes contre le corps, pas courts et souples : ça aide plus que le réglage.`,BM],
['video-10','video','Couleurs : pas d’Apple Log sur le 13 Pro',`Apple Log demande un iPhone 15 Pro ou un modèle Pro plus récent. Sur le 13 Pro, choisis Rec.709.
Les réglages et LUT « Apple Log » des tutoriels ne conviennent donc pas à tes images.
Soigne la lumière dès le tournage : Rec.709 laisse moins de marge pour corriger ensuite.
Garde un peu de détail dans le ciel, les zones brûlées ne reviennent pas.`,BM],
['video-11','video','HEVC ou ProRes ?',`HEVC (H.265) suffit presque toujours et prend peu de place. Choisis un débit élevé.
ProRes supporte mieux les retouches poussées, mais ses fichiers peuvent être jusqu’à 30 fois plus lourds.
Sur un iPhone 13 Pro de 128 Go, ProRes est limité à 1080p et 30 images par seconde. Avec plus de stockage, il monte à 4K et 30.
Regarde le temps restant affiché avant une longue prise.`,BM],
['video-12','video','Un beau ralenti',`Filme à 60 images par seconde avec un obturateur à 1/120 s, puis ralentis au montage dans un projet à 25 : tout va 2,4 fois moins vite.
Il faut plus de lumière qu’à 25 : retire environ un cran de ND.
Vagues, ailes, danse et eau qui gicle s’y prêtent bien.
Garde les plans parlés à 25 images par seconde.`,BM],
['video-13','video','Des bandes ou un scintillement sous les lampes',`En Martinique le courant est à 50 Hz : filme à 1/50 s ou 1/100 s en intérieur.
Dans les réglages, choisis 50 Hz pour l’obturateur sans scintillement (Flicker Free).
Certaines LED scintillent quand même : change un peu la vitesse ou utilise une autre lampe.
Fais un essai de 10 secondes et regarde bien les murs clairs.`,BM],
['video-14','video','Filmer le soir ou la nuit',`Retire les filtres ND et CPL. Passe en 1x, l’objectif le plus lumineux.
Garde 25 images par seconde et 1/50 s, puis monte la sensibilité juste ce qu’il faut.
Si c’est encore trop sombre et que rien ne bouge, essaie 1/25 s (360°) : les mouvements seront plus flous.
Rapproche ton sujet d’une lampe : c’est mieux que de monter encore la sensibilité.`,BM],
['video-15','video','Un son propre',`Choisis ton micro externe dans les réglages Audio et vérifie que l’indicateur bouge.
Règle le niveau pour que les moments les plus forts n’atteignent jamais le rouge.
Mets une bonnette en fourrure dès qu’il y a du vent.
Enregistre 20 secondes d’ambiance sans parler : ça aide beaucoup au montage.`,BM],
['video-16','video','Retrouver ses réglages en un geste',`Une fois l’appli réglée, enregistre un préréglage (Settings, Presets, Save New Preset).
Fais-en trois : plein soleil avec ND, intérieur, ralenti.
Après une mise à jour ou un changement d’objectif, vérifie la cadence et la résolution : elles peuvent changer.
Les noms des menus peuvent varier un peu selon la version.`,BM],

// Filtres : vérifié le 26 décembre 2026 avec PhotoPills, B&H, PetaPixel, K&F Concept, Urth, l'ASC, Adorama, Digital Camera World, uwphotographyguide.com, How-To Geek et l'assistance Apple (102434).
['filtre-poser','filtres','Bien poser un filtre sur l’iPhone',`Vérifie qu’il couvre l’objectif que tu utilises, sans coin sombre. Le 0,5x est le plus difficile à couvrir.
Le filtre doit être bien à plat et propre : une trace de doigt se voit surtout face à la lumière.
Évite d’en empiler plus de deux.
Apple prévient que les aimants près des caméras peuvent gêner la mise au point et la stabilisation. Si l’image tremble ou reste floue, essaie sans la bague.
L’iPhone change parfois d’objectif tout seul. Une appli à réglages manuels, comme Blackmagic Camera, permet de le choisir.`,'','Les bases'],
['filtre-nd','filtres','ND fixe : des lunettes de soleil',`Il assombrit toute l’image sans changer les couleurs, du moins s’il est de bonne qualité.
Il sert à garder 1/50 s en vidéo en plein jour, ou à flouter l’eau en photo.
Chaque cran divise la lumière par deux : ND2 = 1 cran, ND4 = 2, ND8 = 3, ND16 = 4, ND32 = 5, ND64 = 6, ND128 = 7, ND1000 = 10.
Inutile à l’ombre profonde ou le soir : il ne ferait qu’ajouter du grain.
Un ND, même très foncé, ne protège pas pour regarder ou photographier le soleil.`,'','Les bases'],
['filtre-ndv','filtres','ND variable : tourner pour doser',`Il contient deux filtres polarisants. En tournant la bague, tu assombris plus ou moins.
Règle l’obturateur et la sensibilité d’abord, puis tourne jusqu’à la bonne lumière.
Il est pratique quand le soleil joue avec les nuages, mais ne le tourne pas en plein plan : la lumière change d’un coup.
Il peut aussi modifier les reflets et le bleu du ciel : compare avant et après.`,'','Les bases'],
['filtre-ndx','filtres','Une croix ou des bandes sombres avec le ND variable',`Tu es trop près du maximum : reviens un peu en arrière.
Le défaut se voit surtout en grand angle. Passe du 0,5x au 1x ou au 3x.
Regarde un ciel uni pour trouver la limite de ton filtre, puis fais un repère sur la bague.
S’il faut plus sombre, prends plutôt un ND fixe.
N’ajoute pas de CPL par-dessus.`,'','Les bases'],
['filtre-pose','filtres','ND en photo : eau lisse et nuages étirés',`Pose l’iPhone sur un trépied.
Avec Appareil photo : Live Photo, 3 secondes sans bouger, puis Pose longue dans Photos. Le ND aide si l’image est trop claire.
Avec une appli de pose longue : essaie 1/2 s pour des vagues qui gardent leur forme, 5 s ou plus pour une mer lisse.
Fais le cadre et la mise au point avant de poser un filtre très foncé.`,'','Les bases'],
['filtre-cpl','filtres','CPL (polarisant) : enlever les reflets',`Tourne la bague en regardant l’écran et arrête-toi quand l’effet te plaît. Recommence si tu passes de l’horizontale à la verticale.
Il enlève les reflets sur l’eau, les vitres et les feuilles mouillées, et rend les verts et les bleus plus riches.
Pour le ciel, il marche mieux à 90° du soleil : fais un L avec la main, le pouce vers le soleil, l’index montre la bonne direction.
Il prend environ 1 à 2 crans de lumière.
Il agit peu sur les reflets du métal. L’effet sur les reflets ne se rattrape pas en retouche.`,'','Les bases'],
['filtre-cplnon','filtres','CPL : quand le retirer',`Quand le reflet est le sujet : flaque, montagne dans l’eau, arc-en-ciel.
En 0,5x et en panorama : une partie du ciel devient bien plus foncée que le reste.
Face au soleil, au lever et au coucher : peu d’effet et plus de reflets parasites.
Le soir et en intérieur, sauf devant une vitre : il assombrit pour rien.`,'','Les bases'],
['filtre-ndcpl','filtres','ND et CPL réunis',`Un seul filtre pour assombrir et enlever les reflets : utile pour filmer la mer ou une rivière en plein jour.
Règle les reflets d’abord, la lumière ensuite.
Sur les modèles à deux bagues, note laquelle fait quoi avant de partir.
Mieux vaut ce filtre qu’un CPL posé sur un ND variable, qui risque de tacher le ciel.`,'','Les bases'],
['filtre-gnd','filtres','ND dégradé (GND) : calmer le ciel',`Sombre en haut, transparent en bas : le ciel garde ses détails et le sol reste clair.
Transition dure pour un horizon droit, comme la mer. Transition douce pour des mornes ou des arbres.
Place la limite sur l’horizon en regardant l’écran. Un modèle carré qui coulisse est bien plus facile à régler qu’un rond.
Sur l’iPhone, le HDR fait déjà une partie de ce travail. Le filtre est surtout utile en vidéo.`,'','Les bases'],
['filtre-gndinv','filtres','ND dégradé inversé : soleil sur l’horizon',`Il est plus sombre au milieu, là où se trouve le soleil, et s’éclaircit vers le haut.
Fait pour les levers et couchers de soleil sur la mer, avec un horizon bien droit.
Place la bande sombre juste sur l’horizon.
Évite-le si un arbre ou une personne dépasse : son haut deviendrait noir.`,'','Les bases'],
['filtre-uv','filtres','UV, skylight et protection',`Ils changent très peu l’image d’un téléphone.
Leur vrai intérêt : arrêter le sable, le sel et les embruns.
Ils protègent mal d’un choc et peuvent ajouter des reflets la nuit : retire-les face aux lampes.
Le skylight ajoute une légère teinte rosée.`,'','Les bases'],

['filtre-nuit','filtres','Filtre de nuit (anti-pollution lumineuse)',`Il retient surtout la lumière orange des vieux lampadaires au sodium.
Il aide peu contre les LED blanches, de plus en plus courantes. L’effet reste discret.
Il assombrit un peu et peut bleuir l’image : corrige avec la balance des blancs, idéalement en RAW.
Loin des villes, retire-le : tu gagneras en lumière.
Il ne remplace pas un lieu bien noir.`,'','Nuit et soleil'],
['filtre-solaire','filtres','Filtre solaire : soleil et éclipse',`C’est le seul filtre pour photographier le soleil de près ou une éclipse. Un ND ordinaire ne suffit pas.
Pose-le avant de viser le soleil, et devant la longue-vue ou les jumelles, jamais derrière.
Ne regarde jamais le soleil à travers : cadre sur l’écran. Pour tes yeux, il faut des lunettes d’éclipse ISO 12312-2.
Objectif 3x, trépied, flash coupé, exposition baissée. Le soleil restera petit.
N’en fabrique pas un toi-même.`,'','Nuit et soleil'],

['filtre-nb','filtres','Jaune, orange, rouge, vert : pour le noir et blanc',`Jaune : les nuages se détachent un peu du ciel bleu.
Orange : même effet, plus marqué. Rouge : ciel presque noir, image très dramatique.
Vert : sépare mieux les feuillages. Bleu : renforce la brume.
Passe ensuite la photo en noir et blanc.
Beaucoup d’applis imitent ces filtres après coup, sans perdre de lumière : essaie d’abord comme ça.`,'','Couleurs'],
['filtre-chaud','filtres','Réchauffant ou refroidissant',`Le réchauffant dore la peau et les fins de journée. Le refroidissant donne une ambiance de petit matin ou de nuit.
Verrouille la balance des blancs, sinon l’iPhone efface l’effet.
Tu obtiens presque la même chose en changeant les kelvins dans Blackmagic Camera.`,'','Couleurs'],
['filtre-couleur','filtres','Couleur unie ou dégradé coloré',`Il teinte toute l’image, ou seulement le ciel avec un dégradé orange, rose, bleu ou tabac.
Verrouille la balance des blancs avant de le poser.
Choisis une scène simple : silhouette, mur, bateau sur l’horizon.
Pour un dégradé, cale la limite sur l’horizon.
Un morceau de gélatine colorée devant l’objectif permet d’essayer sans acheter.`,'','Couleurs'],
['filtre-rehausse','filtres','Rehausseur de rouges',`Il fait ressortir les rouges, les orangés et les bruns : flamboyants, balisiers, terre, toits.
Il change aussi les autres couleurs : vérifie la peau et les blancs.
Règle la balance des blancs avec le filtre en place.
À éviter pour montrer la vraie couleur d’une fleur ou d’un oiseau.`,'','Couleurs'],
['filtre-orbleu','filtres','Polarisant doré et bleu',`Il teinte les reflets en doré ou en bleu selon la façon dont tu le tournes.
Cherche de l’eau, du sable mouillé ou une route après la pluie.
Il dérègle la balance des blancs : règle-la à la main, ou corrige en RAW.
Il assombrit vite les coins en grand angle : reste en 1x ou en 3x.`,'','Couleurs'],
['filtre-eau','filtres','Rouge ou magenta : sous l’eau',`Rouge pour l’eau bleue, magenta pour l’eau verte.
Il rend un peu des rouges que l’eau absorbe. Près de la surface, il rougit trop.
Il aide pour les sujets à plus d’un mètre. De tout près, une lampe donne de meilleures couleurs.
Ne combine pas le filtre et la lampe : le sujet deviendrait trop rouge.`,'','Couleurs'],
['filtre-ir','filtres','Infrarouge : feuillages blancs',`Un filtre 720 nm laisse passer surtout l’infrarouge : les feuilles deviennent claires, le ciel très sombre.
L’iPhone bloque une bonne partie de l’infrarouge : il faut du plein soleil, un trépied et parfois le mode Nuit.
Utilise le 1x et plaque bien le filtre pour éviter les fuites de lumière.
Une tache claire au centre est fréquente. Termine en noir et blanc.
Ce n’est pas un filtre solaire : ne vise jamais le soleil avec.`,'','Couleurs'],

['filtre-mist','filtres','Black Mist : halo doux de cinéma',`Il adoucit les lumières vives et la peau, et baisse un peu le contraste.
Commence par 1/8, discret. 1/4 se voit nettement. 1/2 est un effet assumé.
Très beau avec des lampes, des bougies, un contre-jour ou l’heure dorée.
Trop de soleil dans l’objectif et l’image devient laiteuse : décale-toi un peu.
À éviter pour la macro, les oiseaux et tout ce qui demande du détail.`,'','Créatifs'],
['filtre-blanc','filtres','White Mist, Glow et Gold Mist',`White Mist et Glow : halo plus clair et ombres plus grises que le Black Mist, pour une ambiance de rêve.
Gold Mist : même douceur avec une teinte chaude, jolie sur la peau et au coucher du soleil.
Assombris un peu l’image pour garder du détail dans le halo.
Les forces ne se comparent pas d’une marque à l’autre.`,'','Créatifs'],
['filtre-soft','filtres','Flou doux (Soft Focus)',`Il pose un voile de flou sur toute l’image, dans l’esprit des vieux portraits.
Fais la mise au point sur les yeux et compare avec une photo sans filtre.
Un collant fin tendu devant l’objectif donne un effet proche.
La version « centre net » garde le milieu clair : place le visage au centre.`,'','Créatifs'],
['filtre-etoile','filtres','Étoile (Star)',`Chaque point de lumière devient une étoile à 4, 6 ou 8 branches.
Il faut des points petits et vifs sur fond sombre : guirlandes, bougies, lampadaires, soleil sur les vagues.
Tourne le filtre pour orienter les branches.
Assombris l’image pour des étoiles bien dessinées.
Peu de lumières suffisent : trop d’étoiles brouillent la photo.`,'','Créatifs'],
['filtre-streak','filtres','Traits de lumière (Streak)',`Il étire chaque lampe en une longue ligne, souvent bleue, comme au cinéma.
Idéal pour des phares, des néons ou une lampe de poche tournée vers toi, la nuit.
Tourne-le jusqu’à ce que la ligne soit horizontale.
Ce n’est pas un objectif anamorphique : l’image n’est pas élargie, il n’y a rien à corriger.`,'','Créatifs'],
['filtre-prisme','filtres','Prisme et kaléidoscope',`Il multiplie ton sujet ou ajoute des reflets et des éclats.
Fais la mise au point sur le sujet, verrouille-la, puis pose le filtre.
Prends un sujet simple sur fond uni : visage, fleur, enseigne.
Tourne lentement pendant que tu filmes pour un effet de rêve.
Un prisme en verre tenu à la main au bord de l’objectif permet de doser l’effet.`,'','Créatifs'],
['filtre-arc','filtres','Arc-en-ciel et halo',`L’arc-en-ciel étale chaque lampe en bandes de couleurs. Le halo dessine un cercle lumineux autour.
Cherche une lumière forte et isolée, près du bord du cadre ou derrière la tête de quelqu’un.
Change un peu l’angle : l’effet apparaît et disparaît vite.
Un cristal, un CD ou un verre à facettes donne des reflets semblables.`,'','Créatifs'],
['filtre-bonnette','filtres','Bonnette (Close-up)',`C’est une petite loupe pour s’approcher, notée +1, +2, +4 ou +10.
Mise au point au plus loin, la distance de netteté est d’environ 1 m avec +1, 50 cm avec +2, 25 cm avec +4 et 10 cm avec +10.
Avec le 3x, tu gardes de la distance avec l’insecte.
La zone nette est très fine : avance et recule au lieu de toucher l’écran.
Coupe la macro automatique, qui changerait d’objectif.`,'','Créatifs'],
['filtre-split','filtres','Demi-bonnette (Split Diopter)',`Une moitié agrandit de près, l’autre laisse voir au loin : une fleur et une personne au fond paraissent nettes ensemble.
Fais la mise au point sur le fond, puis avance ou recule l’objet proche jusqu’à ce qu’il soit net.
Cache la limite floue sur une ligne du décor : arbre, porte, horizon.
Tourne le filtre pour changer le côté agrandi.`,'','Créatifs'],
['filtre-bokeh','filtres','Formes dans le flou (cœurs, étoiles)',`Un cache découpé change la forme des lumières floues du fond.
Seul sur l’iPhone, l’effet est faible : l’objectif est trop petit. Il marche mieux avec un adaptateur et un vrai objectif très ouvert, comme un 50 mm.
Place le sujet près de toi et des guirlandes loin derrière.
Le flou du mode Portrait est calculé : il ne prend pas la forme du cache.`,'','Créatifs'],
['filtre-maison','filtres','Filtres faits maison',`Collant tendu : douceur et petits halos.
Film alimentaire froissé autour de l’objectif, centre laissé libre : bords rêveurs.
Papier de bonbon transparent : couleur. Verre d’eau ou cristal : reflets.
Protège l’objectif : rien de gras ni de rugueux contre le verre.
Jamais de filtre maison pour le soleil.`,'','Créatifs'],

// Architecture : vérifié le 26 décembre 2026 avec Digital Camera World, iPhone Photography School, le bilan « Patrimoine du XXe siècle » de la DAC Martinique, zananas-martinique.com, service-public.fr (A13842) et cms.law (exception de panorama).
['archi-1','archi','Des murs bien droits',`Un immeuble qui penche en arrière vient presque toujours d’un iPhone incliné vers le haut.
Tiens-le bien vertical. Active la grille et le niveau dans Réglages, Appareil photo.
Recule plutôt que de lever l’iPhone, ou monte de quelques marches.
Trop de sol en bas ? Mets-y un banc, une flaque ou un passant, ou recadre après.`],
['archi-2','archi','Redresser une photo après coup',`Dans Photos : Modifier, Recadrer, puis règle la perspective verticale et horizontale.
Laisse de la place autour du bâtiment à la prise de vue, car le redressement coupe les bords.
Corrige peu : un haut trop élargi se remarque et perd en netteté.
Ou fais l’inverse : bascule franchement l’iPhone pour un effet voulu.`],
['archi-3','archi','Quel objectif choisir',`1x pour une façade entière quand tu as du recul.
3x de loin : les lignes restent droites, et tu isoles un balcon, un toit ou un motif.
0,5x dans une rue étroite ou en intérieur : garde l’iPhone parfaitement droit, car il étire les bords.
Fais la même façade avec les trois et compare.`],
['archi-4','archi','Symétrie et reflets',`Place-toi exactement au milieu : aligne la porte avec le centre de la grille.
Vérifie que les deux bords montrent la même chose.
Après la pluie, pose l’iPhone au ras d’une flaque.
Une petite chose qui casse la symétrie, comme un vélo ou une personne, rend l’image plus vivante.`],
['archi-5','archi','Lignes, motifs et détails',`Cherche ce qui se répète : persiennes, balcons, fenêtres, carreaux.
Remplis tout le cadre avec le motif, sans ciel ni trottoir.
Fais partir un escalier ou une rampe d’un coin de l’image.
Raconte un lieu en trois photos : l’ensemble, une partie, un détail.`],
['archi-6','archi','La bonne lumière sur une façade',`Le matin ou en fin d’après-midi, le soleil de côté dessine les reliefs.
Regarde vers où la façade est tournée pour choisir ton heure. PhotoPills te donne la direction du soleil.
Le soleil dur de midi va bien au béton et aux ombres graphiques : assombris un peu.
Un ciel couvert convient aux couleurs et aux détails.`],
['archi-7','archi','Bâtiment éclairé à l’heure bleue',`Viens avant le coucher du soleil et choisis ton cadre.
Le meilleur moment dure peu : les lampes sont allumées et le ciel est encore bleu.
Trépied, 1x, retardateur de 3 s.
Baisse l’exposition pour garder du détail dans les fenêtres éclairées.`],
['archi-8','archi','Intérieurs et escaliers',`Demande si la photo est permise, et si le trépied l’est aussi.
Place-toi dans un angle ou bien au centre, iPhone à hauteur de poitrine.
Fenêtres trop blanches : reviens quand il fait moins clair dehors, ou garde-les hors du cadre.
Dans une cage d’escalier, vise tout droit vers le haut ou vers le bas.`],
['archi-9','archi','Montrer la taille',`Attends que quelqu’un passe : une silhouette donne tout de suite l’échelle.
Place la personne petite, dans une zone claire et simple.
Prends plusieurs photos pendant qu’elle traverse.
De dos ou de loin, elle reste anonyme.`],
['archi-10','archi','Filtres et pose longue',`CPL : tourne-le pour enlever les reflets d’une vitre, ou garde-les s’ils sont beaux.
ND et trépied : avec une pose de plusieurs secondes, les passants s’effacent et les nuages filent.
Les voitures la nuit deviennent des traînées de lumière devant la façade.
Vois aussi Filtres dans les guides.`],
['archi-11','archi','Cases et maisons créoles',`Persiennes, frises de bois, toits de tôle, galeries : photographie-les de face, bien droit, puis de près.
La lumière de côté fait ressortir les lames et les ombres.
Cherche les couleurs opposées : volet vert et mur rouge, mur orange et ciel bleu.
Reste dans la rue et demande avant de photographier une maison habitée de près.`],
['archi-12','archi','Où aller en Martinique',`Fort-de-France, architecture de métal : bibliothèque Schoelcher et cathédrale Saint-Louis, d’Henri Picq, fin du XIXe siècle.
Fort-de-France, années 1930 à 1960 : La Nationale (1938), la Maison des syndicats (1948), l’immeuble Antilles (1955-1958), le lycée de Bellevue (1958-1970).
Ducos : château Aubéry (vers 1928). Saint-Pierre : hôtel de ville (1934). Fonds-Saint-Denis : observatoire du Morne des Cadets (1935).
Le François : maison principale de l’habitation Clément. Case-Pilote et Le Carbet : églises du XVIIIe siècle.
Certains lieux sont privés, fermés ou en travaux : photographie depuis la rue et vérifie avant de te déplacer.`],
['archi-13','archi','Ai-je le droit de publier ?',`Photographier un bâtiment depuis la rue pour toi ne pose en général pas de problème.
Un bâtiment récent peut être protégé par le droit de son architecte. Un particulier peut publier la photo d’une œuvre placée en permanence sur la voie publique, sans usage commercial.
Attention aux réseaux sociaux : service-public.fr les cite parmi les sites avec publicité, où cette exception ne suffit pas.
Pour vendre une photo, demande l’accord de l’architecte. C’est un repère, pas un avis juridique.`],

// Couleurs : vérifié le 26 décembre 2026 avec PetaPixel et PHLEARN.
['couleur-1','couleurs','Les couleurs complémentaires',`Ce sont deux couleurs face à face sur la roue. Côte à côte, chacune paraît plus vive.
Les trois paires à retenir : bleu et orange, rouge et vert, jaune et violet.
Sers-t’en pour détacher ton sujet du fond.
Déplace le point sur la roue pour trouver la couleur opposée, puis essaie les autres accords.`,''],
['couleur-2','couleurs','Bien les doser',`Évite moitié-moitié : les deux couleurs se battent et on ne sait plus quoi regarder.
Laisse une couleur prendre environ 70 à 90 % de l’image, et l’autre faire une petite touche.
Trouve d’abord le grand fond, puis attends ou ajoute la petite tache opposée.
Si tout est très vif, adoucis une des deux.`,''],
['couleur-3','couleurs','Les trouver dans la lumière',`Au lever et au coucher du soleil : lumière dorée d’un côté, ombres bleues de l’autre.
À l’heure bleue : lampes orangées sur ciel bleu.
Verrouille la balance des blancs, sinon l’iPhone peut effacer ce contraste. Dans Blackmagic Camera, règle-la à la main.
Avec une lampe LED de couleur : visage orangé, fond bleu.`,''],
['couleur-4','couleurs','Habiller un portrait',`Choisis un vêtement opposé au fond : robe jaune devant un mur violet, foulard orange devant la mer.
Un seul accessoire suffit souvent.
Le rouge et le vert très vifs font vite penser à Noël : prends un rouge brique ou un vert sombre.
Un mur très coloré peut teinter la peau : éloigne un peu la personne.`,''],
['couleur-5','couleurs','En retouche, les paires changent',`La roue Peinture sert pour choisir un décor ou un vêtement.
La roue Écran sert pour la retouche, car un écran mélange de la lumière : les opposés sont rouge et cyan, vert et magenta, bleu et jaune.
Pour une ambiance de cinéma : ombres un peu bleu-vert, lumières un peu orangées.
Regarde la peau en premier : si elle devient orange, reviens en arrière.`,''],
['couleur-6','couleurs','D’autres accords',`Couleurs voisines, comme bleu, bleu-vert et vert : ambiance calme.
Trois couleurs à égale distance, comme rouge, jaune et bleu : image joyeuse, à garder simple.
Une couleur et les deux voisines de son opposée : contraste plus doux.
Une seule couleur du clair au foncé : très graphique, parfait pour une façade.`,'']
].map(a => ({ id: a[0], g: a[1], s: a[2], r: a[3], i: a[4] ?? 'iPhone 13 Pro', k: a[5], t: 0 }));
