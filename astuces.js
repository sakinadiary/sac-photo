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
Coupe le flash et baisse la luminosité de l’écran.`,'iPhone 13 Pro','Voie lactée'],
['voielactee-2','voielactee','Choisir la bonne nuit',`Vise la semaine autour de la nouvelle lune, loin des lampadaires.
Le centre de la Voie lactée se voit surtout de mars à septembre, vers le sud.
Prépare l’heure et la direction dans PhotoPills.
Laisse tes yeux s’habituer au noir une vingtaine de minutes.`,'iPhone 13 Pro','Voie lactée'],
['voielactee-3','voielactee','Les 30 secondes ne s’affichent pas',`L’iPhone doit être parfaitement immobile : vérifie le trépied et le vent.
La scène doit être vraiment sombre.
Touche le bouton du mode Nuit, puis pousse le curseur vers Max.
Sinon, une appli à réglages manuels permet de choisir la durée et la sensibilité.`,'iPhone 13 Pro','Voie lactée'],
['voielactee-4','voielactee','Garder du détail pour la retouche',`Active ProRAW : il fonctionne aussi en mode Nuit.
Prends une dizaine de photos du même cadre pour choisir, ou les assembler plus tard.
Ajoute une silhouette au premier plan : palmier, rocher, personne immobile.
Évite le 0,5x et le 3x, moins lumineux.`,'iPhone 13 Pro','Voie lactée'],

// Astrophoto : vérifié le 26 décembre 2026 avec Apple (102519), IMO (calendrier 2027 des météores), National Geographic, BBC Sky at Night, absoluteeclipse.eu, l'App Store et la Deal Martinique (pollution lumineuse des plages de ponte). Heures du ciel calculées pour la Martinique (14,6° N, UTC-4).
['astro-1','voielactee','Trouver un ciel bien noir',`Éloigne-toi des villes et regarde vers le large : la lumière de l’île reste dans ton dos.
Dans un relevé des plages, les Salines, l’anse Meunier et le Grand Macabou font partie des moins éclairées. Va voir sur place : la situation a pu changer.
La Voie lactée passe au sud : une côte tournée vers le sud est idéale.
Repère le lieu en plein jour, vérifie l’accès la nuit et n’y va pas sans prévenir quelqu’un.`,'','Préparer la sortie'],
['astro-2','voielactee','Quoi emporter',`Le trépied, une batterie externe, et une petite lampe rouge : elle garde tes yeux habitués au noir.
Un chiffon sec : l’air marin et l’humidité voilent vite l’objectif.
Télécharge la carte et prépare PhotoPills avant de partir, au cas où il n’y a pas de réseau.
Coupe les notifications et baisse l’écran au minimum.`,'','Préparer la sortie'],
['astro-3','voielactee','Protéger les tortues',`De mars à octobre, des tortues pondent la nuit sur les plages.
Garde ta lampe éteinte, même rouge, si tu vois une tortue ou des traces fraîches. Jamais de flash.
Reste loin et ne bloque pas son passage vers la mer.
Pour les étoiles, préfère alors une pointe ou un parking dégagé, hors de la plage.`,'','Préparer la sortie'],
['astro-4','voielactee','Des étoiles nettes',`Trépied, objectif 1x, mode Nuit sur Max, retardateur de 3 ou 10 s.
La mise au point se perd dans le noir : maintiens le doigt sur une étoile brillante ou une lumière très lointaine, jusqu’à voir AE/AF.
Étoiles en petits traits : la pose est trop longue. Descends vers 10 à 15 s.
Fais 5 à 10 photos pareilles : une appli peut les assembler pour enlever le grain.`,'iPhone 13 Pro','Étoiles'],
['astro-5','voielactee','Le ciel qui tourne',`Pour des cercles d’étoiles, il faut une longue série de photos : compte 30 minutes à une heure, sans toucher l’iPhone.
L’appli Appareil photo ne sait pas les assembler. NightCap a un mode « Star Trails » qui le fait.
Vise le nord : les étoiles y tournent autour de l’étoile polaire. En Martinique, elle est basse, à environ 15° au-dessus de l’horizon.
Mets un arbre ou un rocher devant, et branche une batterie externe.`,'iPhone 13 Pro','Étoiles'],
['astro-6','voielactee','La nuit en accéléré',`Pose l’iPhone sur trépied et choisis Accéléré : dans le noir, il passe tout seul en mode Nuit.
Laisse tourner au moins 30 minutes. Une heure de ciel ne donne que quelques secondes de film.
Des nuages qui passent devant les étoiles sont très beaux.
Branche une batterie externe et vérifie la place libre avant.`,'iPhone 13 Pro','Étoiles'],
['astro-7','voielactee','Des applis pour aller plus loin',`NightCap : modes automatiques pour les étoiles, les cercles d’étoiles, les étoiles filantes et la Station spatiale.
AstroShader : aligne et assemble les photos pendant la prise de vue, pour un ciel plus propre.
Les deux sont payantes en une fois, quelques euros, et demandent iOS 18. Vérifie le prix avant d’acheter.
Une seule suffit pour commencer.`,'iPhone 13 Pro','Étoiles'],
['astro-8','voielactee','Une Lune avec des détails',`La Lune est très lumineuse : coupe le mode Nuit et passe en 3x.
Touche la Lune, maintiens pour verrouiller, puis baisse l’exposition jusqu’à voir les taches grises.
N’utilise pas le zoom numérique : recadre après, c’est pareil.
Autour du premier quartier, les ombres font ressortir les cratères. À la pleine lune, tout paraît plat.`,'iPhone 13 Pro','Lune'],
['astro-9','voielactee','La Lune dans une longue-vue',`Fais d’abord la mise au point de la longue-vue à l’œil.
Fixe l’iPhone sur l’oculaire en 1x, puis zoome jusqu’à faire disparaître le bord noir.
Baisse l’exposition et déclenche avec le retardateur, sans toucher l’iPhone.
La Lune sort vite du champ : place-la au bord et laisse-la traverser. Une vidéo marche bien aussi.`,'iPhone 13 Pro','Lune'],
['astro-10','voielactee','La Lune dans un paysage',`Le jour de la pleine lune, elle se lève à l’est quand le soleil se couche : il reste assez de lumière pour le décor.
Éloigne-toi d’un rocher, d’un phare ou d’une église et passe en 3x : la Lune paraît plus grande à côté.
PhotoPills donne l’endroit exact où elle se lève.
Lune trop blanche : fais deux photos, une pour elle et une pour le paysage.`,'iPhone 13 Pro','Lune'],
['astro-11','voielactee','Étoiles filantes en 2027',`Êta aquarides : nuit du 5 au 6 mai, de 3 h à l’aube, sans lune. C’est le plus beau rendez-vous de 2027.
Delta aquarides : autour du 31 juillet, en deuxième partie de nuit, presque sans lune.
Perséides : nuit du 12 au 13 août, après le coucher de la Lune vers 2 h 40, jusqu’à l’aube.
Géminides : autour du 14 décembre, mais la pleine lune gêne beaucoup.
Objectif large, trépied, photos à la suite : il faut de la patience et un peu de chance.`,'','Rendez-vous du ciel'],
['astro-12','voielactee','Prochaines éclipses en Martinique',`26 janvier 2028, au matin : le Soleil est caché à moitié environ, de 9 h 07 à 12 h 55, avec le maximum vers 11 h.
25 juin 2029, en soirée : éclipse totale de Lune, bien haute dans le ciel, au plus fort vers 23 h 20.
Pour le Soleil : lunettes ISO 12312-2 pour tes yeux et vrai filtre solaire devant l’iPhone. Un filtre ND ne suffit pas.
Pour la Lune, aucun danger et aucun filtre : trépied et mode Nuit quand elle devient rouge.`,'','Rendez-vous du ciel'],
['astro-13','voielactee','Retoucher un ciel étoilé',`Commence par baisser les tons foncés et le point noir : le ciel redevient noir.
Monte un peu les hautes lumières et la clarté, sans exagérer : le grain ressort vite.
Ciel orange : refroidis un peu la chaleur.
Compare avec l’original avant d’enregistrer.`,'','Après'],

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
Coupe le mode Nuit, qui rendrait l’animal flou.`,'iPhone 13 Pro','Les bases'],
['animaux-2','animaux','Animal craintif, à distance',`Objectif 3x. Au-delà, le zoom numérique perd du détail.
Approche lentement, en biais, et arrête-toi s’il te regarde.
Coupe le son et le flash.
Pour aller plus loin, passe à la digiscopie.`,'iPhone 13 Pro','Les bases'],
['animaux-3','animaux','Portrait de ton animal',`Mets l’iPhone à la hauteur de ses yeux.
Touche l’œil le plus proche pour la mise au point.
Mode Portrait s’il reste calme, mode Photo s’il bouge.
Demande à quelqu’un de tenir une friandise près de l’objectif.`,'iPhone 13 Pro','Les bases'],
['animaux-4','animaux','Lézard ou colibri',`Lézard : passe en 3x pour garder tes distances.
Colibri : choisis une fleur qu’il visite, cadre-la et attends.
Filme en ralenti, 1080p à 240 images par seconde, en plein soleil.
Verrouille la mise au point sur la fleur.`,'iPhone 13 Pro','Les bases'],

// Style « petit sujet, grande lumière » : pas à pas écrit d'après des images d'exemple, avec le guide de l'adaptateur DOF d'Ulanzi et publicism.info (papillons et libellules). Les valeurs de Lightroom sont des points de départ.
['animaux-5','animaux','1. À quoi on reconnaît ce style',`Un tout petit sujet : papillon, libellule, oiseau, herbe. Beaucoup de vide autour.
Une seule couleur dans toute l’image.
Un fond entièrement flou, sans détail qui attire l’œil.
Trois ambiances : contre-jour doré, fond pastel très clair, ou silhouette sur bleu nuit. Choisis-en une avant de commencer.`,'','Style : petit sujet, grande lumière'],
['animaux-6','animaux','2. Un vrai fond flou avec l’iPhone',`Le plus important est la distance : le sujet tout près de toi, le fond à plusieurs mètres derrière.
Insecte ou fleur : une lentille macro clipsée floute déjà beaucoup le fond.
Pour de grands ronds de lumière : un adaptateur DOF avec un objectif de 50 mm ouvert au maximum. Verrouille la netteté de l’iPhone sur l’écran de l’adaptateur, puis fais le point avec la bague de l’objectif. L’image apparaît à l’envers : retourne-la après.
L’adaptateur est lourd et assombrit l’image : garde-le pour un sujet qui ne bouge pas, sur trépied.
Oiseau : reste à distance, en 3x ou avec une longue-vue.`,'iPhone 13 Pro','Style : petit sujet, grande lumière'],
['animaux-7','animaux','3. Contre-jour doré',`Dans l’heure qui suit le lever du soleil ou qui précède son coucher.
Mets le sujet entre toi et la lumière, avec un feuillage loin derrière. Le soleil qui passe entre les feuilles fait les ronds lumineux.
Cache le soleil lui-même derrière une branche ou hors du cadre. Ne le regarde pas directement.
Verrouille la netteté sur le sujet, puis glisse vers le bas jusqu’à ce qu’il devienne presque noir.
Décale-toi de quelques centimètres pour qu’un rond clair tombe juste derrière lui : sa forme se détache.`,'','Style : petit sujet, grande lumière'],
['animaux-8','animaux','4. Fond pastel très clair',`À l’ombre ou par ciel voilé : une lumière douce, sans ombre dure.
Cherche un fond clair et lointain : le ciel, la mer, un mur pâle ou des fleurs d’une seule couleur.
Verrouille la netteté, puis glisse vers le haut pour éclaircir, jusqu’à ce que le fond soit presque blanc. Le sujet doit garder ses détails.
Mets-toi à sa hauteur, bien en face de ses ailes : elles seront nettes en entier.`,'','Style : petit sujet, grande lumière'],
['animaux-9','animaux','5. Silhouette sur bleu nuit',`Dans les vingt minutes après le coucher du soleil, avec un reste de ciel clair derrière le sujet.
Mets-toi plus bas que lui pour le découper sur le ciel ou sur un reflet d’eau.
Verrouille, puis glisse vers le bas : le sujet doit être tout noir.
Choisis un profil facile à reconnaître : ailes ouvertes, bec, antennes, pattes écartées.
Coupe le mode Nuit s’il éclaircit trop la scène.`,'iPhone 13 Pro','Style : petit sujet, grande lumière'],
['animaux-10','animaux','6. Cadrer avec du vide',`Le sujet occupe environ un dixième de l’image, sur un tiers, jamais collé au bord.
Laisse le vide du côté où il regarde ou vers lequel il va.
Une seule tige ou une seule branche, qui entre par un bord.
Prends en vertical, plus large que nécessaire : tu recadreras après.`,'','Style : petit sujet, grande lumière'],
['animaux-11','animaux','7. Retoucher dans Lightroom',`Doré : Température vers le jaune (+15 à +25), Hautes lumières -20, Noirs -20.
Pastel : Exposition +0,50, Contraste -20, Noirs +20, Clarté -15 sur le masque Arrière-plan.
Bleu nuit : Température vers le bleu (-20 à -30), Exposition -0,50, Noirs -30.
Une seule couleur : dans le mélange des couleurs, baisse la saturation de toutes celles qui dérangent.
Fond trop détaillé : essaie le flou d’objectif (Lens Blur), en restant léger. Vérifie les antennes et les pattes.
Texture +15 sur le masque Sujet, sauf pour une silhouette.
Ce sont des points de départ : ajuste à l’œil.`,'Lightroom sur iPhone','Style : petit sujet, grande lumière'],
['animaux-12','animaux','Approcher sans faire fuir',`Viens tôt : au lever du jour, papillons et libellules sont encore engourdis et restent posés.
Avance très lentement, accroupi, sans faire passer ton ombre sur eux.
Repère où ils se posent, installe-toi et attends : ils reviennent souvent au même endroit.
Ne les touche pas, ne les refroidis pas et ne mouille pas leurs ailes pour une photo.
Pour t’entraîner : une herbe sèche ou une graminée à contre-jour. Le résultat est déjà très beau.`,'','Style : petit sujet, grande lumière'],

