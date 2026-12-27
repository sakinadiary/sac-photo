// Images d'exemple des astuces, rangées par id d'astuce. Tout est libre de droits : jamais de photo d'un compte suivi ou de Sakina ici.
// [image, légende, source]. image : 'e:<id>' reprend la photo d'une espèce (dossier especes/), sinon un fichier de exemples/ sans .webp.
// source : id d'une espèce dont la photo a été retouchée, ou [auteur, licence, adresse, site]. Inutile avec 'e:'.
// Pour remplacer une image, donner un nouveau nom de fichier : l'iPhone garde celles déjà téléchargées.
const EXEMPLES = {
  'macro-1': ['e:xylocope', 'De tout près, même les poils de l’abeille se voient.'],
  'animaux-2': ['e:gri-gri', 'Vu de loin, un oiseau posé reste tranquille plus longtemps.'],
  'animaux-4': ['e:colibri-tete-bleue', 'Un colibri se repose souvent sur la même branche.'],
  'digiscopie-3': ['e:sucrier', 'Posé et bien visible : le temps de faire une photo nette.'],
  'digiscopie-4': ['e:grande-aigrette', 'Les plumes blanches doivent garder leurs détails.'],
  'eau-5': ['e:tortue-verte', 'Vue de côté et de loin, la tortue continue de nager sans être gênée.'],
  'macro-5': ['e:araignee-epineuse', 'Le sujet est bien éclairé, le fond est uni et très sombre.'],
  'macro-6': ['e:johnstone', 'Au bord d’une feuille, avec le vide derrière : le fond devient noir tout seul.'],
  'macro-9': ['macro-lightroom', 'Avant, puis après : seul le fond a été assombri.', 'anolis'],
  'macro-11': ['e:anolis', 'L’anolis de la Martinique : des couleurs vives et un œil bien net.'],
  'macro-12': ['e:hylode', 'Une grenouille photographiée là où elle se trouve, sans la déplacer.'],
  'animaux-5': ['trois-ambiances', 'Le même oiseau dans les trois ambiances : doré, pastel, bleu nuit.', 'fregate'],
  'animaux-6': ['e:colibri-huppe', 'Le feuillage est loin derrière : il devient flou, avec des ronds de lumière.'],
  'animaux-7': ['contre-jour-dore', 'Avant, puis après : tout passe dans les tons dorés et l’oiseau reste sombre.', 'colibri-madere'],
  'animaux-8': ['pastel', 'Avant, puis après : le fond clair devient bleu pâle, l’oiseau garde ses détails.', 'petit-chevalier'],
  'animaux-9': ['e:martin-pecheur', 'Le profil suffit à reconnaître l’oiseau : le bec et la huppe se découpent sur le clair.'],
  'animaux-10': ['e:hirondelle', 'Un seul sujet, un fond uni et de la place autour.'],
  'animaux-11': ['bleu-nuit', 'Avant, puis après : ciel plus bleu et plus sombre, oiseau tout noir.', 'fregate'],
  'animaux-12': ['e:libellule-bande', 'Une libellule revient souvent sur le même perchoir : attends-la.'],
  'ret-13': ['masques-avant-apres', 'Avant, puis après : l’oiseau sort de l’ombre et la lumière vient du coin en haut à gauche.', 'moqueur-savanes'],
  'ret-14': ['e:moqueur-savanes', 'Un bon départ : l’oiseau est net et le feuillage, loin derrière, est sombre et uni.'],
  'ret-15': ['masques-etapes', 'La photo de départ, puis les cinq masques. Le trait blanc montre la zone de chaque masque.', 'moqueur-savanes'],
  'ret-17': ['ciel-uni-etapes', 'La photo de départ, puis les étapes 2 à 6. Ici, il n’y avait rien à effacer. Le trait blanc montre chaque zone.', 'tourterelle-turque'],
  // Photos de Flickr sous licence CC BY 2.0, trouvées dans Open Images (validation et test).
  'paysage-1': ['paysage-1', 'Verrouillée sur le ciel, l’exposition garde les couleurs. Les pêcheurs deviennent des silhouettes.', ['RonAlmog', 'CC BY 2.0', 'https://www.flickr.com/photos/ronalmog/12570691363', 'Flickr']],
  'paysage-2': ['paysage-2', 'Les empreintes toutes proches donnent de la profondeur et mènent vers la mer.', ['Shubert Ciencia', 'CC BY 2.0', 'https://www.flickr.com/photos/bigberto/1722680391', 'Flickr']],
  'paysage-3': ['paysage-3', 'L’eau commence à filer, les rochers restent nets. Avec une pose plus longue, elle serait toute lisse.', ['Tim Parkinson', 'CC BY 2.0', 'https://www.flickr.com/photos/timparkinson/205467571', 'Flickr']],
  'voielactee-1': ['voielactee-1', 'La Voie lactée au-dessus d’un relief qui donne l’échelle.', ['Ricardo Pimentel Photography', 'CC BY 2.0', 'https://www.flickr.com/photos/44539841@N05/19686450983', 'Flickr']],
  'astro-1': ['astro-1', 'Loin des villes, la bande claire de la Voie lactée ressort sur le ciel.', ['idreamlikecrazy', 'CC BY 2.0', 'https://www.flickr.com/photos/purple-lover/15046883541', 'Flickr']],
  'astro-5': ['astro-5', 'Une longue pose, ou beaucoup de photos assemblées : les étoiles tournent autour d’un point.', ['Hiroshi Nishimoto', 'CC BY 2.0', 'https://www.flickr.com/photos/cinaflox/16333380054', 'Flickr']],
  'astro-8': ['astro-8', 'Une Lune incomplète, encore en plein jour : le relief se voit bien au bord de l’ombre.', ['Francesco Carrani', 'CC BY 2.0', 'https://www.flickr.com/photos/kekko64/4727686559', 'Flickr']],
  'astro-12': ['astro-12', 'Une éclipse partielle de Soleil, vue en Suisse. Il faut un filtre solaire, pour l’iPhone comme pour les yeux.', ['Kecko', 'CC BY 2.0', 'https://www.flickr.com/photos/kecko/16688760508', 'Flickr']],
  'gens-5': ['gens-5', 'Des mains occupées à tenir quelque chose, ou quelqu’un, paraissent naturelles.', ['Jen DeVere Warner', 'CC BY 2.0', 'https://www.flickr.com/photos/11777792@N06/1188145207/in/photolist-2NZybc-jpaeEi-6umFkA-8hR6S2-8gDbSe-vMNAPd-9FWETd-dGtjBc-6CyBmn-dksZpB-5LcoKF-4WWWNe-8ZpA3C-7Q92yX-pDZkXa-oe1jxu-9Y1WWV-4snH1h-apirBs-fdwTf5-6GCZDK-dQuJV2-8wZkBd-eHgwbi-brKjW1-8Fna4B-8WeQQt-unknoY-92MpHc-83dpDp-dLJb28-i8PG6A-qMcFj3-dyu2Ds-7MHTTX-nhq91r-7MKZXE-7MKZbq-2FjJdY-bM3hnR-4GhX3A-7scQX4-4dEtL2-5cd6PU-4Lftqu-btsDEs-6YNiR8-7Z3JLU-pBnts2-6CDEgd', 'Flickr']],
  'eau-2': ['eau-2', 'Près de la surface, la lumière du soleil suffit et le bleu reste clair.', ['Andreas März', 'CC BY 2.0', 'https://www.flickr.com/photos/andreas63/4473504924', 'Flickr']],
  'eau-3': ['eau-3', 'Près du sujet et peu profond, les jaunes et les orangés restent visibles.', ['SNORKELINGDIVES.COM', 'CC BY 2.0', 'https://www.flickr.com/photos/snorkelingdives/16630350228', 'Flickr']],
  'filtre-pose': ['filtre-pose', 'L’eau est un peu filée et la forêt reste nette. Avec un ND plus foncé, l’effet serait plus fort.', ['jankgo', 'CC BY 2.0', 'https://www.flickr.com/photos/liljango/5874183386', 'Flickr']],
  'filtre-nb': ['filtre-nb', 'En noir et blanc, un ciel foncé fait ressortir les nuages.', ['diz v.', 'CC BY 2.0', 'https://www.flickr.com/photos/ne_da/6163316779', 'Flickr']],
  'filtre-arc': ['filtre-arc', 'Un vrai halo autour du Soleil : c’est cet effet que le filtre imite. Ne vise jamais le Soleil à l’œil nu.', ['E. Fuentes', 'CC BY 2.0', 'https://www.flickr.com/photos/emmanuelfuentesovando/14755772473', 'Flickr']],
  'filtre-bokeh': ['filtre-bokeh', 'Des lumières floues font des ronds. Avec un cache découpé, elles prennent la forme du trou.', ['{ pranav }', 'CC BY 2.0', 'https://www.flickr.com/photos/neychurluvr/3611966967', 'Flickr']],
  'filtre-prisme': ['filtre-prisme', 'L’effet kaléidoscope répète le même motif en cercle.', ['Petra HARRIS', 'CC BY 2.0', 'https://www.flickr.com/photos/petra_linnhoff/3581839971', 'Flickr']],
  'archi-1': ['archi-1', 'Les colonnes sont bien verticales : l’appareil était droit, pas penché vers le haut.', ['John Marino', 'CC BY 2.0', 'https://www.flickr.com/photos/j26/1196677491', 'Flickr']],
  'archi-4': ['archi-4', 'Le bâtiment se reflète dans le bassin, avec la porte exactement au centre.', ['Ismael Valladolid Torres', 'CC BY 2.0', 'https://www.flickr.com/photos/ivalladt/2479202818', 'Flickr']],
  'archi-5': ['archi-5', 'Les colonnes se répètent et leurs lignes mènent vers le fond.', ['James Creegan', 'CC BY 2.0', 'https://www.flickr.com/photos/lostseouls/60373761', 'Flickr']],
  'archi-6': ['archi-6', 'Une lumière basse, de côté, réchauffe la pierre et montre son relief.', ['Ryan Lea', 'CC BY 2.0', 'https://www.flickr.com/photos/28537086@N08/6643249945', 'Flickr']],
  'archi-7': ['archi-7', 'À l’heure bleue, le ciel garde sa couleur et les lampes sont déjà allumées.', ['mrdoubtfire', 'CC BY 2.0', 'https://www.flickr.com/photos/mrdoubtfire/3842219473', 'Flickr']],
  'archi-8': ['archi-8', 'Vu d’en haut, l’escalier devient une spirale.', ['David Blaikie', 'CC BY 2.0', 'https://www.flickr.com/photos/nikonvscanon/1302296182', 'Flickr']],
  'archi-9': ['archi-5', 'La petite fille accroupie à gauche montre la hauteur des colonnes.', ['James Creegan', 'CC BY 2.0', 'https://www.flickr.com/photos/lostseouls/60373761', 'Flickr']],
  'couleur-1': ['couleur-1', 'Le rouge de l’hibiscus ressort sur le vert des feuilles, sa couleur opposée.', ['tia_inspirativa', 'CC BY 2.0', 'https://www.flickr.com/photos/pamelazabala/424548669', 'Flickr']],
  'couleur-2': ['couleur-2', 'Une petite touche de couleur vive suffit, si le reste est calme.', ['Slapix', 'CC BY 2.0', 'https://www.flickr.com/photos/slapix_com/8076732195', 'Flickr']],
  'couleur-3': ['couleur-3', 'Après le coucher, l’orange de l’horizon rencontre le bleu du ciel.', ['JJ Losier', 'CC BY 2.0', 'https://www.flickr.com/photos/matsurika27/5910380513/', 'Flickr']],
  'lum-1': ['lum-1', 'Éclairée par-derrière, une feuille montre toutes ses nervures.', ['liz west', 'CC BY 2.0', 'https://www.flickr.com/photos/calliope/2246881676', 'Flickr']],
  'lum-6': ['lum-6', 'Sans soleil direct, il n’y a presque pas d’ombre et les verts restent doux.', ['Julie Lyn', 'CC BY 2.0', 'https://www.flickr.com/photos/14486460@N00/11157076015', 'Flickr']],
  'lum-7': ['lum-7', 'Le soleil est caché derrière le sujet : on ne voit plus que sa forme.', ['yeowatzup', 'CC BY 2.0', 'https://www.flickr.com/photos/yeowatzup/16037859167', 'Flickr']],
  'orage-4': ['orage-4', 'Un éclair ne dure qu’un instant : l’appli le guette à ta place.', ['Christian Haugen', 'CC BY 2.0', 'https://www.flickr.com/photos/christianhaugen/3434500079', 'Flickr']],
  'orage-5': ['orage-5', 'Une pose de plusieurs secondes laisse le temps à l’éclair de s’inscrire.', ['Rian Castillo', 'CC BY 2.0', 'https://www.flickr.com/photos/digitizedchaos/4625606857', 'Flickr']],
  'feux-3': ['feux-3', 'Un monument dans le cadre donne l’échelle et situe la fête.', ['John Tregoning', 'CC BY 2.0', 'https://www.flickr.com/photos/johnniewalker/3022886279', 'Flickr']],
  'feux-5': ['feux-5', 'Pendant la pose, chaque étincelle dessine un trait.', ['The Wandering Angel', 'CC BY 2.0', 'https://www.flickr.com/photos/wandering_angel/340400005', 'Flickr']],
  'feux-8': ['feux-8', 'Déclenchée au moment où la fusée s’ouvre, la photo montre aussi la fumée et l’eau.', ['israeltourism', 'CC BY 2.0', 'https://www.flickr.com/photos/visitisrael/6203173318', 'Flickr']],
  'hist-3': ['hist-3', 'Un plan proche : les fruits et les étiquettes racontent le marché autant qu’une vue large.', ['Fabio Achilli', 'CC BY 2.0', 'https://www.flickr.com/photos/travelourplanet/7997446704', 'Flickr']],
  'macro-2': ['macro-2', 'Très près, seul le cœur de la fleur est parfaitement net.', ['Ignacio Diez', 'CC BY 2.0', 'https://www.flickr.com/photos/114610583@N07/14951892624', 'Flickr']],
  'macro-3': ['macro-3', 'L’abeille est posée : c’est le moment de prendre une rafale.', ['James Lee', 'CC BY 2.0', 'https://www.flickr.com/photos/jronaldlee/4004512336', 'Flickr']],
  'macro-4': ['macro-4', 'Une lumière de côté fait briller chaque goutte.', ['shes_so_high', 'CC BY 2.0', 'https://www.flickr.com/photos/69353231@N02/11136799404', 'Flickr']],
  'app-rx-3': ['app-rx-3', 'Les phares deviennent des rubans de lumière.', ['Graeae Eye', 'CC BY 2.0', 'https://www.flickr.com/photos/aesop168/12117386223', 'Flickr']],
  'app-ts-1': ['app-ts-1', 'Une bande nette au milieu, du flou en haut et en bas : le paysage ressemble à une maquette.', ['Dean Donaldson', 'CC BY 2.0', 'https://www.flickr.com/photos/that1guy_dean/9160679071/', 'Flickr']],
  'cadre-1': ['cadre-1', 'Le voilier est sur le tiers droit, pas au milieu.', ['Ruurd Zeinstra', 'CC BY 2.0', 'https://www.flickr.com/photos/ruurdz/8172716611', 'Flickr']],
  'cadre-5': ['cadre-5', 'Les bords de la route et la ligne jaune mènent vers les montagnes.', ['r. nial bradshaw', 'CC BY 2.0', 'https://www.flickr.com/photos/zionfiction/21808267691', 'Flickr']],
  'cadre-6': ['cadre-6', 'L’ouverture ronde entoure le jardin et cache tout le reste.', ['Nancy <I’m gonna SNAP!', 'CC BY 2.0', 'https://www.flickr.com/photos/nancynance/15308023205', 'Flickr']],
  'cadre-8': ['cadre-8', 'Presque rien autour : on voit tout de suite la petite silhouette.', ['esyckr', 'CC BY 2.0', 'https://www.flickr.com/photos/lifestar/6132959519', 'Flickr']],
  'cadre-9': ['cadre-9', 'Le marché remplit toute l’image, sans ciel ni sol.', ['SteFou!', 'CC BY 2.0', 'https://www.flickr.com/photos/stephen-oung/5332718999', 'Flickr']],
  'animaux-3': ['animaux-3', 'L’appareil est à la hauteur du chien, et ses yeux sont nets.', ['BobMacInnes', 'CC BY 2.0', 'https://www.flickr.com/photos/lonetown/572542547', 'Flickr']],
  'lum-4': ['archi-6', 'Le soleil est bas : la lumière devient dorée et les ombres s’allongent.', ['Ryan Lea', 'CC BY 2.0', 'https://www.flickr.com/photos/28537086@N08/6643249945', 'Flickr']]
};
const imageEx = id => { const f = EXEMPLES[id][0]; return f.startsWith('e:') ? pic(f.slice(2)) : `exemples/${f}.webp` };
const lienLicence = l => l === 'CC0' ? 'https://creativecommons.org/publicdomain/zero/1.0/deed.fr' : /^CC BY/.test(l) ? `https://creativecommons.org/licenses/${l.includes('SA') ? 'by-sa' : 'by'}/${l.match(/\d\.\d/)?.[0] || '4.0'}/deed.fr` : '';
const exemple = id => {
  const x = EXEMPLES[id]; if (!x) return '';
  const espece = x[0].startsWith('e:') ? x[0].slice(2) : typeof x[2] === 'string' ? x[2] : '', p = espece && ESPECES.find(e => e.id === espece).p;
  const [a, l, u, site] = p ? [p[0], p[1], 'https://www.inaturalist.org/observations/' + p[2], 'iNaturalist'] : x[2];
  const lien = (h, t) => h ? `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>` : esc(t);
  return `<figure class="ex"><img src="${imageEx(id)}" alt="" loading="lazy" onerror="this.parentNode.hidden=true"><figcaption>${esc(x[1])}<small>Photo : ${esc(a)}, ${lien(lienLicence(l), l)}, ${lien(u, site)}, ${x[2] && p ? 'recadrée et retouchée pour l’exemple' : 'recadrée'}.</small></figcaption></figure>`;
};
