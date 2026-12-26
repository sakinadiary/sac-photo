// Programme de reprise : 8 semaines, du mercredi 30 décembre 2026 au mardi 23 février 2027. Ne change jamais un id : les bilans y sont reliés.
// t : la seule technique, o : la sortie, e : les étapes, fx : pourquoi la date ne se décale pas, a : autre façon de la faire plus tard,
// fin : dernier jour de l’événement, g : guide, u : usage pour Préparer mon sac, f : défi, l : lieu ou fête, m : matériel [nom, mots qui le reconnaissent dans Mon matériel].
// Dates : Boucans de la Baie (zayactu.org), ARTMADA (artmadastreetfestival.com), carnaval (voir lieux.js), nouvelles lunes calculées.
const DEBUT = '2026-12-30';
const PROGRAMME = [
  { id: 'w1', n: 'Le feu d’artifice', t: 'La pose longue sur trépied', o: 'Les Boucans de la Baie, mercredi 30 décembre à 20 h 30, sur le front de mer.',
    e: ['La veille, 15 minutes d’essai sur des phares ou des lampadaires, depuis un endroit sûr.', 'Le soir même, garde un seul réglage de départ : 2 à 4 secondes, ISO au plus bas.', 'Change une seule chose à la fois : la durée de la pose.', 'Garde trois images, pas plus.'],
    fin: '2026-12-30', fx: 'Le feu d’artifice n’a lieu que le 30.', a: 'Les phares d’une route à l’heure bleue, depuis un trottoir ou un belvédère.',
    g: 'feux', u: 'paysage', f: 'l-nuit', l: 'l-boucans', m: [['un trépied', 'trepied'], ['une télécommande', 'telecommande|bluetooth'], ['une batterie externe', 'batterie externe|powerbank']] },
  { id: 'w2', n: 'Le ciel sans lune', t: 'Le mode Nuit au maximum', o: 'Une heure dehors, loin des lampes, un soir de ciel dégagé. La nouvelle lune est le 7 janvier.',
    e: ['Choisis de jour un endroit que tu connais, facile d’accès, et vas-y à deux.', 'iPhone sur trépied, retardateur, mode Nuit sur Max.', 'Cherche Orion : trois étoiles alignées au milieu.', 'Mets un arbre ou une maison en bas de l’image.'],
    a: 'N’importe quelle nuit proche de la nouvelle lune : l’appli te les donne dans le guide Astrophoto.',
    g: 'voielactee', u: 'voielactee', f: 'e-orion', m: [['un trépied', 'trepied'], ['une lampe frontale', 'frontale|lampe torche']] },
  { id: 'w3', n: 'Tout près', t: 'La mise au point de près', o: 'Une demi-heure dans un jardin, le tien ou un autre, tôt le matin quand il y a peu de vent.',
    e: ['Choisis un seul sujet : une fleur, une feuille ou un insecte posé.', 'Approche jusqu’à ce que ça devienne flou, puis recule un peu.', 'Prends dix images du même sujet, en changeant seulement l’angle.', 'Regarde chaque photo agrandie avant de partir.'],
    g: 'macro', u: 'macro', f: 'n-fleur', m: [['un objectif macro', 'macro'], ['un réflecteur', 'reflecteur']] },
  { id: 'w4', n: 'Attendre un oiseau', t: 'La rafale et la patience', o: 'Une heure assise ou debout au même endroit, au bord de l’eau, d’un jardin ou d’une mangrove. Les oiseaux migrateurs sont encore là.',
    e: ['Installe-toi, ne bouge plus et attends dix minutes avant la première photo.', 'Objectif 3x, et rafale en glissant le déclencheur vers la gauche.', 'Un petit oiseau dans un beau décor vaut mieux qu’un gros plan flou.', 'Coche dans Nature ce que tu as vu, même sans photo.'],
    g: 'animaux', u: 'animaux', f: 'n-oiseau', m: [['un trépied', 'trepied']] },
  { id: 'w5', n: 'Les murs d’ARTMADA', t: 'Le cadrage', o: 'Une balade à Fort-de-France pendant le festival, du 25 janvier au 4 février. Vas-y de jour, et regarde les artistes peindre.',
    e: ['Pour chaque mur, trois photos : tout le mur, avec un passant, puis un détail.', 'Tiens l’iPhone bien droit, grille activée.', 'Demande avant de photographier un artiste de près.', 'Ajoute les nouvelles fresques dans Street art, avec ta position.'],
    fin: '2027-02-04', fx: 'Le festival a ses propres dates. Le programme détaillé n’était pas encore publié le 26 décembre.', a: 'Trois fresques que tu n’as pas encore vues, avec Autour de moi.',
    g: 'cadrage', u: 'archi', f: 'm-mur', pres: 1, m: [] },
  { id: 'w6', n: 'Le carnaval', t: 'Le portrait dans la rue', o: 'Une seule parade, ou deux heures, pendant les jours gras : du 7 au 10 février.',
    e: ['Arrive tôt : les costumes se préparent, et les gens ont le temps.', 'Un regard, un sourire, une question, puis la photo.', 'Suis un seul groupe au lieu de courir partout.', 'Pars avec peu de matériel, bien attaché, et de l’eau.'],
    fin: '2027-02-10', fx: 'Les jours gras ne se déplacent pas.', a: 'Un marché ou un proche qui fait ce qu’il aime : cinq portraits, en demandant.',
    g: 'gens', u: 'portrait', f: 's-portrait', l: 'l-carnaval', m: [] },
  { id: 'w7', n: 'Un film d’une minute', t: 'Le plan fixe en vidéo', o: 'Un coucher de soleil au bord de la mer, après l’agitation du carnaval.',
    e: ['Six plans de dix secondes, sans bouger l’iPhone : large, moyen, détail.', 'Avant chaque plan, verrouille la lumière et la mise au point.', 'Enregistre aussi une minute de vagues, sans parler.', 'Mets les plans bout à bout. Pas besoin d’effets.'],
    g: 'video', u: 'video', f: 'l-doree', m: [['un trépied', 'trepied'], ['un micro', 'micro|lark|hydrophone'], ['un filtre ND', '\\bnd\\b|nd variable']] },
  { id: 'w8', n: 'Ta première série', t: 'Choisir ses images', o: 'Retourne à l’endroit que tu as préféré, au lever ou au coucher du soleil, pour l’image qui te manque.',
    e: ['Reprends tes photos des sept semaines et gardes-en vingt.', 'Le lendemain, descends à huit.', 'Mets-les dans un ordre : un début, un milieu, une fin.', 'Même retouche légère pour les huit, puis montre-les à quelqu’un.'],
    g: 'histoire', u: 'paysage', f: 's-recit', m: [] }
];