['macro-1','macro','Fleur ou insecte de tout près',`L’iPhone passe en macro tout seul, jusqu’à environ 2 cm du sujet.
Avance et recule doucement jusqu’à la netteté, puis déclenche.
Prends plusieurs photos : à cette distance, le moindre mouvement compte.
Attention à l’ombre de l’iPhone.`,'iPhone 13 Pro','Les bases'],
['macro-2','macro','Garder la main sur la macro',`Active le contrôle de la macro dans Réglages, Appareil photo.
Touche la fleur à l’écran pour l’activer ou la couper.
Pour garder ton choix, active-le aussi dans Conserver les réglages.
Coupe-la si le 1x suffit : il est plus lumineux.`,'iPhone 13 Pro','Les bases'],
['macro-3','macro','Vent ou insecte qui bouge',`Sors tôt : l’air est calme et les insectes bougent moins.
Tiens la tige entre deux doigts, hors du cadre.
Prends une rafale et garde l’image la plus nette.
Ajoute une petite lumière de côté pour figer le mouvement.`,'iPhone 13 Pro','Les bases'],
['macro-4','macro','Gouttes et textures',`Éclaire de côté ou par-derrière pour faire briller les gouttes.
Place l’iPhone parallèle au sujet pour garder toute la surface nette.
Baisse un peu l’exposition si les reflets sont blancs.
Un brumisateur imite très bien la rosée.`,'iPhone 13 Pro','Les bases'],

// Style « macro sur fond sombre » : pas à pas écrit d'après des images d'exemple. Les valeurs de Lightroom sont des points de départ.
['macro-13','macro','À la maison, sujet immobile',`Pour une fleur, une graine, un coquillage ou un petit objet posé sur une table.
Place une lampe continue sur un pied, de côté et un peu au-dessus du sujet, à 20 ou 30 cm.
Mets un diffuseur entre la lampe et le sujet, par exemple la partie translucide d’un réflecteur pliable. Une pince sur un deuxième pied peut le tenir. Plus il est près du sujet, plus la lumière est douce.
De l’autre côté, pose une feuille blanche pour éclaircir les ombres. Pour un fond sombre, enlève-la.
Mets l’iPhone sur trépied et déclenche avec le retardateur.
Avec une lentille macro clipsée : pose-la sur le 1x et coupe le contrôle de la macro.
Si des bandes apparaissent à l’écran, monte la puissance de la lampe ou ralentis la vitesse.`,'','Éclairer une macro'],
['macro-14','macro','En balade, avec peu de matériel',`Le plus simple : l’anneau lumineux d’une lentille macro. Sa lumière de face est plate et fait des reflets ronds sur les yeux et les carapaces. Baisse-le au minimum utile.
Pour plus de relief : une mini-lampe tenue à la main, de côté et un peu au-dessus.
Avec une lentille clipsée, tu es à quelques centimètres du sujet et le téléphone fait de l’ombre. La lumière doit donc venir du côté, pas de derrière toi.
En plein soleil : tiens un diffuseur translucide au-dessus du sujet. Les ombres dures disparaissent.
Appuie tes coudes ou l’iPhone sur quelque chose de stable, puis prends une rafale.
Avec un animal, garde une lumière faible et peu de temps.`,'','Éclairer une macro'],
['macro-5','macro','1. À quoi on reconnaît ce style',`Un seul animal, éclairé, devant un fond presque noir ou vert olive très sombre.
Des couleurs chaudes et vives sur lui, des verts éteints, des ombres un peu bleutées.
L’œil parfaitement net. Le reste peut être flou.
Un cadrage serré, à sa hauteur, de profil ou bien en face.`,'','Style : macro sur fond sombre'],
['macro-6','macro','2. Trouver un fond qui devient noir',`Le fond noir se fait à la prise de vue, plus que dans la retouche.
Cherche un sujet au bord d’une feuille ou d’une branche, avec le vide derrière lui : au moins 50 cm, plus si possible.
Place-toi pour voir derrière lui un sous-bois ou un coin d’ombre, jamais le ciel.
Pour un fond vert olive, garde la même distance, mais devant des feuilles un peu éclairées.
Meilleurs moments : à l’ombre, tôt le matin ou en fin de journée.`,'','Style : macro sur fond sombre'],
['macro-7','macro','3. Éclairer seulement le sujet',`Mets une petite lumière continue de côté, un peu au-dessus, à 20 ou 30 cm du sujet. Elle ne doit pas toucher le fond.
Adoucis-la avec un diffuseur, un mouchoir en papier ou une feuille blanche, sans rien coller sur une lampe qui chauffe.
De l’autre côté, un réflecteur ou un carton blanc éclaircit les ombres.
Rapproche la lumière et baisse sa puissance : le sujet reste clair et le fond s’assombrit.
Sans lampe : un sujet dans un rayon de soleil doux, devant une zone à l’ombre.`,'','Style : macro sur fond sombre'],
['macro-8','macro','4. Régler l’iPhone',`Avec une lentille macro clipsée : pose-la sur le 1x et coupe le contrôle de la macro, sinon l’iPhone change d’objectif.
Sans lentille : le mode macro suffit pour une grenouille ou un lézard, moins pour une fourmi.
Maintiens le doigt sur l’œil pour verrouiller, puis glisse vers le bas jusqu’à ce que le fond soit sombre. Le sujet doit garder ses détails.
Prends en ProRAW si tu peux : les ombres se retouchent mieux.
Si l’iPhone éclaircit toujours le fond, passe dans Reeflex : ISO bas, vitesse de 1/125 s ou plus, réglés à la main.
Avance et recule de quelques millimètres en rafale, puis garde l’image où l’œil est net.`,'iPhone 13 Pro','Style : macro sur fond sombre'],
['macro-9','macro','5. Retoucher dans Lightroom',`Lumière : Exposition vers -0,30, Hautes lumières -30, Ombres -20, Noirs -25.
Masque Arrière-plan : Exposition de -1 à -2, Saturation -30, Clarté -20. Vérifie les pattes, les antennes et les poils : corrige le bord au pinceau.
Masque Sujet : Exposition +0,30, Texture +20, Clarté +10.
Mélange des couleurs : verts moins saturés (-40) et plus sombres (-20), oranges et jaunes un peu plus clairs (+10).
Étalonnage des couleurs (Color Grading) : un peu de bleu dans les ombres, un peu d’orange dans les hautes lumières. 10 suffit.
Un petit dégradé radial sur l’œil : Exposition +0,20 et Netteté +20. Termine par un léger vignetage, vers -15.
Ce sont des points de départ : ajuste à l’œil.`,'Lightroom sur iPhone','Style : macro sur fond sombre'],
['macro-10','macro','6. Garder le style pour les suivantes',`Quand une photo te plaît, enregistre ses réglages comme paramètre prédéfini, par exemple « Macro sombre ».
Applique-le aux autres, puis reprends l’exposition et les masques : ils changent d’une photo à l’autre.
Garde un peu de détail dans le noir autour du sujet. Un fond tout noir paraît vite découpé.`,'Lightroom sur iPhone','Style : macro sur fond sombre'],
['macro-11','macro','Des sujets pour t’entraîner',`Pour apprendre : une fleur, une graine ou une feuille sèche sur une branche. Rien ne bouge et tu peux tout régler.
Ensuite : un anolis au repos. Le mâle déploie un éventail coloré sous la gorge, idéal sur fond sombre.
Le soir : une petite grenouille ou un insecte sur une feuille.
Une sauterelle, un charançon ou une araignée sur sa toile donnent de beaux portraits de face.`,'','Style : macro sur fond sombre'],
['macro-12','macro','Sans déranger l’animal',`Ne le touche pas et ne le déplace pas pour la photo. Beaucoup d’espèces sont protégées, et la peau des grenouilles est très fragile.
La nuit, garde une lumière faible, quelques minutes au plus, puis éteins et laisse-le partir.
S’il se cache, se fige ou s’enfuit, arrête là.
N’arrache pas de feuilles pour dégager le fond : change plutôt d’angle.`,'','Style : macro sur fond sombre'],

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
Enregistre 20 secondes d’ambiance sans parler : ça aide beaucoup au montage.
Pour choisir ton micro selon la situation, ouvre le guide Son.`,BM],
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
Une seule couleur du clair au foncé : très graphique, parfait pour une façade.`,''],

