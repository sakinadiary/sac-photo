// Défis photo d'une semaine livrés avec l'appli. Ne jamais changer un id : les défis commencés par Sakina y sont reliés.
// id | type | nom | consigne | idées séparées par « ; » | couleur (défis de couleur)
// c couleur, t thème, o objet, s style, l lumière, n nature, m Martinique, a architecture, e astrophoto
const DEFIS = `
c-rouge|c|Tout en rouge|Une photo par jour où le rouge attire l’œil en premier.|Une fleur de balisier ; Une porte ou une barque ; Un piment sur l’étal ; Un seul point rouge dans une scène neutre|#d3222f
c-jaune|c|Chasse au jaune|Trouve du jaune partout, du citron au doré.|Un sucrier à ventre jaune ; Un panneau, une façade ; La lumière de fin de journée ; Une mangue coupée|#f5c21b
c-bleu|c|Sept bleus|Un bleu différent chaque jour : essaie de n’en répéter aucun.|La mer à midi, puis au crépuscule ; Un mur peint ; Un tissu ; Une ombre à l’heure bleue|#1f6fc4
c-vert|c|Vert sur vert|Des images presque entièrement vertes, où la forme fait la différence.|Une feuille à contre-jour ; Une fougère de près ; Un lézard sur une feuille ; Une savane après la pluie|#2f8f4e
c-orange|c|Orange pressé|Cherche l’orange et marie-le à son opposé, le bleu.|Un coucher de soleil sur la mer ; Un fruit sur une nappe bleue ; Une fleur de flamboyant ; Une bouée|#f0791f
c-rose|c|La vie en rose|Du rose pâle au fuchsia, sans tomber dans le cliché.|Un bougainvillier ; Une façade ; Le ciel juste après le coucher du soleil ; Un sorbet|#ea5f93
c-violet|c|Violet rare|La couleur la plus difficile à croiser : ouvre l’œil.|Une aubergine, un oignon ; Une fleur de liane ; Un reflet ; Un vêtement dans la foule|#7a4bb0
c-blanc|c|Tout blanc|Photographie du blanc sans qu’il devienne gris.|Touche l’écran, puis monte un peu l’exposition ; Une aigrette ; L’écume ; Du linge qui sèche|#f4f4ef
c-noir|c|Noir profond|Laisse l’obscurité prendre presque toute l’image.|Baisse l’exposition ; Du sable noir du Nord ; Une silhouette ; Un objet éclairé d’un seul côté|#15181a
c-pastel|c|Pastels|Des couleurs douces, comme passées au soleil.|Une façade ancienne ; Un ciel voilé ; Une exposition un peu plus haute ; Un détail de barque délavée|#f3c7cf
c-duo|c|Deux couleurs, pas plus|Chaque photo ne contient que deux couleurs dominantes.|Rapproche-toi pour éliminer le reste ; Jaune et bleu, rouge et vert ; Un vêtement devant un mur|#f5c21b,#1f6fc4
c-arc|c|L’arc-en-ciel|Une couleur par jour, dans l’ordre : rouge, orange, jaune, vert, bleu, indigo, violet.|Garde le même cadrage chaque jour ; Réunis les sept photos à la fin|#d3222f,#f0791f,#f5c21b,#2f8f4e,#1f6fc4,#3b3f9e,#7a4bb0
t-mains|t|Des mains|Raconte des gens sans montrer leur visage.|Des mains qui cuisinent ; Une poignée de main ; Un outil ; Demande toujours l’accord de la personne
t-reflets|t|Reflets|Une image dans l’image.|Une flaque, iPhone au ras de l’eau ; Une vitrine ; Des lunettes de soleil ; Une carrosserie
t-ombres|t|Seulement des ombres|L’ombre est le sujet, pas la chose qui la fait.|Tôt le matin ou en fin d’après-midi ; Des persiennes ; Ta propre ombre ; Une palme sur le sable
t-fenetres|t|Portes et fenêtres|Une série de portes ou de fenêtres, toujours cadrées de face.|Tiens-toi bien au centre ; Active la grille ; Cherche la couleur et l’usure
t-temps|t|Le temps qui passe|Montre l’usure, l’attente ou l’âge.|De la rouille ; Une peinture écaillée ; Une ruine envahie par les plantes ; Une horloge
t-silence|t|Silence|Des images calmes, presque vides.|Laisse beaucoup d’espace autour du sujet ; Une plage au lever du jour ; Une chaise seule
t-mouvement|t|Ça bouge|Fais sentir le mouvement dans une image fixe.|Live Photo, puis effet « Pose longue » ; Suis une voiture avec l’iPhone ; Une vague ; Une danse
t-petit|t|Minuscule dans le décor|Un tout petit sujet dans un très grand paysage.|Une personne sur une plage ; Un bateau à l’horizon ; Objectif 0,5×
t-son|t|Photographier un son|Une image qu’on pourrait presque entendre.|Un tambour ; Une vague qui casse ; Un oiseau bec ouvert ; La pluie sur la tôle
t-joie|t|La joie|Un moment joyeux par jour, même minuscule.|Un éclat de rire ; Un chien qui court ; Utilise la rafale pour choisir l’instant
t-abandon|t|Oublié là|Les choses laissées, perdues ou abandonnées.|Un gant, une chaise, une barque ; Ne déplace rien ; Reste sur les lieux autorisés
t-carnet|t|Ma semaine en sept photos|Une seule photo par jour, celle qui résume ta journée.|Pas de deuxième essai le lendemain ; Écris une phrase dans les notes
o-chaise|o|Sept chaises|Une chaise par jour, comme si tu faisais son portrait.|Cherche son caractère ; Change de hauteur ; Vide ou occupée
o-tasse|o|La même tasse|Un seul objet, sept photos qui ne se ressemblent pas.|Change la lumière, l’angle, le fond ; Vue de dessus ; En très gros plan
o-velo|o|Deux roues|Vélos et scooters, entiers ou en détail.|Un rayon, une ombre de roue ; Un mouvement flou ; Un vélo contre un mur coloré
o-barque|o|Barques et yoles|Les bateaux de pêche et leurs détails.|Un nom peint à la main ; Un cordage ; Un reflet de coque ; Tôt, au retour des pêcheurs
o-fruit|o|Le fruit de la semaine|Un fruit de saison chaque jour, entier ou coupé.|Près d’une fenêtre, sans flash ; La peau en macro ; Une goutte d’eau dessus
o-chaussures|o|Chaussures|Raconte quelqu’un par ses pieds.|Au ras du sol ; Des sandales sur le sable ; Une paire alignée devant une porte
o-lettres|o|L’alphabet caché|Trouve des lettres dans les formes, sans écriture.|Une échelle fait un H ; Un arbre fait un Y ; Essaie d’écrire ton prénom
o-chiffres|o|De 1 à 7|Le chiffre du jour : 1 objet le premier jour, 7 le dernier.|Des fruits, des fenêtres, des oiseaux ; Ou le chiffre écrit sur un mur
o-verre|o|Verre et transparence|Verres, bouteilles, vitres : la lumière passe à travers.|Éclaire par derrière ; Une carafe d’eau qui déforme le fond ; Évite le flash
o-tissu|o|Tissus et madras|Plis, motifs et matières.|Du linge au vent ; Un madras en gros plan ; Lumière rasante pour les plis
o-outil|o|Les outils du quotidien|Des objets utiles, photographiés comme des bijoux.|Une râpe, une clé, un coutelas posé ; Fond uni ; Une seule source de lumière
o-poche|o|Dans mes poches|Ce que tu as sur toi, bien rangé et vu du dessus.|Aligne tout au carré ; iPhone bien à plat ; Un fond simple
s-nb|s|Semaine en noir et blanc|Tout en noir et blanc, dès la prise de vue.|Choisis le filtre « Noir » avant de photographier ; Cherche les contrastes et les formes
s-minimal|s|Minimaliste|Un sujet, un fond, rien d’autre.|Un ciel uni ; Une ombre sur un mur ; Enlève ce qui ne sert pas
s-symetrie|s|Symétrie parfaite|Deux moitiés qui se répondent.|Active la grille ; Un escalier, une église ; Un reflet dans l’eau calme
s-dessous|s|Vu d’en bas|Pose l’iPhone par terre ou vise le ciel.|Sous un arbre ; Au ras de l’herbe ; iPhone à l’envers pour coller l’objectif au sol
s-dessus|s|Vu de dessus|À la verticale, comme un oiseau.|Une table de repas ; Des pas dans le sable ; Depuis un balcon, en tenant bien l’iPhone
s-cadre|s|Un cadre dans le cadre|Utilise ce que tu trouves pour encadrer ton sujet.|Une fenêtre, une grotte ; Deux branches ; Un trou dans un mur
s-lignes|s|Lignes de fuite|Des lignes qui mènent le regard vers le sujet.|Un ponton ; Une route bordée d’arbres, depuis le bord ; Une rambarde
s-macro|s|Le monde en macro|Approche-toi à quelques centimètres.|Le mode macro s’active tout seul de près ; Une écorce, une aile, du sel ; Appuie tes coudes
s-portrait|s|Portraits sans sourire posé|Des visages vrais, dans leur lieu.|Demande l’accord ; Parle avec la personne ; Près d’une fenêtre ; Mode Portrait
s-autoportrait|s|Autoportraits cachés|Sept fois toi, jamais de face.|Ton ombre ; Un reflet ; Tes mains, tes pieds ; Le retardateur, iPhone posé
s-cinema|s|Comme au cinéma|Des images larges, comme tirées d’un film.|Cadre en 16:9 ; Laisse de l’espace devant le regard ; Une lumière forte d’un seul côté
s-flou|s|Flou exprès|Oublie la netteté et garde les couleurs et l’émotion.|Bouge pendant une pose longue ; Mise au point très proche ; Des lumières la nuit
s-serie|s|Une série, un cadrage|Le même lieu, le même cadrage, sept fois.|Choisis un repère pour te replacer ; Change d’heure ; Compare à la fin
s-recit|s|Une histoire en sept images|Un début, un milieu, une fin : une photo par jour.|Un plan large pour commencer ; Des détails ; Une dernière image qui ferme l’histoire
s-tiers|s|Jamais au milieu|Sept photos où le sujet n’est pas au centre.|Active la grille ; Un croisement de lignes ; Laisse de l’air devant le regard
s-vide|s|Beaucoup de vide|Un tout petit sujet dans un très grand espace.|Une barque sur la mer ; Un oiseau dans le ciel ; Une personne devant un mur
s-remplir|s|Plein cadre|Aucun fond visible : le sujet occupe tout.|Avance avec tes pieds ; Une fleur, un tissu, un fruit ; Coupe franchement
s-plans|s|Devant, au milieu, derrière|Trois plans dans chaque photo.|Un feuillage tout près ; Le sujet au milieu ; Un morne ou la mer au fond
s-sept|s|Un sujet, sept cadrages|Le même objet, sept façons de le cadrer.|De près, de loin ; Du sol, du dessus ; Centré, décalé ; Vertical, horizontal
l-doree|l|L’heure dorée|Photographie dans l’heure qui suit le lever du soleil ou précède le coucher.|Soleil sur le côté ; Baisse un peu l’exposition ; Un visage, une façade
l-bleue|l|L’heure bleue|Les vingt minutes après le coucher du soleil.|Une rue qui s’allume ; Mode Nuit, iPhone bien posé ; La mer sans soleil
l-contre|l|Contre-jour|Mets la lumière derrière le sujet.|Une silhouette nette ; Une feuille qui s’éclaire ; Ne regarde jamais le soleil en face
l-nuit|l|Après la nuit tombée|Une photo de nuit chaque soir.|Mode Nuit, iPhone calé ; Une enseigne ; Un seul lampadaire ; Va dans un lieu sûr
l-etoiles|l|Ciel étoilé|Trouve un ciel sombre et photographie les étoiles.|Une nuit sans lune ; iPhone immobile, mode Nuit au maximum ; Un arbre au premier plan
l-fenetre|l|Une seule fenêtre|Toute la semaine avec la lumière d’une même fenêtre.|Change le sujet, pas la lumière ; Un rideau fin l’adoucit ; Un carton blanc renvoie la lumière
l-bougie|l|Une petite flamme|Éclaire ton sujet avec une bougie ou une petite lampe.|iPhone posé ; Rapproche la lumière ; Garde les ombres ; Surveille la flamme
l-pluie|l|Merci la pluie|Profite du mauvais temps au lieu de rentrer.|Des gouttes sur une vitre ; Des flaques en couleur ; Un parapluie ; Protège l’iPhone
l-midi|l|Le défi de midi|La lumière la plus dure : fais-en une force.|Des ombres très noires ; Des couleurs vives ; L’eau transparente vue de dessus
l-rayons|l|Rayons de lumière|Attrape la lumière quand elle se voit.|Une forêt humide tôt le matin ; De la poussière dans une pièce ; Un trou dans les nuages
n-oiseau|n|Un oiseau par jour|Sept oiseaux différents, même tout petits dans l’image.|Zoom 3× ; Approche lentement et arrête-toi souvent ; Montre aussi son milieu
n-plume|n|Traces d’oiseaux|Leur présence sans les montrer.|Une plume, un nid vide ; Des empreintes ; Laisse tout en place
n-lezard|n|Portraits d’anolis|Fais poser les lézards du jardin.|Mise au point sur l’œil ; Mets-toi à sa hauteur ; Attends qu’il déploie sa gorge colorée
n-fleur|n|Une fleur, sept regards|La même fleur chaque jour, du bouton à la fin.|De profil, de dessous, de très près ; Avec la rosée ; Note comment elle change
n-feuilles|n|Feuilles|Nervures, trous, gouttes et formes.|À contre-jour, les nervures apparaissent ; Macro ; Une feuille sur fond noir
n-insectes|n|Petites bêtes|Des insectes et des araignées, sans les déranger.|Tôt le matin, ils bougent moins ; Macro ; Ne touche ni les mygales ni les nids
n-ecorce|n|Écorces|Chaque arbre a sa peau.|Lumière de côté ; Un gommier rouge, un fromager ; Évite le mancenillier
n-eau|n|L’eau sous toutes ses formes|Mer, rivière, pluie, rosée, brume.|Pose longue sur une cascade ; Une goutte en macro ; Des cercles à la surface
n-souslo|n|Sous la surface|Photographie la vie sous l’eau, dans un caisson étanche.|Teste l’étanchéité sans l’iPhone ; Reste près de la surface, dos au soleil ; Sans caisson, photographie depuis le bord
n-nuages|n|Nuages|Le ciel est le sujet, la terre juste un repère.|Garde une fine bande de paysage ; Avant et après la pluie ; Cherche des formes
n-ombre|n|Sous les arbres|La forêt vue de l’intérieur.|Lève les yeux ; Un chemin qui disparaît ; Après la pluie, les couleurs sont plus fortes
n-coquillage|n|Le bord de l’eau|Ce que la mer laisse sur le sable.|Coquillages, bois, algues ; Vu de dessus ; Remets les coquilles, les bernard-l’ermite en ont besoin
m-marche|m|Au marché|Couleurs, gestes et étals d’un marché de l’île.|Demande avant de photographier ; Des épices en gros plan ; Des mains qui pèsent
m-mur|m|Un mur par jour|Une œuvre de street art différente chaque jour.|Cherche-les dans l’onglet Street art ; Ajoute un passant pour l’échelle ; Un détail de texture
m-peche|m|Retour de pêche|L’ambiance d’une plage de pêcheurs au petit matin.|Filets, glacières, barques ; Reste à l’écart du travail ; Demande avant un portrait
m-pelee|m|La Pelée dans tous ses états|La montagne chaque jour, sous un angle ou un ciel différent.|Tôt, avant les nuages ; Zoom 3× depuis la côte ; Un premier plan vivant
m-cases|m|Cases et façades|L’architecture créole, ses couleurs et ses détails.|Persiennes, tôles, frises ; De face, bien droit ; Depuis la rue
m-canne|m|Champs de canne|Lignes, vent et lumière dans la canne.|Reste sur le bord du champ ; Contre-jour en fin de journée ; Un détail de feuille
m-mangrove|m|Mangrove|Racines, reflets et crabes.|À marée basse ; Reste sur les passerelles ; Un crabe au zoom 3×
m-plages|m|Du sable noir au sable blanc|Montre toutes les couleurs de sable de l’île.|Une poignée de sable en macro ; L’écume sur le sable noir ; Tes traces de pas
m-table|m|À table|La cuisine de l’île, du marché à l’assiette.|Près d’une fenêtre ; De dessus ou à hauteur d’assiette ; La vapeur à contre-jour
m-commune|m|Une seule commune|Passe la semaine à raconter une commune, la tienne ou une autre.|Une place, un visage, un détail, un son ; Reviens à une heure différente
m-ruines|m|Pierres anciennes|Ruines, habitations et vieux murs.|Les plantes qui reprennent la place ; Lumière rasante ; Respecte les lieux fermés
m-invisible|m|La Martinique sans carte postale|Montre l’île que les brochures oublient.|Un arrêt de bus, une épicerie ; Un parking au soleil couchant ; Un détail que peu de gens remarquent
c-opposees|c|Couleurs opposées|Chaque jour, deux couleurs face à face sur la roue des couleurs.|Bleu et orange ; Rouge et vert ; Jaune et violet ; Une grande couleur, une petite touche de l’autre|#e07a2f
a-droit|a|Tout est droit|Une façade par jour, avec des murs parfaitement verticaux.|Active la grille et le niveau ; Recule au lieu de lever l’iPhone ; Redresse un peu dans Photos
a-portes|a|Portes et fenêtres|Une ouverture différente chaque jour, toujours de face.|Persiennes, grilles, vitraux ; Le même cadrage pour toutes ; Assemble-les à la fin
a-escaliers|a|Monter, descendre|Des escaliers et des rampes, vus autrement.|Tout droit vers le haut ; L’ombre des marches ; Une main sur la rampe
a-motifs|a|Ça se répète|Des façades qui deviennent des motifs.|3x, cadre rempli, pas de ciel ; Balcons, tuiles, carreaux ; Trouve celui qui casse la série
a-ombres|a|Béton et soleil|Les ombres de midi dessinent les bâtiments.|Assombris un peu ; Une diagonale d’ombre ; Essaie en noir et blanc
a-echelle|a|Tout petit devant|Un bâtiment et une silhouette minuscule.|Choisis le cadre, puis attends ; De dos ou de loin ; Place la personne dans une zone claire
a-heures|a|Une façade, sept lumières|Le même bâtiment à sept heures différentes.|Garde le même cadre ; Tôt le matin, midi, heure bleue ; Après la pluie
a-trois|a|Un lieu en trois photos|L’ensemble, une partie, un détail : trois photos pour chaque lieu.|Une église, un marché, une case ; Trois objectifs, trois distances ; Présente-les côte à côte
e-lune|e|La Lune change|Photographie la Lune chaque soir et compare sa forme.|Baisse l’exposition ; Commence autour du premier quartier ; Même heure, même endroit
e-lever|e|Lever de lune|La Lune qui apparaît derrière un décor.|Le soir de la pleine lune, vers l’est ; 3x et beaucoup de recul ; Un arbre, un clocher
e-lactee|e|Ma Voie lactée|Une photo réussie dans la semaine suffit.|Nuit sans lune, de mars à septembre ; Vers le sud ; Trépied et mode Nuit sur Max
e-silhouette|e|Quelqu’un sous les étoiles|Une silhouette immobile devant le ciel.|Demande-lui de ne plus bouger ; Un arbre marche aussi ; Fond le plus sombre possible
e-orion|e|Relier les étoiles|Une constellation reconnaissable par photo.|Orion de décembre à mars ; Le Scorpion de mai à août ; Vérifie son nom dans PhotoPills ou une appli de ciel
e-planetes|e|Les plus brillantes|Trouve les planètes et mets-les dans un paysage.|Elles scintillent peu ; Juste après le coucher du soleil ou avant l’aube ; Un premier plan simple
e-cercles|e|Le ciel qui tourne|Des cercles d’étoiles autour de la polaire.|Vers le nord ; Au moins 30 minutes ; Batterie externe branchée
e-accelere|e|Une heure de nuit|Un accéléré du ciel, du crépuscule au noir.|Trépied ; Des nuages qui passent ; Une seule vidéo réussie suffit
`.trim().split('\n').map(l => { const [id, g, n, d, i, k] = l.split('|'); return { id, g, n, d, i: i.split(' ; '), ...(k ? { k } : {}) }; });