// Cadrage : vérifié le 26 décembre 2026 avec Canon France et Format. Chaque astuce a son schéma dans SCHEMAS.
['cadre-1','cadrage','La règle des tiers',`Active la grille : Réglages, Appareil photo, Grille.
Pose ton sujet sur une ligne ou à un croisement, plutôt qu’au milieu.
Pour un visage, place les yeux près de la ligne du haut.`,'','Placer le sujet'],
['cadre-2','cadrage','En plein centre',`Le centre marche très bien pour une symétrie, un reflet ou un visage de face.
Dans ce cas, sois précis : même espace à gauche et à droite.
Entre centré et décalé, évite l’à-peu-près : ça ressemble à une erreur.`,'','Placer le sujet'],
['cadre-3','cadrage','Laisser de l’air devant',`Laisse plus de place du côté où le sujet regarde ou avance.
Oiseau, voiture, passant : l’espace devant montre où il va.
L’espace derrière raconte autre chose : un départ, une fuite.`,'','Placer le sujet'],
['cadre-4','cadrage','Où mettre l’horizon',`Beau ciel : horizon sur la ligne du bas. Beau sol ou belle mer : horizon sur la ligne du haut.
Garde-le bien droit : le niveau de l’appareil photo t’aide.
Au milieu, seulement pour un reflet.
Évite qu’il coupe la tête de quelqu’un : baisse-toi ou monte un peu.`,'','Placer le sujet'],
['cadre-5','cadrage','Des lignes qui guident',`Ponton, route, rambarde, bord de mer : fais partir la ligne d’un coin et mène-la vers ton sujet.
Une diagonale donne du mouvement, une horizontale du calme.
Vérifie où va la ligne : elle ne doit pas faire sortir le regard de la photo.`,'','Guider le regard'],
['cadre-6','cadrage','Un cadre dans le cadre',`Porte, fenêtre, branches, entrée de grotte : entoure ton sujet avec ce que tu trouves.
Touche le sujet pour qu’il soit bien exposé : le cadre peut rester sombre.
Avance ou recule pour que le cadre soit entier.`,'','Guider le regard'],
['cadre-7','cadrage','Trois plans pour la profondeur',`Un objet tout près, le sujet au milieu, un fond au loin.
Baisse-toi : une fleur, un rocher ou une barque devient ton premier plan.
Le 0,5x agrandit ce qui est proche et éloigne le fond.`,'iPhone 13 Pro','Guider le regard'],
['cadre-8','cadrage','Laisser du vide',`Un petit sujet dans un grand espace simple : ciel, mer, mur, sable.
Le vide attire l’œil sur le sujet et donne une impression de calme.
Retire tout ce qui n’aide pas : un sac, un poteau, un panneau.`,'','Simplifier'],
['cadre-9','cadrage','Remplir le cadre',`Approche-toi jusqu’à ce qu’il ne reste que le sujet.
Avance avec tes pieds ou passe en 3x, sans zoom numérique.
Coupe franchement : un petit bout qui manque ressemble à une erreur.`,'iPhone 13 Pro','Simplifier'],
['cadre-10','cadrage','Regarder les bords',`Avant de déclencher, fais le tour des quatre bords du regard.
Cherche ce qui dépasse : un doigt, une branche, un bras coupé.
Un poteau sort de la tête ? Fais un pas de côté.
Ne coupe pas une personne aux articulations : genoux, chevilles, poignets.`,'','Simplifier'],
['cadre-11','cadrage','Changer de hauteur',`Photographie un animal, un enfant ou une fleur à sa hauteur, pas du dessus.
Au ras du sol, retourne l’iPhone : les objectifs se retrouvent en bas.
D’en haut, les formes et les motifs ressortent.
Fais trois photos à trois hauteurs avant de partir.`,'','Changer de regard'],
['cadre-12','cadrage','Vertical ou horizontal ?',`Vertical pour ce qui est haut : personne debout, arbre, cascade.
Horizontal pour ce qui est large : plage, montagne, groupe.
Pense à la destination : vertical pour une story, 16:9 pour une vidéo classique.
Dans le doute, fais les deux.`,'','Changer de regard'],
['cadre-13','cadrage','Recadrer après',`Dans Photos : Modifier, Recadrer. Essaie un carré, un 4:5, un 16:9.
Redresse d’abord, recadre ensuite.
Garde un peu de marge à la prise de vue.
Un gros recadrage fait perdre du détail : mieux vaut s’approcher.`,'','Changer de regard'],

// Lumière : vérifié le 26 décembre 2026 avec apprendre-la-photo.fr et Pixpa.
['lum-1','lumiere','D’où vient la lumière ?',`Cherche les ombres : elles pointent à l’opposé de la source.
De face : tout est clair, mais plat. De côté : le relief apparaît. De derrière : silhouette ou contour lumineux.
Tourne autour de ton sujet avant de choisir. Trois pas changent tout.`,'','Avant de déclencher'],
['lum-2','lumiere','Dure ou douce ?',`Ombres nettes : lumière dure. Elle va bien aux formes, aux murs, aux graphismes.
Ombres floues : lumière douce. Elle va bien aux visages et aux fleurs.
Plus la source est grande ou proche, plus la lumière est douce : une fenêtre, un ciel voilé, un drap blanc.`,'','Avant de déclencher'],
['lum-3','lumiere','Choisir ce qui doit être bien éclairé',`Touche ce qui compte, puis glisse le doigt vers le bas pour assombrir ou vers le haut pour éclaircir.
Dans le doute, un peu trop sombre vaut mieux que trop clair : un ciel tout blanc ne se rattrape pas.
Maintiens le doigt pour verrouiller (AE/AF) et garder le même réglage.`,'iPhone 13 Pro','Avant de déclencher'],
['lum-4','lumiere','Heure dorée',`Dans l’heure après le lever du soleil ou avant son coucher, la lumière est basse, douce et chaude.
En Martinique, elle passe vite : arrive en avance et choisis ton cadre avant.
Soleil de côté pour le relief, derrière pour des cheveux ou des feuilles qui brillent.`,'','Au fil de la journée'],
['lum-5','lumiere','Plein midi',`Le soleil au-dessus creuse les yeux et marque le nez.
Mets la personne à l’ombre, près du bord : le sol clair renvoie de la lumière sur son visage.
Un réflecteur blanc ou un drap éclaircit les ombres.
C’est aussi la bonne heure pour l’architecture, les ombres graphiques, le noir et blanc et l’eau turquoise avec un filtre polarisant.`,'','Au fil de la journée'],
['lum-6','lumiere','Ciel couvert',`Les nuages font une grande lumière douce : parfait pour les portraits, les fleurs, la forêt et la macro.
Le ciel paraît vite blanc et vide : laisse-le hors du cadre.
Après la pluie, les couleurs sont plus denses. Cherche les reflets et les gouttes.`,'','Au fil de la journée'],
['lum-7','lumiere','Contre-jour',`Pour une silhouette : touche le ciel et assombris. Choisis une forme facile à reconnaître.
Pour voir le visage : touche-le et éclaircis, ou renvoie la lumière avec un réflecteur.
Cache le soleil derrière un tronc ou une tête pour éviter les reflets.
Essuie l’objectif : la moindre trace se voit. Ne regarde jamais le soleil en face.`,'iPhone 13 Pro','Au fil de la journée'],
['lum-8','lumiere','À l’intérieur',`Rapproche ton sujet de la fenêtre et éteins les lampes : les couleurs seront plus justes.
Place-le de côté par rapport à la fenêtre.
Un carton blanc en face adoucit le côté sombre.`,'','Au fil de la journée'],

// Raconter une histoire : MasterClass, et pratique courante du reportage.
['hist-1','histoire','Choisir une histoire simple',`Une phrase suffit : « une matinée au marché », « ma tante cuisine », « la pluie sur le bourg ».
Si tu ne peux pas la dire en une phrase, réduis le sujet.
Reviens au même endroit plusieurs fois : les meilleures images arrivent souvent après.`,'','Avant'],
['hist-2','histoire','La liste des photos à faire',`Le lieu, en grand.
La personne ou le sujet principal.
Un geste, une action.
Un détail : des mains, un objet, une matière.
Une fin : quelqu’un qui part, une table vide, la lumière qui baisse.`,'','Pendant'],
['hist-3','histoire','Varier les distances',`Pour chaque scène : une photo de loin, une de près, une de très près.
Passe du 0,5x au 1x puis au 3x, et déplace-toi.
Dix photos à la même distance fatiguent, même si chacune est belle.`,'iPhone 13 Pro','Pendant'],
['hist-4','histoire','Garder un air de famille',`Choisis un ou deux points communs : une couleur, une lumière, un format, le noir et blanc.
Garde surtout le même sens : toutes verticales ou toutes horizontales.
Retouche toute la série de la même façon.`,'','Pendant'],
['hist-5','histoire','Choisir 5 à 10 photos',`Attends un jour ou deux avant de trier : tu seras plus juste.
Trie en plusieurs fois : d’abord les bonnes, puis les indispensables.
Deux photos disent la même chose ? Garde la plus forte.
Une très belle photo qui ne raconte pas l’histoire sort de la série.`,'','Après'],
['hist-6','histoire','Trouver l’ordre',`Commence par une image qui donne envie d’entrer.
Alterne plans larges et détails.
Finis sur une image calme ou une surprise.
Fais défiler la série à quelqu’un sans rien dire : s’il comprend, c’est gagné.`,'','Après'],
['hist-7','histoire','Idées en Martinique',`Le retour des pêcheurs, du bateau à l’étal.
Un artisan ou une cuisinière, du début à la fin d’un geste.
Une rivière, de la forêt à la mer.
Une fresque de street art et la vie devant elle.`,'','Pour commencer'],

// Les gens : service-public.gouv.fr (F32103) et Digitec.
['gens-1','gens','Demander l’accord',`Un sourire, bonjour, et une phrase simple : « J’aime beaucoup votre étal, je peux vous prendre en photo ? »
Dis à quoi servira la photo. Un non est un non, sans insister.
Propose d’envoyer la photo, et fais-le vraiment.`,'','Le contact'],
['gens-2','gens','Publier une photo de quelqu’un',`Accepter d’être pris en photo ne veut pas dire accepter la publication : demande les deux.
Si la personne est isolée et reconnaissable, il faut son accord écrit, même dans la rue.
Pour un enfant, il faut l’accord écrit des parents.
Une foule où personne ne ressort ne demande pas d’accord. Si quelqu’un te demande de retirer sa photo, retire-la.`,'','Le contact'],
['gens-3','gens','Mettre à l’aise',`Parle d’autre chose que de la photo, et commence sans te presser.
Donne quelque chose à faire : marcher, tenir une tasse, s’appuyer à un mur.
Montre une image réussie au bout de quelques minutes : ça détend tout de suite.
Dis ce qui va bien, jamais ce qui ne va pas.`,'','Le contact'],
['gens-4','gens','Des poses simples',`Tourner le corps un peu de côté, le visage vers toi.
Mettre le poids sur une jambe.
Avancer un peu le menton, puis le baisser légèrement.
Demander de regarder ailleurs, puis de revenir vers toi : le regard est plus vivant.`,'','Les poses'],
['gens-5','gens','Que faire des mains ?',`Une main dans la poche, le pouce dehors.
Tenir un objet qui lui ressemble : chapeau, outil, livre, fruit.
Toucher une manche, un collier, ses cheveux, sans serrer.
Des mains au travail font aussi un très beau portrait.`,'','Les poses'],
['gens-6','gens','Photographier un groupe',`Mets les têtes à des hauteurs différentes : assis, debout, accoudé.
Rapproche tout le monde, plus que ce qui semble naturel.
Prends une rafale en glissant le déclencheur vers la gauche : quelqu’un cligne toujours des yeux.
Évite le 0,5x : il déforme les visages au bord.`,'iPhone 13 Pro','Les poses'],
['gens-7','gens','Un visage flatteur',`Passe en 3x avec du recul : de trop près, l’iPhone grossit le nez.
Touche l’œil le plus proche.
Place l’iPhone à la hauteur des yeux.
Regarde le fond : rien ne doit sortir de la tête.`,'iPhone 13 Pro','Les réglages'],
['gens-8','gens','Toutes les peaux, bien exposées',`Touche le visage, pas le fond, puis ajuste la luminosité.
Peau foncée : cherche une lumière douce de côté et un reflet sur la joue. Ne la surexpose pas pour l’éclaircir.
Peau claire : baisse un peu pour garder le détail.
À la retouche, compare avec la vraie couleur de la peau.`,'iPhone 13 Pro','Les réglages'],

// Protéger son matériel : Apple (108039 et 118431), Audubon et Photography Life.
['prot-1','proteger','Le sel',`Le sel attaque les métaux et laisse un voile sur les verres.
Après chaque sortie, passe un chiffon doux à peine humide d’eau douce, puis un chiffon sec.
Rince le caisson, la perche et le trépied à l’eau douce, puis fais-les sécher à l’ombre.
N’oublie pas les vis et les bagues magnétiques.`,'','À la mer'],
['prot-2','proteger','Le sable',`Ne pose jamais un objectif ou un filtre directement sur le sable.
Change de filtre ou d’objectif à l’abri du vent, dans la voiture si possible.
Du sable sur un verre ? Souffle d’abord, essuie ensuite : frotter raye.
Garde un sac fermé pour le propre et un autre pour le mouillé.`,'','À la mer'],
['prot-3','proteger','L’iPhone et l’eau',`Apple annonce 6 m pendant 30 minutes au plus, mais déconseille de nager avec. L’étanchéité baisse avec l’âge et les chocs.
Pour l’eau, utilise ton caisson. Teste-le d’abord sans l’iPhone, avec un mouchoir en papier dedans.
iPhone mouillé : attends au moins 5 heures avant de brancher un câble. Pas de sèche-cheveux.
Crème solaire dessus ? Nettoie tout de suite.`,'iPhone 13 Pro','À la mer'],
['prot-4','proteger','La chaleur',`L’iPhone est prévu pour fonctionner entre 0 et 35 °C.
Ne le laisse jamais dans une voiture garée, ni au soleil sur une serviette.
Trop chaud, il peut couper le flash, baisser l’écran ou arrêter la charge. Éteins-le et mets-le à l’ombre, jamais au frigo.
Pour un long tournage, fais des pauses et garde une ombre au-dessus.`,'iPhone 13 Pro','Chaleur et humidité'],
['prot-5','proteger','L’humidité et les champignons',`Sous nos climats, des champignons peuvent pousser dans les objectifs. Ils sont très difficiles à enlever.
Range tout bien sec, dans une boîte fermée avec des sachets de gel de silice.
Vise moins de 70 % d’humidité dans la boîte : un petit hygromètre suffit.
Sors et utilise tes objectifs régulièrement. Évite les étuis en cuir ou en tissu humides.`,'','Chaleur et humidité'],
['prot-6','proteger','La buée',`Elle arrive quand tu passes de la climatisation à l’air chaud.
Laisse le matériel dans son sac fermé une demi-heure, le temps qu’il se réchauffe.
N’essuie pas sans arrêt : attends qu’elle parte.`,'','Chaleur et humidité'],
['prot-7','proteger','Nettoyer un verre sans le rayer',`Dans l’ordre : poire soufflante, pinceau doux, puis chiffon microfibre propre.
Trace grasse : une goutte de produit pour objectif sur le chiffon, jamais sur le verre.
Évite le tee-shirt et le mouchoir en papier.
Lave la microfibre sans adoucissant.`,'','Au retour'],
['prot-8','proteger','Après chaque sortie',`Vide le sac et secoue-le.
Essuie, sèche, puis range.
Recharge les batteries. Pour les laisser longtemps, garde-les à moitié pleines et au frais.
Copie tes photos à deux endroits avant de libérer l’iPhone.`,'','Au retour'],

// Retouche : aides et tutoriels d’Adobe (Lightroom mobile 12.1), affinity.studio et DPReview.
['ret-1','retouche','Dans quel ordre retoucher',`1. Recadrer et redresser. 2. La lumière. 3. Les couleurs. 4. Une zone précise. 5. Les détails.
Fais des petits réglages, puis une pause : l’œil s’habitue vite.
Compare avec l’original. Si on voit la retouche avant la photo, baisse tout de moitié.`,'','Les bases'],
['ret-2','retouche','Quelle appli pour quoi ?',`Lightroom sur iPhone : la lumière, les couleurs, une série entière. C’est là que tu feras presque tout.
Lightroom sur Mac ou iPad : la même chose sur un grand écran, pratique pour trier et finir.
Affinity : enlever un gros élément, assembler plusieurs photos, ajouter du texte.
Photos, sur l’iPhone : une correction rapide.`,'','Les bases'],
['ret-3','retouche','La lumière dans Lightroom',`Ouvre le panneau Lumière et commence par Exposition.
Ciel trop clair : baisse Hautes lumières. Visage ou feuillage trop sombre : monte Ombres.
Blancs et Noirs donnent du relief : un peu de chaque côté.
Le bouton Auto donne un point de départ. Tu peux tout changer ensuite.`,'Lightroom sur iPhone','Lightroom sur iPhone'],
['ret-4','retouche','Les couleurs dans Lightroom',`Panneau Couleur. Température : vers le bleu ou vers le jaune. Teinte ou Nuance : vers le vert ou vers le rose.
Monte Vibrance plutôt que Saturation : les couleurs déjà vives et la peau restent plus naturelles.
Le mélange des couleurs change une seule couleur, par exemple le bleu de la mer.
Le vert des feuilles est souvent trop fluo : baisse un peu sa saturation.`,'Lightroom sur iPhone','Lightroom sur iPhone'],
['ret-5','retouche','Effets et détails',`Texture : la peau, l’écorce, les plumes. Clarté : le relief général. Correction du voile : la brume et les ciels pâles.
Reste léger : au-delà de 20 ou 30, l’effet se voit.
Netteté en dernier. Photo de nuit pleine de grain : essaie la réduction du bruit.`,'Lightroom sur iPhone','Lightroom sur iPhone'],
['ret-6','retouche','Retoucher une seule zone',`Ouvre Masques, puis choisis Sujet, Ciel ou Arrière-plan. Lightroom trouve la zone tout seul.
Pour le reste : pinceau, dégradé linéaire (un ciel) ou dégradé radial (un visage).
Exemple : Ciel, puis baisse un peu l’exposition. Sujet, puis monte un peu les ombres.
Les masques demandent un abonnement.`,'Lightroom sur iPhone','Lightroom sur iPhone'],
['ret-7','retouche','Aller plus vite',`Les actions rapides, sous la baguette magique, proposent des retouches toutes prêtes à doser.
Un paramètre prédéfini applique un style entier. Baisse ensuite ce qui est trop fort.
Pour une série : copie les réglages de la première photo et colle-les sur les autres, puis corrige chacune.
Touche l’horloge, puis Versions, pour garder plusieurs essais de la même photo.`,'Lightroom sur iPhone','Lightroom sur iPhone'],
['ret-8','retouche','Gratuit ou payant ?',`Sans abonnement : la lumière, les couleurs, les effets et presque tout le quotidien.
Avec abonnement : les masques, le correcteur, la géométrie, les fichiers RAW et la synchronisation entre tes appareils.
Adobe change parfois cette liste : l’appli te prévient quand un outil est payant.`,'Lightroom sur iPhone','Lightroom sur iPhone'],
['ret-9','retouche','Du téléphone au Mac',`Avec le même compte et un abonnement, tes photos et tes réglages suivent d’un appareil à l’autre.
Les noms sont presque les mêmes. Sur Mac, la touche E ouvre les réglages.
Vérifie ton écran : trop lumineux, il te fait faire des photos trop sombres.
Lightroom Classic est une autre application, et elle se range autrement.`,'Lightroom sur Mac et iPad','Lightroom sur Mac et iPad'],
['ret-10','retouche','Ouvrir un RAW dans Affinity',`Ouvre le fichier RAW : Affinity passe tout seul dans son espace de développement (Develop).
Commence par Basic pour l’exposition, la balance des blancs, la clarté et la vibrance. Puis Tones pour la courbe et Details pour le grain.
Choisis une sortie en calque RAW (RAW layer) : tu pourras revenir sur ces réglages plus tard.
Sur iPad, pour une photo déjà ouverte : menu Pixel, Filters, Develop. Les noms peuvent changer selon la langue de l’appli.`,'Affinity sur iPad et Mac','Affinity'],
['ret-11','retouche','Travailler sans abîmer la photo',`Utilise des calques de réglage : la photo d’origine reste intacte dessous, et tu peux tout modifier après.
Garde le calque de départ et travaille sur une copie.
Donne un nom à chaque calque : on s’y perd vite.
Enregistre le document Affinity, puis exporte une copie en JPEG pour partager.`,'Affinity sur iPad et Mac','Affinity'],
['ret-12','retouche','Ce qui est gratuit dans Affinity',`Les outils principaux sont gratuits avec un compte Canva, y compris sur iPad depuis novembre 2026.
Les outils d’intelligence artificielle, comme agrandir une image ou réduire le bruit, demandent un abonnement Canva.`,'Affinity sur iPad et Mac','Affinity'],

// Style « la lumière vient d'un coin » : cinq masques, d'après une vidéo d'exemple qui ne donne aucune valeur. Les valeurs sont des points de départ.
['ret-13','retouche','1. À quoi on reconnaît ce style',`Un oiseau clair devant un fond sombre et flou.
Une lumière douce qui semble venir d’un seul coin, en haut.
Le côté opposé et le bas restent presque noirs : rien n’y attire l’œil.
Presque tout se fait en retouche, avec cinq masques.`,'Lightroom sur iPhone','Style : la lumière vient d’un coin'],
['ret-14','retouche','2. La photo de départ',`Un oiseau posé, net, avec un fond lointain et sombre : un sous-bois ou un feuillage à l’ombre.
Pas de ciel ni de tache claire derrière lui : les masques ne les cacheront pas bien.
Prends la photo un peu sombre, pour garder les détails des plumes claires. En RAW si tu peux.
Laisse de la place du côté où la lumière viendra.`,'Lightroom sur iPhone','Style : la lumière vient d’un coin'],
['ret-15','retouche','3. Les cinq masques, dans l’ordre',`1. L’oiseau : masque Sujet. Exposition +0,70 à +1, Ombres +20.
2. Le côté opposé à la lumière : dégradé linéaire depuis le bord. Exposition -0,70.
3. Le bas : un autre dégradé linéaire depuis le bord du bas. Exposition -0,70.
4. Le coin de la lumière : un grand dégradé radial dont le centre est dans le coin, et qui arrive jusqu’à l’oiseau. Exposition +0,80, Noirs +15, Contour progressif au maximum.
5. Tout le reste : garde le doigt sur le masque 4 dans la liste, choisis Dupliquer et inverser (Duplicate & Invert), puis Exposition -0,30.
Ce sont des points de départ : ajuste à l’œil.`,'Lightroom sur iPhone','Style : la lumière vient d’un coin'],
['ret-16','retouche','4. Garder un effet naturel',`Choisis le coin d’où venait vraiment la lumière : regarde quel côté de l’oiseau est le plus clair.
Si on voit le bord d’un masque, agrandis-le ou adoucis son contour.
Le contour de l’oiseau brille ? Baisse l’exposition du masque Sujet, ou corrige le bord au pinceau.
Cache puis réaffiche chaque masque : s’il ne change rien d’utile, enlève-le.
Si tu n’arrives pas à choisir, commence par l’oiseau, puis par le coin de lumière. Ces deux-là font l’essentiel.`,'Lightroom sur iPhone','Style : la lumière vient d’un coin'],
// Variante « ciel uni », d'après une autre vidéo d'exemple sans valeurs. L'étape 6 est un ajout : la vidéo ne dit pas d'où vient le vert du fond.
['ret-17','retouche','5. Variante : oiseau sombre sur un ciel uni',`1. Efface ce qui dérange avec l’outil Supprimer : branches floues, câbles, taches près des bords.
2. Un grand dégradé radial depuis un coin du haut, jusqu’à l’oiseau. Exposition +1, Température +20, Correction du voile -20.
3. Un dégradé linéaire en diagonale, depuis le coin opposé en bas. Exposition -1, Ombres -30.
4. Masque Sujet, en ajoutant la branche au pinceau. Exposition +0,80, Saturation +15, Texture +25.
5. Un petit dégradé radial sur l’œil. Exposition +0,30, Texture +20.
6. Pour un fond plus vert : dans le mélange des couleurs, tire la teinte des bleus vers le turquoise.
Ce sont des points de départ : ajuste à l’œil.`,'Lightroom sur iPhone','Style : la lumière vient d’un coin'],
['ret-18','retouche','6. Réussir la variante sur ciel uni',`Elle sauve une photo terne : un oiseau presque noir sur un ciel bleu ou gris, sans détail derrière.
Prends la photo en RAW : on peut éclaircir davantage le plumage avant que le grain se voie.
Un liseré clair autour de l’oiseau ? Baisse l’exposition du masque Sujet, puis corrige le bord au pinceau.
Des bandes dans le ciel ? Tes réglages sont trop forts : baisse l’exposition des deux dégradés.
Choisis le coin où le ciel était déjà un peu plus clair : la lumière paraîtra plus vraie.`,'Lightroom sur iPhone','Style : la lumière vient d’un coin'],

// Orages : weather.gov/safety/lightning-indoors (à l'intérieur), selectra.info (éclairs au smartphone, d'après Météo-France pour la sécurité),
// xdcam-user.com (vidéo : obturateur le plus lent possible, éclairs coupés), gearspace.com/threads/thunder.1386987 (son : pluie vers -30 dB, micro au sec),
// Météo-France Martinique, éléments météo pour le Rectorat, 2016 (saison des pluies, lignes de grains). Valeurs de départ, à ajuster.
['orage-1','orage','Avant tout : à l’abri',`Un bâtiment en dur, ou une voiture fermée à toit métallique. Dès le premier coup de tonnerre, tu rentres.
Jamais depuis un balcon, une véranda, une plage, un morne ou sous un arbre.
Pose l’iPhone sur son trépied près d’une vitre fermée, lance l’appli, puis recule : ne reste pas contre la fenêtre.
Laisse l’iPhone sur sa batterie, sans câble de charge ni micro à fil dans la main. Évite aussi les robinets et la douche.
Attends 30 minutes après le dernier coup de tonnerre pour ressortir. Aucune image ne vaut ce risque.`,'','Sécurité'],
['orage-2','orage','La bonne saison',`La saison des pluies va de juin à novembre. Les lignes de grains, avec de fortes rafales, sont plus fréquentes en septembre et octobre.
Un orage isolé dure souvent de 1 à 3 heures.
Regarde la vigilance de Météo-France avant de t’installer. En orange ou en rouge, suis les consignes et laisse la photo de côté.
Prépare tout à l’avance : batterie pleine, place libre, vitre propre.`,'','Se préparer'],
['orage-3','orage','S’installer derrière la vitre',`Éteins les lampes de la pièce et nettoie la vitre.
Mets l’objectif tout près du verre, sans qu’il tremble avec lui : les reflets disparaissent.
Objectif 1x, sans zoom. Garde des toits ou une colline en bas de l’image pour donner l’échelle.
Vise la zone où les éclairs reviennent le plus souvent.`,'','Se préparer'],
['orage-4','orage','Laisser ThunderCatch déclencher',`C’est le plus simple : l’appli surveille l’image et prend la photo quand l’éclair apparaît.
Touche un point lointain pour la mise au point, démarre, puis recule.
Trop de photos vides, ou des éclairs manqués : change la sensibilité.
Tous ses réglages sont dans le guide Applis, partie ThunderCatch.`,'','En photo'],
['orage-5','orage','De nuit, la pose longue',`ReeXpose, mode Light Trails, iPhone sur trépied : 10 à 20 secondes, ISO bas, et tu recommences.
Tout éclair qui tombe pendant la pose s’inscrit sur l’image.
Mise au point à la main sur une lumière lointaine.
Image trop claire à cause de la ville : raccourcis la pose.`,'','En photo'],
['orage-6','orage','Avec l’appareil photo d’Apple',`Maintiens le doigt au loin jusqu’à voir AE/AF verrouillé, avant le premier éclair, et assombris un peu.
Active Live Photos : l’iPhone garde environ 1,5 seconde avant et après. Tu pourras choisir une autre image comme photo principale.
Ou fais une rafale en glissant le déclencheur vers la gauche.
Attends-toi à beaucoup d’images vides : c’est normal.`,'','En photo'],
['orage-7','orage','Filmer avec Blackmagic Camera',`Sur trépied : 4K, 25 images par seconde, et l’obturateur le plus lent, 1/25 s (360°). La règle des 180° ne sert pas ici.
Un obturateur rapide coupe les éclairs : ils n’apparaissent que sur une partie de l’image.
ISO pour commencer : 100 à 400 la nuit. Le ciel doit rester sombre entre deux éclairs.
Mise au point sur une lumière lointaine et balance des blancs vers 5000 K, puis verrouille tout.
Filme par séquences de 5 à 10 minutes : tu effaceras facilement celles où il ne se passe rien.`,BM,'En vidéo'],
['orage-8','orage','Sortir une photo de ta vidéo',`Avance image par image jusqu’au plus bel éclair. Un éclair s’étale souvent sur plusieurs images : compare-les.
Le plus rapide : mets en pause en plein écran et fais une capture d’écran.
Pour une meilleure qualité, exporte l’image depuis ton logiciel de montage sur le Mac ou l’iPad.
L’image aura la définition de la vidéo, moins qu’une vraie photo. Filme donc en 4K.`,'','En vidéo'],
['orage-9','orage','Ralenti ou accéléré ?',`Ralenti : 4K à 60 images par seconde, obturateur à 1/60 s, puis ralentis au montage. À 240 images par seconde, l’image devient sombre et les éclairs risquent d’être coupés.
Accéléré : filme normalement, puis accélère au montage. Les nuages défilent et tous les éclairs restent.
Un accéléré fait de photos espacées manque les éclairs qui tombent entre deux photos.`,BM,'En vidéo'],
['orage-10','orage','Enregistrer le tonnerre',`Reste à l’intérieur. Pose un micro sans fil ou l’iPhone au sec, près d’une ouverture abritée, et éloigne-toi. Pas de micro à fil qui part dehors.
Règle le niveau sur la pluie, assez bas, vers -30 dB : le tonnerre sera beaucoup plus fort.
Mets la bonnette contre le vent, et coupe ventilateur, climatisation et frigo voisins si tu peux.
Laisse tourner longtemps et tais-toi : les roulements lointains sont souvent les plus beaux.`,'','Le son'],
['orage-11','orage','À quelle distance est l’éclair ?',`Compte les secondes entre l’éclair et le tonnerre, puis divise par 3 : tu as les kilomètres.
Ce n’est pas une permission de sortir : si tu entends le tonnerre, l’orage est assez près pour toi.
Au montage, garde ce décalage. Il rend la scène plus vraie.`,'','Le son'],
// Feux d'artifice : nextpit.com/how-to-take-photos-fireworks-smartphone (1 à 8 s, ISO bas, infini, lumière du jour, premier plan),
// phonearena.com (ISO 100 à 200, déclencher juste avant l'éclatement), canon.co.uk (vent, repérage, 1 à 2 s sur trépied, exposition -1 ou -2),
// theshortcut.com (AE/AF, baisser le soleil, pas de zoom, 4K à 24 ou 30 i/s), cultofmac.com (Live Photos), support.apple.com/102519 (Live Photos coupe le mode Nuit),
// redsharknews.com (vidéo : mise au point manuelle, niveau du son plus bas). Les valeurs de départ sont à ajuster sur place.
['feux-1','feux','Avant de partir',`Batterie pleine, batterie externe et de la place libre : tu vas prendre beaucoup de photos.
Trépied, lingette pour l’objectif et petite lampe pour tes réglages.
Retire tous les filtres, ND compris.
Prépare l’appli que tu utiliseras et entraîne-toi la veille sur des phares ou des lampadaires.`,'','Se préparer'],
['feux-2','feux','Choisir sa place',`Arrive de jour. Repère d’où partent les fusées et ce qui pourrait gêner : lampadaire, arbre, mât.
Mets-toi avec le vent dans le dos si tu peux : la fumée s’éloigne de toi au lieu de cacher le ciel.
Un peu de recul vaut mieux que d’être tout près : tout le bouquet entre dans l’image.
Garde les pieds du trépied hors du passage, et respecte les barrières.`,'','Se préparer'],
['feux-3','feux','Cadrer avant la première fusée',`Objectif 1x, le plus lumineux. Le 0,5x sert si tu es vraiment tout près.
Garde un fort, des mâts, des gens de dos ou l’eau en bas : une gerbe seule dans le noir ne raconte pas où tu es.
Laisse beaucoup de ciel, puis ajuste après les premières fusées. Tu recadreras plus tard.
Ne zoome pas avec les doigts : l’image perd en netteté.`,'','Se préparer'],
['feux-4','feux','Le plus simple : l’appareil photo d’Apple',`Active Live Photos, les cercles en haut de l’écran : cela coupe le mode Nuit, qui rend souvent les gerbes trop claires.
Coupe le flash.
Maintiens le doigt sur un point lointain et éclairé jusqu’à voir AE/AF verrouillé, puis glisse vers le bas pour assombrir.
Déclenche quand la fusée monte, juste avant qu’elle s’ouvre.
Ensuite, dans Photos, ouvre l’image, touche Live Photo et choisis Pose longue : les traînées s’assemblent.`,'','En photo'],
['feux-5','feux','De belles gerbes avec ReeXpose',`iPhone sur trépied, mode Light Trails, le bouton de droite.
Pour commencer : pose de 2 à 4 secondes, ISO le plus bas, balance des blancs vers 5000 à 5500 K.
Mise au point à la main, sur une lumière lointaine, puis n’y touche plus.
Démarre quand la fusée monte et arrête quand les traînées retombent.
Trop clair, ou tout se mélange : raccourcis la pose. Seulement des points : allonge-la, jusqu’à 8 secondes.`,'','En photo'],
['feux-6','feux','Une gerbe figée et nette avec Reeflex',`Règle tout à la main : ISO 100 à 200, vitesse de 1/8 à 1/2 s, trépied.
Mise au point au plus loin, en vérifiant les contours sur une lumière du décor.
Prends une rafale au moment où la gerbe s’ouvre et garde la meilleure.
Choisis le RAW si tu comptes retoucher dans Lightroom.`,'','En photo'],
['feux-7','feux','Sans trépied',`Pose l’iPhone sur un muret ou une rambarde, ou cale tes coudes contre toi.
Utilise Live Photos ou la rafale, pas une pose de plusieurs secondes.
Déclenche avec le bouton du volume ou une télécommande pour ne pas faire bouger l’iPhone.
Tourne-toi aussi vers les visages éclairés : ce sont souvent les images les plus fortes.`,'','En photo'],
['feux-8','feux','Déclencher au bon moment',`Les premières fusées ont le ciel le plus propre : tout doit être réglé avant l’heure.
La fumée s’accumule ensuite. Attends une petite pause ou un coup de vent.
Le bouquet final est beaucoup plus lumineux : raccourcis la pose ou assombris l’image juste avant.
Regarde une photo au début pour corriger, puis profite du spectacle.`,'','En photo'],
['feux-9','feux','Filmer avec Blackmagic Camera',`Sur trépied : 4K, 25 images par seconde, obturateur à 1/50 s.
Pour commencer, ISO entre 100 et 200 : le ciel doit rester bien noir et les gerbes garder leur couleur. Des gerbes toutes blanches veulent dire trop clair.
Balance des blancs vers 5500 K, puis verrouille tout : mise au point, ISO, obturateur, couleurs.
Fais la mise au point sur une lumière lointaine avant le début.
Filme quelques plans de 20 à 30 secondes, plutôt que tout le spectacle.`,BM,'En vidéo'],
['feux-10','feux','Le son des explosions',`Baisse le niveau du micro avant le début : les détonations saturent très vite.
Règle-le sur la première fusée, en gardant de la marge pour le bouquet final.
Le bruit arrive après la lumière, environ 3 secondes par kilomètre. C’est normal, et tu peux recaler le son au montage.
Garde une minute avec les voix de la foule : elle donnera vie à ta vidéo.`,'','En vidéo'],
['feux-11','feux','Retoucher ensuite',`Dans Lightroom, baisse Hautes lumières pour retrouver les couleurs, et Noirs pour nettoyer le ciel.
Un peu de Correction du voile retire une partie de la fumée. N’en mets pas trop : le ciel devient sale.
Recadre autour de la plus belle gerbe en gardant un morceau du lieu.`,'','Après'],
// Applis : vérifié le 26 décembre 2026 avec l'App Store, reeflexstore.com (tutoriels), le guide de PhotoPills, info.gouv.fr et canada.ca (orages), ExpertPhotography (intervalles).
['son-1','son','Quelle prise pour ton iPhone ?',`iPhone 14 et avant, dont le 13 Pro : prise Lightning. iPhone 15 et après : USB-C.
Un micro sans fil est souvent vendu avec plusieurs récepteurs : prends celui qui a la bonne prise.
Un micro uniquement USB-C ne se branche pas directement sur un 13 Pro.`,'','Brancher'],
['son-2','son','Un micro à prise XLR ou jack',`XLR : micro, puis préampli, puis adaptateur jack vers Lightning, puis iPhone.
La fiche jack doit avoir trois anneaux noirs (TRRS). Avec deux anneaux (TRS), l’iPhone n’entend souvent rien : il faut un petit adaptateur TRS vers TRRS.
Certains adaptateurs Lightning ne laissent passer que le casque. Fais l’essai chez toi avant de partir.`,'','Brancher'],
['son-3','son','Est-ce bien le bon micro ?',`Branche le micro avant d’ouvrir l’appli.
Lance un enregistrement, tapote le micro, puis le bas de l’iPhone. À la réécoute, le coup le plus fort montre quel micro a servi.
Avec iOS 26 : Centre de contrôle, nom de l’appli en haut, puis Entrée.`,'','Brancher'],
['son-4','son','Quelle appli ouvrir ?',`Avec l’image : Blackmagic Camera. Choisis le micro dans Audio.
Le son seul : une appli qui enregistre en WAV, comme Voice Record Pro, citée par le laboratoire d’ornithologie de Cornell.
Un chant d’oiseau à reconnaître : Merlin Bird ID, qui garde aussi un WAV. Vérifie d’abord quels oiseaux de Martinique il connaît.
Une idée ou une voix, vite fait : Dictaphone.`,'','Régler'],
['son-5','son','Les réglages de départ',`WAV, 48 kHz, 24 bits. Avec un seul micro, mono suffit.
Coupe le gain automatique : sinon le souffle monte à chaque silence.
Pour la nature et les ambiances, coupe la réduction de bruit : elle efface justement ce que tu cherches. Garde-la pour une voix dans le bruit.`,'','Régler'],
['son-6','son','Trouver le bon niveau',`Fais un essai pendant le moment le plus fort.
Les pointes doivent rester vers -12 dB et ne jamais toucher 0 : un son saturé ne se répare pas.
Trop fort même au minimum, comme devant des tambours ? Recule.`,'','Régler'],
['son-7','son','Contre le vent',`La bonnette en fourrure est l’accessoire le plus utile dehors.
Mets-toi dos au vent, derrière un mur ou un gros arbre, et le micro près du sol.
Le filtre Low Cut enlève le grondement, pas les claquements.`,'','Enregistrer'],
['son-8','son','Ne pas s’entendre soi-même',`Mode Avion, bracelets et clés dans le sac, pieds immobiles.
Pose l’iPhone ou le micro au lieu de le tenir.
Laisse tourner au moins une minute, sans parler. À la fin, dis le lieu, la date et ce que tu as entendu.`,'','Enregistrer'],
['son-9','son','Un oiseau de loin',`S’approcher un peu compte plus que tout réglage, sans jamais faire fuir l’oiseau.
Parabole : vise lentement et écoute au casque. Le son devient plus clair et plus brillant quand tu es dans l’axe.
Viens à l’aube : plus de chants, moins de vent et de voitures.
N’attire pas un oiseau en lui passant son chant, surtout près d’un nid.`,'','Enregistrer'],
['son-10','son','Sous l’eau',`Laisse pendre le micro à mi-profondeur, sans toucher le fond ni la coque, et fais une boucle molle avec le câble.
Coupe le moteur et attends que tout se calme. Écoute les crépitements du récif et les poissons.
Alimentation 48 V du préampli coupée : un hydrophone passif n’en a pas besoin.
Seuls le micro et son câble vont dans l’eau. Préampli, adaptateur et iPhone restent au sec. Rince le micro à l’eau douce.`,'','Enregistrer'],
['son-11','son','Écouter la matière',`Colle un micro de contact, ou un hydrophone prévu pour ça, sur un objet : clôture, ponton, tronc, coque, bambou, pluie sur une tôle.
Il doit bien appuyer : ventouse, pâte adhésive ou pince.
Le niveau change énormément : commence bas.`,'','Enregistrer'],
['son-12','son','Casque ou pas ?',`Avec un adaptateur Lightning, la prise est occupée : branche le casque sur le préampli ou l’interface.
Un casque Bluetooth a du retard, et peut changer le micro utilisé. Garde-le pour réécouter.`,'','Enregistrer'],
['son-13','son','Le son qui sauve ta vidéo',`À chaque endroit filmé, garde une minute d’ambiance sans rien dire. Glissée sous tes plans, elle cache les coupes.
Si le son est enregistré à part, frappe dans tes mains devant l’image : le pic sert à tout caler.
La suite est dans le guide Vidéo.`,'','Avec tes images'],
['son-14','son','Une carte postale sonore',`Choisis cinq sons d’un même lieu : un large, deux de près, une voix, un silence.
Trente secondes chacun. Mets-les dans l’ordre d’une balade, avec une seule photo.
Idées : le marché à l’ouverture, la pluie sur la tôle, les grenouilles à la nuit, un atelier.`,'','Avec tes images'],
['son-15','son','Demander avant d’enregistrer',`Une voix permet de reconnaître quelqu’un : demande, et dis ce que tu en feras.
Enregistrer une conversation privée à l’insu des gens est interdit.
Avant de publier un groupe ou une chanson, demande aux musiciens.`,'','Avec tes images'],
['app-pp-1','applis','À quoi elle sert',`Préparer une photo avant de partir : où et quand seront le Soleil, la Lune et la Voie lactée.
Elle ne prend pas la photo : elle te dit où te mettre et à quelle heure.`,'','PhotoPills'],
['app-pp-2','applis','Prévoir un lever de Lune derrière un clocher',`Ouvre le Planner et pose l’épingle rouge là où tu seras.
Choisis la date et regarde les lignes : elles montrent la direction du lever et du coucher.
Déplace l’épingle jusqu’à ce que la ligne passe par le clocher.
Active l’épingle noire pour vérifier qu’un morne ne cache rien, puis enregistre le plan.`,'','PhotoPills'],
['app-pp-3','applis','Trouver la Voie lactée sur place',`Ouvre Night AR et lève l’iPhone : la Voie lactée se dessine sur le vrai ciel. Le point rouge marque son centre.
Glisse le doigt vers la gauche ou la droite pour changer l’heure.
Direction bizarre ? Éloigne-toi du métal et dessine quatre ou cinq fois un 8 avec l’iPhone. Retire aussi les accessoires magnétiques.`,'','PhotoPills'],
['app-pp-4','applis','Avant une sortie sans réseau',`Les heures du Soleil et de la Lune marchent hors ligne.
Pour la carte, parcours la zone et zoome dessus chez toi : elle reste souvent en mémoire, mais ce n’est pas garanti.
Fais une capture d’écran de ton plan, par sécurité.`,'','PhotoPills'],
['app-rf-1','applis','À quoi elle sert',`Un appareil photo avec tous les réglages à la main : sensibilité (ISO), vitesse (SS), mise au point (MF), couleurs (WB).
Utile quand l’appareil photo d’Apple décide mal à ta place.
Certaines fonctions sont payantes.`,'','Reeflex'],
['app-rf-2','applis','Prendre la main, puis la rendre',`Touche ISO, SS, MF ou WB, puis fais défiler les valeurs.
Touche deux fois l’image pour revenir en automatique.
Bandes rouges : trop clair. Bandes bleues : trop sombre. Contours verts : c’est net.`,'','Reeflex'],
['app-rf-3','applis','Oiseau ou sujet qui bouge',`Monte la vitesse : 1/1000 s ou plus pour un oiseau en vol. Laisse monter les ISO.
Garde le doigt sur le déclencheur pour la rafale. « Burst on Tap » en prend de 2 à 20 d’un coup.`,'','Reeflex'],
['app-rf-4','applis','Macro nette de l’avant à l’arrière',`iPhone sur trépied et sujet immobile : une fleur sans vent.
Choisis Focus Bracketing, règle le point le plus proche et le plus loin, et 10 photos pour commencer.
Assemble-les ensuite : les versions récentes savent le faire dans l’appli.`,'','Reeflex'],
['app-rf-5','applis','Ciel très clair et sol sombre',`Exposure Bracketing prend plusieurs photos, de la plus sombre à la plus claire.
Trépied conseillé, et rien qui bouge.
Assemble-les plus tard, ou garde simplement la meilleure.`,'','Reeflex'],
['app-rx-1','applis','À quoi elle sert',`Les poses longues sur trépied, de quelques secondes à plusieurs heures, sans filtre ND obligatoire.
Elle donne un fichier RAW, à finir dans Lightroom.
Sans trépied, prends plutôt ReeHeld.`,'','ReeXpose'],
['app-rx-2','applis','Eau lisse, ou passants qui disparaissent',`Choisis Motion Blur, le bouton de gauche.
Eau : commence à 5 ou 10 secondes. Foule : une minute ou plus, avec des gens qui marchent.
Regarde l’image se former en direct et arrête-toi quand elle te plaît.`,'','ReeXpose'],
['app-rx-3','applis','Phares et cercles d’étoiles',`Choisis Light Trails, le bouton de droite.
Phares : 20 à 30 secondes, à l’heure bleue, depuis un endroit sûr.
Étoiles : 30 minutes à une heure en Bulb, vers le nord. Un second appui arrête la photo.
Retardateur de 10 secondes, batterie externe et mode Avion.`,'','ReeXpose'],
['app-rh-1','applis','À quoi elle sert',`Les poses longues à main levée, de 1 à 30 secondes. L’appli recale les images entre elles.
Parfaite en randonnée quand le trépied est resté à la maison.
Les 10 premières photos sont gratuites, ensuite elle est payante.`,'','ReeHeld'],
['app-rh-2','applis','Réussir une cascade sans trépied',`Garde un élément fixe dans l’image : rocher, arbre, rive. L’appli s’en sert de repère.
Commence à 2 ou 3 secondes, puis allonge.
Coudes contre le corps, ou adossé à un arbre. Touche l’écran pour faire la mise au point avant.`,'','ReeHeld'],
['app-rl-1','applis','À quoi elle sert',`Les vidéos en accéléré, avec plus de réglages que l’appareil photo d’Apple.
MAX garde toute l’image, pour recadrer ensuite. 4K donne une vidéo prête à partager. RAW donne des photos séparées, à monter sur ordinateur.`,'','ReeLapse'],
['app-rl-2','applis','Quel intervalle choisir ?',`Passants pressés, voitures : 1 à 3 s.
Nuages : 2 à 3 s. Coucher de soleil : 3 à 5 s.
Étoiles : 20 s ou plus.
Ombres qui tournent : 10 à 15 s.`,'','ReeLapse'],
['app-rl-3','applis','Combien de temps rester ?',`Pour 10 secondes de film à 30 images par seconde, il faut 300 photos.
300 photos toutes les 3 secondes : 15 minutes. Toutes les 20 secondes : 1 h 40.
L’appli affiche la durée de la prise et celle du film.
Trépied, batterie externe, et ISO, vitesse et couleurs verrouillés pour éviter que l’image clignote.`,'','ReeLapse'],
['app-tc-1','applis','À quoi elle sert',`Elle surveille l’image et prend la photo quand un éclair apparaît.
Touche pour démarrer, puis laisse faire. Si elle se déclenche trop ou pas assez, change la sensibilité.
Avant l’orage, dans Settings : Keep Screen On, Auto Save et High Resolution activés. Avec Manual Focus, touche un point lointain pour faire la mise au point.
Location Tracking ajoute le lieu exact aux photos : coupe-le si tu photographies de chez toi et que tu publies.`,'','ThunderCatch'],
['app-tc-2','applis','Bien se placer',`Depuis l’intérieur, derrière une vitre propre, lampe éteinte.
iPhone calé, objectif 1x, vers la partie la plus active de l’orage.
Garde un bout de paysage en bas de l’image.
La nuit, ReeXpose en Light Trails est une autre solution : 10 à 20 secondes, plusieurs fois.`,'','ThunderCatch'],
['app-tc-3','applis','Ta sécurité d’abord',`Si tu entends le tonnerre, reste dans un bâtiment en dur ou une voiture fermée, à l’écart des ouvertures.
Jamais sous un arbre, sur la plage, dans l’eau ou sur un point haut, et surtout pas avec un trépied ou une perche.
Attends 30 minutes après le dernier coup de tonnerre pour ressortir.`,'','ThunderCatch'],
['app-ts-1','applis','À quoi elle sert',`Donner à une vraie scène l’air d’une maquette : une bande nette, et du flou au-dessus et en dessous.
Les deux lignes blanches bornent la bande nette. Blur règle la force du flou, Colors les couleurs, Timer le retardateur.
RAW garde plus de matière pour Lightroom. Le bouton caméra passe en vidéo, et la galerie, en bas à droite, sert à reprendre une photo déjà faite.
Ideas, en haut, donne des idées. Si Angle et Effects sont gris, ils ne sont pas disponibles à ce moment-là : la version payante peut être en cause.`,'','Tilt Shift'],
['app-ts-2','applis','Réussir l’effet miniature',`Photographie d’en haut, avec de la distance : un balcon, un morne, un pont.
Choisis une scène avec des petits éléments : voitures, barques, gens, maisons.
Rapproche les deux lignes sur le sujet, monte Blur, puis un peu Colors.
Commence en 1x ou en 2x : le 0,5x éloigne et déforme les bords.
Un grand bâtiment qui traverse la bande casse l’effet.`,'','Tilt Shift'],
['app-ts-3','applis','La foule du carnaval en miniature',`Trouve de la hauteur : un balcon ou un étage où l’on t’invite. Au ras de la foule, l’effet ne marche pas.
Vise vers le bas, sans ciel. Pose la bande nette sur un seul groupe aux costumes de même couleur.
Mets Blur assez fort et Colors un peu plus haut, puis attends que les rangs soient bien espacés.
Essaie aussi en vidéo : la foule qui avance fait très maquette.
Pas le temps ? Photographie avec l’appareil d’Apple, et ajoute l’effet ensuite depuis la galerie.`,'','Tilt Shift'],
['app-bm-1','applis','À quoi elle sert',`Filmer avec des réglages fixes : vitesse, ISO, couleurs, mise au point.
Pour un souvenir rapide, l’appareil photo d’Apple suffit.
Ses réglages détaillés sont dans le guide Vidéo.`,'','Blackmagic Camera'],
['app-lr-1','applis','À quoi elles servent',`Lightroom : la lumière et les couleurs, photo par photo ou sur toute une série.
Affinity : assembler, effacer un gros élément, ajouter du texte.
Les réglages sont dans le guide Retouche.`,'','Lightroom et Affinity']
].map(a => ({ id: a[0], g: a[1], s: a[2], r: a[3], i: a[4] ?? 'iPhone 13 Pro', k: a[5], t: 0 }));
// Schémas du guide Cadrage, dessinés sur 160 × 100.
const SCHEMAS = (() => {
  const ciel = '#9ad7d3', mer = '#1f7f86', sable = '#f2d59b', nuit = '#12353b', vif = '#e8476a';
  const fond = c => `<rect width="160" height="100" fill="${c}"/>`, bande = (y, c) => `<rect y="${y}" width="160" height="${100 - y}" fill="${c}"/>`;
  const perso = (x, y, s = 1, c = vif) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cy="-29" r="6"/><path d="M-7 0V-14Q-7 -21 0 -21T7 -14V0Z"/></g>`;
  const oiseau = (x, y) => `<path transform="translate(${x} ${y})" d="M-16 4Q-6 -8 6 -5Q9 -10 14 -7L21 -4L14 -2Q12 8 0 8Q-8 8 -16 4Z" fill="${vif}"/>`;
  const trait = (d, w = 1.5) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}"/>`, pointille = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  const tiers = trait('M53.3 0V100M106.7 0V100M0 33.3H160M0 66.7H160', 1);
  const palmier = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="${nuit}" stroke-width="4" stroke-linecap="round"><path d="M0 0Q4 -20 0 -38M0 -38Q-12 -46 -20 -34M0 -38Q12 -46 20 -34M0 -38Q-8 -52 -16 -50M0 -38Q8 -52 16 -50"/></g>`;
  const deux = (g, d) => `<svg x="0" width="78" height="100" viewBox="0 0 78 100">${g}</svg><svg x="82" width="78" height="100" viewBox="0 0 78 100">${d}</svg>`;
  const bete = (x, y) => `<path d="M${x - 40} ${y + 12}Q${x} ${y - 2} ${x + 34} ${y + 9}L${x + 34} ${y + 13}Q${x} ${y + 4} ${x - 40} ${y + 16}Z" fill="#4f7a3a"/><path d="M${x - 16} ${y + 5}Q${x - 14} ${y - 12} ${x} ${y - 13}Q${x + 18} ${y - 12} ${x + 18} ${y + 5}Z" fill="#f08a3c"/><circle cx="${x + 9}" cy="${y - 11}" r="5" fill="#f08a3c"/><circle cx="${x + 10}" cy="${y - 11}" r="2.6" fill="#1b1b1b"/>`;
  return {
    'macro-8': fond('#0d1a1c') + '<rect x="28" y="12" width="104" height="76" rx="10" fill="#16282b" stroke="#fff" stroke-width="2"/>' + bete(72, 60) + '<rect x="66" y="33" width="31" height="31" fill="none" stroke="#ffd34d" stroke-width="1.5"/>' + trait('M108 26V74', 1.5).replace('#fff', '#ffd34d') + '<circle cx="108" cy="60" r="5" fill="#ffd34d"/>' + trait('M119 40V66M114 60L119 66L124 60', 2) ,
    'macro-13': fond('#22383b') + '<rect y="80" width="160" height="20" fill="#16282b"/><path d="M36 20L70 74H98Z" fill="#fff1c9" opacity=".3"/>' + bete(88, 66) + '<path d="M20 90V14" stroke="#fff" stroke-width="2"/><rect x="18" y="8" width="26" height="8" rx="3" fill="#fff1c9" transform="rotate(25 31 12)"/><path d="M42 48L70 30" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M136 44L142 80" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    'macro-14': fond('#2f5a3a') + '<path d="M44 26L62 70H98Z" fill="#fff1c9" opacity=".35"/>' + bete(82, 66) + '<rect x="28" y="14" width="22" height="13" rx="3" fill="#fff1c9" transform="rotate(-35 39 20)"/><rect x="124" y="34" width="9" height="46" rx="3" fill="#16282b" stroke="#fff" stroke-width="1.5"/><rect x="117" y="42" width="7" height="12" rx="2" fill="#fff"/>',
    'macro-7': fond('#0d1a1c') + '<path d="M56 14L68 62H100Z" fill="#fff1c9" opacity=".28"/>' + bete(82, 60) + '<rect x="42" y="6" width="26" height="8" rx="3" fill="#fff1c9" transform="rotate(-20 55 10)"/><path d="M126 34L134 66" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="72" y="84" width="22" height="11" rx="3" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="78" cy="89.5" r="2.5" fill="#fff"/>',
    'cadre-1': fond(ciel) + bande(66.7, sable) + perso(106.7, 72, 1.3) + tiers + '<circle cx="106.7" cy="33.3" r="5" fill="none" stroke="#fff" stroke-width="2"/>',
    'cadre-2': fond(ciel) + bande(60, mer) + `<path d="M50 60L80 18L110 60Z" fill="${vif}"/><path d="M50 60L80 98L110 60Z" fill="${vif}" opacity=".45"/>` + pointille('M80 0V100'),
    'cadre-3': fond(ciel) + oiseau(40, 48) + trait('M76 48H140M131 40L140 48L131 56', 2.5),
    'cadre-4': deux(fond(ciel) + bande(68, mer) + '<circle cx="54" cy="28" r="10" fill="#fff1c9"/>', fond(ciel) + bande(32, mer) + trait('M8 50Q18 44 28 50T48 50T68 50M4 72Q14 66 24 72T44 72T64 72', 2)),
    'cadre-5': fond(ciel) + bande(40, mer) + `<path d="M0 100H70L112 40H106Z" fill="${sable}"/>` + perso(109, 43, .8) + trait('M22 92L98 45M89 45L98 45L95 53', 2),
    'cadre-6': fond(ciel) + bande(66, mer) + perso(82, 74, 1.1) + `<path fill-rule="evenodd" d="M0 0H160V100H0ZM44 100V44Q44 14 82 14T120 44V100Z" fill="${nuit}"/>`,
    'cadre-7': fond(ciel) + `<path d="M40 56L88 14L150 56Z" fill="#5fa9a6"/>` + bande(56, mer) + perso(96, 70, .9) + `<path d="M0 100V74Q14 58 32 70Q50 80 58 100Z" fill="${nuit}"/>`,
    'cadre-8': fond(sable) + perso(124, 84, .7),
    'cadre-9': fond('#0d5b46') + `<g transform="translate(80 50)" fill="${vif}">${[0, 72, 144, 216, 288].map(r => `<ellipse cy="-36" rx="25" ry="36" transform="rotate(${r})"/>`).join('')}</g><circle cx="80" cy="50" r="13" fill="#f5c21b"/>`,
    'cadre-10': fond(ciel) + bande(70, sable) + perso(80, 80, 1.3) + `<path d="M160 0V34Q140 30 126 12L132 0Z" fill="${nuit}"/>` + '<rect x="5" y="5" width="150" height="90" rx="4" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="7 5"/>',
    'cadre-11': fond(ciel) + bande(80, sable) + `<circle cx="118" cy="70" r="11" fill="${vif}"/>` + [[24, 16], [24, 43], [24, 70]].map(([x, y]) => `<rect x="${x - 6}" y="${y - 9}" width="12" height="18" rx="3" fill="${nuit}"/>`).join('') + pointille('M34 18L104 62M34 44L102 66') + trait('M34 70H102', 2.5),
    'cadre-12': deux(fond(ciel) + `<rect x="17" y="4" width="44" height="92" rx="4" fill="${sable}"/>` + palmier(39, 88), fond(ciel) + `<rect x="2" y="29" width="74" height="42" rx="4" fill="${sable}"/><path d="M8 65L32 38L48 56L56 48L72 65Z" fill="${mer}"/>`),
    'cadre-13': fond(ciel) + bande(66, mer) + perso(100, 78, 1.1) + '<path fill-rule="evenodd" d="M0 0H160V100H0ZM62 16V88H134V16Z" fill="#12353b" opacity=".6"/>' + trait('M62 16H134V88H62Z', 2)
  };
})();

// Applis présentées dans le guide : sert à les ajouter à Mon matériel d'un geste. [id, nom, usages, lien, note]
const APPLIS = [
  ['app-photopills', 'PhotoPills', ['paysage', 'voielactee', 'archi'], 'https://apps.apple.com/app/id596026805', 'Préparer : Soleil, Lune, Voie lactée'],
  ['app-reeflex', 'Reeflex', ['paysage', 'macro', 'animaux', 'archi'], 'https://apps.apple.com/app/id1550960155', 'Réglages à la main, rafale, macro nette'],
  ['app-reexpose', 'ReeXpose', ['paysage', 'voielactee', 'archi'], 'https://apps.apple.com/app/id1624485209', 'Pose longue sur trépied'],
  ['app-reeheld', 'ReeHeld', ['paysage'], 'https://apps.apple.com/app/id1667982131', 'Pose longue à main levée'],
  ['app-reelapse', 'ReeLapse', ['paysage', 'video', 'voielactee'], 'https://apps.apple.com/app/id6476781335', 'Vidéos en accéléré'],
  ['app-thundercatch', 'ThunderCatch', ['paysage'], 'https://apps.apple.com/app/id6736884627', 'Éclairs, depuis un abri'],
  ['app-tiltshift', 'Tilt Shift', ['paysage', 'archi'], '', 'Effet miniature'],
  ['app-blackmagic', 'Blackmagic Camera', ['video'], 'https://www.blackmagicdesign.com/products/blackmagiccamera', 'Vidéo avec réglages fixes'],
  ['app-lightroom', 'Lightroom', [], 'https://apps.apple.com/app/id878783582', 'Retouche'],
  ['app-affinity', 'Affinity', [], 'https://www.affinity.studio/', 'Retouche et montage']
];
// Quelle appli choisir : [id, situation, [[appli, pourquoi, partie du guide ou guide à ouvrir]]]
const CHOIX = [
  ['eau', 'Eau toute lisse', [['ReeXpose', 'Avec un trépied, en Motion Blur, 5 à 10 secondes.', 'ReeXpose'], ['ReeHeld', 'Sans trépied, 2 ou 3 secondes pour commencer.', 'ReeHeld']]],
  ['foule', 'Effacer les passants', [['ReeXpose', 'Sur trépied, en Motion Blur, une minute ou plus.', 'ReeXpose'], ['ReeHeld', 'Sans trépied, jusqu’à 30 secondes, si les gens marchent vite.', 'ReeHeld']]],
  ['phares', 'Traînées de phares', [['ReeXpose', 'Sur trépied, en Light Trails, 20 à 30 secondes.', 'ReeXpose']]],
  ['etoiles', 'Voie lactée et étoiles', [['PhotoPills', 'D’abord, pour la nuit, l’heure et la direction.', 'PhotoPills'], ['Appareil photo', 'Mode Nuit sur Max et trépied.', '@voielactee'], ['ReeXpose', 'Pour des cercles d’étoiles, en Light Trails.', 'ReeXpose']]],
  ['lune', 'Soleil ou Lune bien placés', [['PhotoPills', 'Le Planner montre d’où ils se lèvent, vus de ta place.', 'PhotoPills'], ['Reeflex', 'Pour baisser l’exposition et garder du détail.', 'Reeflex']]],
  ['feux', 'Feu d’artifice', [['ReeXpose', 'Sur trépied, en Light Trails, 2 à 4 secondes par gerbe.', '@feux'], ['Appareil photo', 'Sans rien régler : Live Photos, puis Pose longue.', '@feux'], ['Reeflex', 'Pour figer une gerbe, avec une vitesse de 1/8 à 1/2 s.', 'Reeflex'], ['Blackmagic Camera', 'Pour filmer sans que la lumière change toute seule.', '@video']]],
  ['orage', 'Orage', [['ThunderCatch', 'Elle déclenche quand l’éclair apparaît. Reste à l’intérieur.', '@orage'], ['ReeXpose', 'De nuit, sur trépied, en Light Trails, 10 à 20 secondes.', 'ReeXpose'], ['Blackmagic Camera', 'Pour filmer : 25 images par seconde et 1/25 s, tout verrouillé.', '@orage']]],
  ['bouge', 'Oiseau ou sujet rapide', [['Reeflex', 'Vitesse de 1/1000 s ou plus, et rafale.', 'Reeflex'], ['Appareil photo', 'Le plus rapide à ouvrir : glisse le déclencheur vers la gauche.', '@animaux']]],
  ['macro', 'Petit sujet bien net', [['Reeflex', 'Focus Bracketing sur trépied, si rien ne bouge.', 'Reeflex'], ['Appareil photo', 'Pour un insecte : le mode macro se met tout seul.', '@macro']]],
  ['contraste', 'Ciel clair, sol sombre', [['Reeflex', 'Exposure Bracketing : plusieurs photos, de la plus sombre à la plus claire.', 'Reeflex'], ['Lightroom', 'Ou une seule photo, puis baisse Hautes lumières et monte Ombres.', '@retouche']]],
  ['accelere', 'Vidéo en accéléré', [['ReeLapse', 'Tu choisis l’intervalle et tu verrouilles les réglages.', 'ReeLapse'], ['Appareil photo', 'Le mode Accéléré, quand tu veux faire simple.', '@voielactee']]],
  ['film', 'Filmer proprement', [['Blackmagic Camera', 'Vitesse, ISO et couleurs restent fixes pendant le plan.', '@video']]],
  ['carnaval', 'Carnaval et foule en fête', [['Tilt Shift', 'D’un balcon ou d’un étage : la foule devient une maquette.', 'Tilt Shift'], ['Appareil photo', 'Dans la rue : portraits et costumes, en demandant.', '@gens'], ['Blackmagic Camera', 'Pour filmer un groupe et sa musique.', '@video']]],
  ['mini', 'Effet miniature', [['Tilt Shift', 'Photo prise d’en haut, avec de la distance.', 'Tilt Shift']]],
  ['gens', 'Portrait ou souvenir', [['Appareil photo', 'Mode Portrait en 3x : inutile de chercher plus loin.', '@portrait']]],
  ['finir', 'Retoucher', [['Lightroom', 'Lumière, couleurs, et toute une série de la même façon.', '@retouche'], ['Affinity', 'Assembler, effacer un gros élément, ajouter du texte.', '@retouche']]]
];
// Guide Son. Types de micros : [nom, comment le reconnaître dans les listes de l'iPhone, branchement]. Jamais de matériel personnel ici.
const MICROS = {
  iphone: ['Le micro de l’iPhone', null, ''],
  sansfil: ['Micro sans fil', /sans[- ]fil|cravate/, 'le récepteur à prise Lightning, directement sur l’iPhone 13 Pro.'],
  hydro: ['Hydrophone ou micro de contact', /hydrophone|micro de contact|piezo/, 'prise XLR dans le préampli, 48 V coupé, puis adaptateur jack vers Lightning qui accepte un micro. À essayer au sec d’abord.'],
  parabole: ['Micro parabolique', /parabol/, 'il lui faut son interface audio, puis un adaptateur jack vers Lightning qui accepte un micro.'],
  spatial: ['Micro spatial', /spatial|binaural/, 's’il est en USB-C, il attendra un iPhone 15 ou plus récent.'],
  ultra: ['Capsule à ultrasons', /ultrason|chauve/, 'même interface et même adaptateur que la parabole.']
};
// [id, situation, [[micro, comment faire]], conseil]
const CHOIX_SON = [
  ['voix', 'Quelqu’un qui parle', [['sansfil', 'Accroché au col, à une main du menton, sans frottement de tissu ni de collier.'], ['iphone', 'Tout près : 30 cm de la bouche, dos au bruit.']], 'Fais parler la personne dix secondes de son petit-déjeuner pour régler le niveau.'],
  ['moi', 'Ma voix sur une vidéo', [['sansfil', 'Le plus régulier si tu bouges.'], ['iphone', 'Dictaphone, dans une pièce avec des rideaux, un lit ou des vêtements.']], 'Enregistre deux fois : la deuxième est presque toujours meilleure.'],
  ['carnaval', 'Carnaval, tambours, foule', [['iphone', 'Recule de quelques mètres et vise le groupe. Trente secondes sans bouger valent mieux que cinq minutes en marchant.'], ['spatial', 'Il garde l’impression d’avoir la foule tout autour.'], ['sansfil', 'Pour une voix dans la foule, pas pour les tambours : de près, il sature.']], 'Protège tes oreilles, et surveille que le niveau ne touche pas 0.'],
  ['musique', 'Concert, bèlè, chanté nwèl', [['iphone', 'Posé devant le groupe, à quelques mètres, à hauteur des mains.'], ['spatial', 'Au milieu du cercle, avec l’accord du groupe.']], 'Sans réduction de bruit : elle abîme la musique. Demande l’accord avant de publier.'],
  ['oiseau', 'Un oiseau précis', [['parabole', 'Le meilleur choix de loin. Vise lentement, avec un casque.'], ['iphone', 'Avec Merlin Bird ID, si l’oiseau est proche et l’air calme.']], 'Un micro sans fil sur ta veste enregistrera surtout ta respiration.'],
  ['ambiance', 'Forêt, pluie, grenouilles', [['spatial', 'Posé sur un petit trépied, tu t’éloignes et tu attends.'], ['iphone', 'Posé sur une pierre ou un trépied, protégé de la pluie.']], 'À la tombée de la nuit, les grenouilles prennent le relais des oiseaux.'],
  ['mer', 'Vagues, rivière, cascade', [['iphone', 'Assez loin pour entendre chaque vague, avec un rocher entre toi et le vent.'], ['spatial', 'Pour le va-et-vient de la mer, avec sa bonnette.']], 'De trop près, une cascade ne fait qu’un souffle. Recule, ou cherche un petit filet d’eau.'],
  ['souseau', 'Sous l’eau', [['hydro', 'Depuis un ponton ou un bateau à l’arrêt, câble sans tension.']], 'N’utilise pas l’iPhone dans son caisson pour ça : on entend surtout le boîtier. Ne t’approche jamais d’un animal pour l’enregistrer.'],
  ['matiere', 'Vibrations : ponton, tronc, tôle', [['hydro', 'Bien plaqué contre l’objet, avec une ventouse ou de la pâte adhésive.'], ['iphone', 'Posé à plat sur l’objet, micro du bas vers lui. Plus faible, mais amusant.']], 'Commence avec un niveau bas, puis monte.'],
  ['chauve', 'Chauves-souris', [['ultra', 'Il ramène leurs ultrasons vers des sons que tu entends. Au crépuscule, près d’un point d’eau.']], 'L’iPhone seul n’entend presque rien : leurs cris sont trop aigus.'],
  ['gestes', 'Un artisan, la cuisine, un atelier', [['sansfil', 'Posé tout près du geste, plutôt que sur la personne.'], ['iphone', 'À 20 ou 30 cm des mains, pendant que tu ne filmes pas.']], 'Prends chaque son seul : la lame, la terre, le feu. Tu les poseras ensuite sur tes images.']
];
// Sources du guide Son (26/12/2026) : support.ebird.org (Smartphone recording tips), parrotnotes.app (External microphone iPhone), blackmagicdesign.com (tech specs iOS), fiches des fabricants de micros.
