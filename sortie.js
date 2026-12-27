// Mode Sortie : un seul écran sombre pour dehors. Tout vient des guides ; ne change jamais un id.
// g guide, u usage pour Préparer mon sac, l fêtes reliées, m matériel [nom, mots qui le reconnaissent dans Mon matériel],
// a applis [nom, quand la choisir, [[réglage, valeur]]], t trois astuces, r règle de prudence.
const EKEY = 'sac-photo-mode-v1';
const TREPIED = ['Un trépied', 'trepied'], TELECO = ['Une télécommande', 'telecommande|bluetooth'], LAMPE = ['Une petite lampe', 'frontale|lampe torche|lampe de poche'], CHIFFON = ['Un chiffon sec pour l’objectif'];
const TERRAIN = [
  { id: 'feux', n: 'Feu d’artifice', g: 'feux', u: 'paysage', l: ['l-boucans'], m: [TREPIED, TELECO, LAMPE, CHIFFON], a: [
    ['ReeXpose', 'De belles gerbes, sur trépied', [['Mode', 'Light Trails'], ['Pose', '2 à 4 secondes'], ['ISO', 'Le plus bas'], ['Couleur', '5000 à 5500 K'], ['Netteté', 'À la main, sur une lumière lointaine'], ['Objectif', '1x']]],
    ['Appareil photo', 'Le plus simple', [['Live Photos', 'Activé'], ['Flash', 'Coupé'], ['Objectif', '1x'], ['Netteté', 'Doigt maintenu au loin, jusqu’à AE/AF'], ['Lumière', 'Glisse vers le bas pour assombrir'], ['Après', 'Dans Photos : Live Photo, puis Pose longue']]],
    ['Reeflex', 'Une gerbe figée', [['Vitesse', '1/8 à 1/2 s'], ['ISO', '100 à 200'], ['Netteté', 'Au plus loin'], ['Déclencheur', 'Rafale']]],
    ['Blackmagic Camera', 'Pour filmer', [['Image', '4K, 25 images par seconde'], ['Obturateur', '1/50 s'], ['ISO', '100 à 200'], ['Couleur', '5500 K'], ['Ensuite', 'Verrouille tout avant le début']]]],
    t: ['Les premières fusées ont le ciel le plus propre : sois prêt à déclencher avant l’heure.', 'Démarre quand la fusée monte, arrête quand les traînées retombent.', 'Trop clair, ou pendant le bouquet final : raccourcis la pose.'], r: 'Retire tous les filtres. Garde les pieds du trépied hors du passage.' },
  { id: 'oiseaux', n: 'Oiseaux et animaux', g: 'animaux', u: 'animaux', m: [TREPIED, ['Des jumelles', 'jumelle'], ['Un micro pour les chants', 'parabol|sans fil']], a: [
    ['Appareil photo', 'Le plus rapide à ouvrir', [['Objectif', '3x'], ['Déclencheur', 'Rafale, glisse-le vers la gauche'], ['Mode Nuit', 'Coupé'], ['Flash et son', 'Coupés'], ['Netteté', 'Sur l’œil']]],
    ['Reeflex', 'Un oiseau en vol', [['Vitesse', '1/1000 s ou plus'], ['ISO', 'Le plus bas possible'], ['Déclencheur', 'Rafale'], ['Objectif', '3x']]],
    ['Blackmagic Camera', 'Pour filmer au ralenti', [['Image', '4K, 60 images par seconde'], ['Obturateur', '1/120 s'], ['Netteté', 'Verrouillée']]],
    ['Appareil photo', 'Silhouette à contre-jour', [['Lumière', 'Derrière le sujet, soleil caché'], ['Fond', 'Feuillage loin derrière'], ['Netteté', 'Doigt maintenu sur le sujet'], ['Exposition', 'Glisse vers le bas']]]],
    t: ['Installe-toi, ne bouge plus et attends dix minutes.', 'Approche en biais, et arrête-toi s’il te regarde.', 'Un petit oiseau dans un beau décor vaut mieux qu’un gros plan flou.'], r: 'Reste loin des nids. S’il s’envole ou crie à cause de toi, recule.' },
  { id: 'digi', n: 'Digiscopie', g: 'digiscopie', u: 'digiscopie', m: [['Ta longue-vue ou tes jumelles', 'longue-vue|jumelle|tsn'], ['L’adaptateur pour l’iPhone', 'adaptateur.*(longue|oculaire|digi)|digiscop'], TREPIED, TELECO], a: [
    ['Appareil photo', 'Pour photographier', [['Objectif', '1x, bien centré'], ['Zoom', '1,5x à 2x, pour sortir le bord noir'], ['Macro', 'Coupée, touche la fleur'], ['Grossissement', 'Le plus faible pour commencer'], ['Netteté', 'La bague d’abord, puis AE/AF sur l’œil']]],
    ['Blackmagic Camera', 'Pour filmer', [['Image', '4K, 60 images par seconde'], ['Obturateur', '1/120 s'], ['Netteté', 'La bague, puis verrouille']]]],
    t: ['Trouve l’oiseau à l’œil avant de poser l’iPhone.', 'Déclenche avec la télécommande ou le retardateur : rien ne tremble.', 'Oiseau blanc au soleil : assombris jusqu’à revoir les plumes.'], r: 'Ne vise jamais le Soleil avec une longue-vue ou des jumelles.' },
  { id: 'macro', n: 'Macro', g: 'macro', u: 'macro', m: [['Un objectif macro', 'macro'], ['Une petite lumière', '\\bled\\b|lumiere|lampe|lumineu'], ['Un réflecteur', 'reflecteur']], a: [
    ['Appareil photo', 'Un insecte ou une fleur', [['Macro', 'Automatique, jusqu’à 2 cm'], ['Netteté', 'Avance et recule doucement'], ['Déclencheur', 'Rafale'], ['Lumière', 'Baisse un peu si c’est trop clair']]],
    ['Reeflex', 'Si rien ne bouge', [['Mode', 'Focus Bracketing'], ['Support', 'Trépied obligatoire'], ['Vitesse', 'Aussi rapide que la lumière le permet']]],
    ['Appareil photo', 'Sujet clair sur fond sombre', [['Fond', 'À l’ombre, à 50 cm ou plus'], ['Lumière', 'Douce, de côté, sur le sujet seul'], ['Netteté', 'Doigt maintenu sur l’œil'], ['Exposition', 'Glisse vers le bas']]]],
    t: ['Choisis un seul sujet et prends dix images en changeant l’angle.', 'Attention à l’ombre de ton iPhone.', 'Agrandis chaque photo pour vérifier la netteté avant de partir.'], r: 'Ne touche pas un insecte ou une chenille que tu ne connais pas.' },
  { id: 'astro', n: 'Étoiles et Voie lactée', g: 'voielactee', u: 'voielactee', nuit: 1, m: [TREPIED, ['Une lampe rouge', 'frontale|lampe rouge|lampe torche'], CHIFFON, TELECO], a: [
    ['Appareil photo', 'Une photo du ciel', [['Mode Nuit', 'Max, jusqu’à 30 s'], ['Objectif', '1x'], ['Retardateur', '3 ou 10 s'], ['Flash', 'Coupé'], ['Netteté', 'Doigt maintenu sur une étoile brillante']]],
    ['ReeXpose', 'Des cercles d’étoiles', [['Mode', 'Light Trails'], ['Durée', '30 minutes à une heure'], ['Vers', 'Le nord'], ['Support', 'Trépied, sans rien toucher']]],
    ['ReeLapse', 'La nuit en accéléré', [['Support', 'Trépied'], ['Durée', 'Au moins 30 minutes'], ['Réglages', 'Verrouillés avant de lancer']]]],
    t: ['Laisse tes yeux s’habituer au noir une vingtaine de minutes.', 'Mets un arbre, un rocher ou une maison en bas de l’image.', 'Essuie souvent l’objectif : l’humidité voile vite.'], r: 'Vas-y à deux. Une tortue ou des traces fraîches : lampe éteinte, même rouge, et reste loin.' },
  { id: 'soleil', n: 'Lever ou coucher de soleil', g: 'paysage', u: 'paysage', m: [TREPIED, ['Un filtre CPL ou ND', 'cpl|polaris|\\bnd']], a: [
    ['Appareil photo', 'Pour commencer', [['Objectif', '1x'], ['Netteté', 'Touche le ciel près du soleil, puis AE/AF'], ['Lumière', 'Glisse un peu vers le bas'], ['Grille', 'Horizon droit, pas au milieu'], ['RAW', 'Pour les plus belles scènes']]],
    ['Reeflex', 'Ciel clair, sol sombre', [['Mode', 'Exposure Bracketing'], ['Support', 'Trépied'], ['Objectif', '1x']]]],
    t: ['Trouve un premier plan : rocher, barque, palmier.', 'Reste après le coucher : les couleurs montent souvent encore.', 'Retourne-toi : la lumière est parfois plus belle derrière toi.'], r: 'Ne regarde pas le Soleil en face, et surveille les vagues derrière toi.' },
  { id: 'file', n: 'Cascade et eau lisse', g: 'paysage', u: 'paysage', m: [TREPIED, ['Un filtre ND', '\\bnd\\b|variable'], CHIFFON], a: [
    ['ReeXpose', 'Avec un trépied', [['Mode', 'Motion Blur'], ['Pose', '5 à 10 secondes'], ['Objectif', '1x']]],
    ['ReeHeld', 'Sans trépied', [['Pose', '2 ou 3 secondes'], ['Position', 'Coudes contre toi']]],
    ['Appareil photo', 'Le plus simple', [['Live Photos', 'Activé'], ['Position', 'Ne bouge pas pendant 3 s'], ['Après', 'Dans Photos : Live Photo, puis Pose longue']]]],
    t: ['Préfère l’ombre ou un ciel couvert.', 'Garde un rocher bien net dans l’image.', 'Essuie les gouttes sur l’objectif entre deux photos.'], r: 'Rochers glissants. S’il pleut en amont ou si l’eau monte ou se trouble, quitte la rivière tout de suite.' },
  { id: 'eau', n: 'Sous l’eau', g: 'eau', u: 'eau', m: [['Le caisson étanche', 'caisson|etanche|dome'], ['Un filtre rouge', 'filtre.*rouge'], ['Une bouée visible', 'bouee']], a: [
    ['Appareil photo', 'À ouvrir avant l’eau', [['Objectif', '1x ou 0,5x'], ['Zoom', 'Aucun'], ['Déclencheur', 'Bouton de volume ou du caisson'], ['Vidéo', '4K, pour en tirer une photo']]]],
    t: ['Teste le caisson vide dans une bassine avant de partir.', 'Approche-toi : moins il y a d’eau, plus c’est net.', 'Garde le soleil dans le dos.'], r: 'Jamais seul dans l’eau. Garde au moins 5 m avec une tortue, sans la suivre.' },
  { id: 'portrait', n: 'Portrait', g: 'gens', u: 'portrait', m: [['Un réflecteur', 'reflecteur'], ['Une petite lumière', '\\bled\\b|lumiere|lampe|lumineu']], a: [
    ['Appareil photo', 'Tout le temps', [['Mode', 'Portrait'], ['Objectif', '3x avec du recul, 1x le soir'], ['Netteté', 'L’œil le plus proche'], ['Lumière', 'Règle-la sur la peau'], ['Hauteur', 'Celle des yeux']]]],
    t: ['Mets la personne à l’ombre, tournée vers la lumière.', 'Donne-lui quelque chose à faire.', 'Montre une image réussie : ça détend.'], r: 'Demande l’accord pour la photo, puis pour la publier. Pour un enfant, il faut celui des parents, par écrit.' },
  { id: 'fete', n: 'Carnaval et fête', g: 'gens', u: 'portrait', l: ['l-carnaval', 'l-carnaval-avant'], m: [['Une dragonne ou une attache', 'dragonne|cou magnetique|attache'], CHIFFON], a: [
    ['Appareil photo', 'Dans la rue', [['Objectif', '1x de près, 3x pour un visage'], ['Déclencheur', 'Rafale quand ça danse'], ['Netteté', 'Le visage'], ['Flash', 'Coupé']]],
    ['Tilt Shift', 'D’un balcon', [['Point de vue', 'D’en haut, avec de la distance'], ['Bande nette', 'Fine, sur un seul groupe'], ['Couleurs', 'Un peu montées']]],
    ['Blackmagic Camera', 'Un groupe et sa musique', [['Image', '4K, 25 images par seconde'], ['Obturateur', '1/50 s, avec un ND au soleil'], ['Son', 'Baisse le niveau devant les tambours']]]],
    t: ['Arrive tôt : les costumes se préparent, les gens ont le temps.', 'Un regard, un sourire, une question, puis la photo.', 'Suis un seul groupe au lieu de courir partout.'], r: 'iPhone attaché, peu de matériel, de l’eau. Gare-toi loin du centre.' },
  { id: 'murs', n: 'Street art et architecture', g: 'archi', u: 'archi', m: [['Un filtre CPL', 'cpl|polaris'], TREPIED], a: [
    ['Appareil photo', 'Tout le temps', [['Objectif', '1x, ou 3x de loin'], ['Position', 'iPhone bien vertical'], ['Grille et niveau', 'Activés'], ['Cadre', 'Laisse de la place autour']]],
    ['ReeXpose', 'Sans les passants', [['Mode', 'Motion Blur'], ['Pose', 'Une minute ou plus'], ['Support', 'Trépied']]]],
    t: ['Trois photos par mur : tout le mur, avec un passant, puis un détail.', 'Recule plutôt que de lever l’iPhone.', 'Une lumière de côté dessine les reliefs.'], r: 'Attention aux voitures quand tu recules.' },
  { id: 'film', n: 'Filmer', g: 'video', u: 'video', m: [['Un micro', '\\bmicros?\\b(?!.?sd)'], ['Une bonnette en fourrure', 'bonnette|fourrure'], ['Un filtre ND', '\\bnd\\b|variable'], TREPIED], a: [
    ['Blackmagic Camera', 'Pour tout garder fixe', [['Image', '4K, 25 images par seconde'], ['Obturateur', '1/50 s (180°)'], ['ISO', 'Le plus bas possible'], ['Couleur', '5600 K au soleil, 6500 K à l’ombre des nuages'], ['Plein soleil', 'ND, ou obturateur plus rapide'], ['Ensuite', 'Verrouille tout']]]],
    t: ['Des plans fixes de dix secondes : large, moyen, détail.', 'Vérifie que le son arrive avant de commencer.', 'Garde une minute d’ambiance sans parler.'], r: 'Demande avant d’enregistrer une voix.' },
  { id: 'son', n: 'Enregistrer des sons', g: 'son', u: 'son', m: [['Un micro', '\\bmicros?\\b(?!.?sd)'], ['Une bonnette en fourrure', 'bonnette|fourrure'], ['L’adaptateur Lightning', 'lightning'], ['Un casque', 'casque|ecouteur']], a: [
    ['Ton appli de son', 'Une appli qui enregistre en WAV', [['Format', 'WAV, 48 kHz, 24 bits'], ['Niveau', 'Pointes vers -12 dB, jamais 0'], ['Gain automatique', 'Coupé'], ['Réduction de bruit', 'Coupée'], ['iPhone', 'Mode Avion']]],
    ['Blackmagic Camera', 'Avec l’image', [['Micro', 'Choisis-le dans Audio'], ['Niveau', 'Jamais dans le rouge']]]],
    t: ['Dos au vent, micro près du sol.', 'Pose le micro au lieu de le tenir.', 'Une minute sans bouger, puis dis le lieu et la date.'], r: 'Demande avant d’enregistrer une conversation.' }
];
const typeDe = id => TERRAIN.find(t => t.id === id);
// Lever et coucher du soleil, calculés sur l'iPhone (à une ou deux minutes près). En minutes, heure de Martinique.
// or1, or2 : soleil à 6° de hauteur. bleu1, bleu2 : 6° sous l'horizon. az : direction du lever, en degrés depuis le nord.
const soleil = (d, [la, lo] = [14.62, -61.05]) => {
  const r = Math.PI / 180, T = (utc(d) / 864e5 + 2440587.5 + 16 / 24 - 2451545) / 36525, L = 280.46646 + 36000.76983 * T, M = (357.52911 + 35999.05029 * T) * r, e = .016708634, C = (1.914602 - .004817 * T) * Math.sin(M) + .019993 * Math.sin(2 * M);
  const l = (L + C - .00569) * r, o = 23.4393 * r, dec = Math.asin(Math.sin(o) * Math.sin(l)), y = Math.tan(o / 2) ** 2, L2 = L * r, eq = 4 / r * (y * Math.sin(2 * L2) - 2 * e * Math.sin(M) + 4 * e * y * Math.sin(M) * Math.cos(2 * L2) - .5 * y * y * Math.sin(4 * L2) - 1.25 * e * e * Math.sin(2 * M));
  const midi = 720 - 4 * lo - eq - 240, a = h => 4 * Math.acos((Math.cos(h * r) - Math.sin(la * r) * Math.sin(dec)) / (Math.cos(la * r) * Math.cos(dec))) / r;
  return { lever: midi - a(90.833), coucher: midi + a(90.833), noir: midi + a(108), aube: midi - a(108), or1: midi - a(84), or2: midi + a(84), bleu1: midi - a(96), bleu2: midi + a(96), az: Math.acos((Math.sin(dec) - Math.sin(la * r) * Math.cos(90.833 * r)) / (Math.cos(la * r) * Math.sin(90.833 * r))) / r }
};
const heure = m => { m = Math.round(m); return Math.floor(m / 60) + '\u00a0h\u00a0' + String(m % 60).padStart(2, '0') };

// Sortie en cours : ty type, ap appli choisie, on objets cochés, no notes, d jour prévu, o dernière ouverture, vu affichée, rouge écran rouge.
// Elle s'efface le lendemain à midi, sauf s'il y a des notes. Préparée avant une fête, elle prend la date de la fête.
let mode = null, veille = null;
const chargerMode = () => { try { const x = JSON.parse(localStorage.getItem(EKEY) || 'null'); if (x && typeDe(x.ty) && isDay(x.d) && (x.no || Date.now() < utc(x.d) + 40 * 36e5)) mode = { ty: x.ty, ap: Number(x.ap) || 0, on: ids(x.on), no: String(x.no || ''), d: x.d, o: Number(x.o) || 0, vu: !!x.vu, rouge: !!x.rouge, sac: x.sac !== false } } catch {} };
const gardeMode = () => keep(EKEY, mode);
const feteDe = t => (t.l || []).map(id => spots().find(x => x.id === id)).find(x => x && nextOf(x)?.[0] <= 3);
const kitDe = t => {
  const pris = new Set(), L = t.m.map(([n, re]) => { const i = re && items.find(i => i.l === 'sac' && !i.lent && !['sacs', 'appli', 'livre'].includes(i.c) && !pris.has(i.id) && new RegExp(re).test(norm(i.n))); if (i) pris.add(i.id); return { id: i?.id || 'k-' + slug(n), n: i ? i.n : n, s: i ? charge(i) ? 'À recharger avant de partir' : '' : re ? 'Si tu en as' : '', eq: i?.id } });
  return [{ id: 'k-iphone', n: 'Ton iPhone, bien chargé' }, ...L, ...pack.x.map(x => ({ id: x.id, n: x.n }))]
};
const sortieHome = () => {
  if (mode) return `<button class="partir" data-mode=""><b>Reprendre ma sortie</b><span>${esc(typeDe(mode.ty).n)}</span></button>`;
  const f = TERRAIN.map(t => [t, feteDe(t)]).find(x => x[1]);
  return `<button class="partir" data-mode="${f ? f[0].id : ''}"><b>Mode Sortie</b><span>${f ? esc(f[1].n) + ', ' + soonText(nextOf(f[1])[0]).toLowerCase() : 'Ton sac, l’appli et les réglages sur un seul écran'}</span></button>`
};
const infoSortie = t => {
  const f = feteDe(t), s = soleil(mode.d), L = [];
  if (f) L.push(`<b>${esc(f.n)}</b><br>${esc(f.qd)}${f.r ? ' ' + esc(f.r) : ''}`);
  if (t.id === 'soleil') L.push(`Lever à ${heure(s.lever)}, coucher à ${heure(s.coucher)}. Sois en place 30 minutes avant.`);
  else if (t.nuit) L.push(`Ce soir : ${lune(new Date(utc(mode.d) + 24 * 36e5)).t}. Nuit noire vers ${heure(s.noir)}.${COEUR[mode.d.slice(5, 7) - 1] ? ` Cœur de la Voie lactée ${COEUR[mode.d.slice(5, 7) - 1]}.` : ''}`);
  else if (!['eau', 'son'].includes(t.id)) L.push(`Coucher du soleil à ${heure(s.coucher)}.`);
  return L.map(x => `<p class="info">${x}</p>`).join('')
};
function drawMode() {
  const E = $('sortie'), y = E.scrollTop, t = mode && typeDe(mode.ty); E.classList.toggle('rouge', !!mode?.rouge);
  if (!t) {
    const F = TERRAIN.map(t => [t, feteDe(t)]), li = ([t, f]) => `<li><button data-type="${t.id}"><b>${esc(t.n)}</b>${f ? `<span>${esc(f.n)}, ${soonText(nextOf(f)[0]).toLowerCase()}</span>` : ''}</button></li>`;
    $('s-corps').innerHTML = `<div class="shead"><h2 id="stitre">Que vas-tu photographier ?</h2><button data-sfermer aria-label="Fermer">×</button></div><ul class="types">${[...F.filter(x => x[1]), ...F.filter(x => !x[1])].map(li).join('')}</ul>`; return
  }
  const a = t.a[mode.ap] || t.a[0], K = kitDe(t), n = K.filter(k => mode.on.includes(k.id)).length;
  $('s-corps').innerHTML = `<div class="shead"><h2 id="stitre">${esc(t.n)}</h2><button data-sfermer aria-label="Fermer, la sortie reste en cours">×</button></div>${avis ? `<p class="sdanger" style="margin-bottom:0">${avis}</p>` : ''}${infoSortie(t)}` +
    `<details class="ssac"${mode.sac ? ' open' : ''}><summary><h3>Mon sac</h3><span>${n} sur ${K.length}</span></summary><ul>${K.map(k => `<li><button class="pk" data-kit="${esc(k.id)}" aria-pressed="${mode.on.includes(k.id)}"><i class="ck"></i><span>${esc(k.n)}${k.s ? `<small>${k.s}</small>` : ''}</span></button></li>`).join('')}</ul></details>` +
    `<h3>L’appli à ouvrir</h3>${t.a.length > 1 ? `<div class="sapps">${t.a.map((x, i) => `<button data-sapp="${i}" aria-pressed="${x === a}"><b>${x[0]}</b><span>${x[1]}</span></button>`).join('')}</div>` : `<p class="seul"><b>${a[0]}</b></p>`}` +
    `<h3>Réglages de départ</h3><dl>${a[2].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><h3>À garder en tête</h3><ol>${t.t.map(x => `<li>${x}</li>`).join('')}</ol><p class="sdanger">${t.r}</p>` +
    `<label>Mes notes sur place<textarea id="s-no" rows="3" placeholder="Ce qui marche, ce que tu changes…">${esc(mode.no)}</textarea></label><button class="big" data-sfin>Terminer et noter la sortie</button>` +
    `<div class="soutils"><button data-srouge aria-pressed="${mode.rouge}">Écran rouge</button><button data-sveille aria-pressed="${!!veille}">Garder l’écran allumé</button><button data-sguide="${t.g}">Tout le guide</button><button data-schanger>Autre sujet</button><button data-sabandon>Quitter sans noter</button></div><p id="s-dit" role="status"></p>`;
  E.scrollTop = y
}
const lacher = () => { const v = veille; veille = null; v?.release?.().catch(() => {}) };
let avis = '';
const ouvrirMode = ty => {
  // Des notes prises sur place ne sont jamais effacées en changeant de sujet.
  if (ty && mode?.no.trim() && mode.ty !== ty) { avis = 'Tu as des notes ici : termine cette sortie avant d’en commencer une autre.'; ty = '' }
  if (ty && typeDe(ty) && mode?.ty !== ty) mode = { ty, ap: 0, on: [], no: '', d: [today(), nextOf(feteDe(typeDe(ty)) || {})?.[1] || ''].sort().at(-1), o: 0, vu: true, rouge: false, sac: true };
  if (mode) { mode.vu = true; mode.o = Date.now(); gardeMode() } drawMode(); if (!$('sortie').open) $('sortie').showModal(); $('sortie').scrollTop = 0; avis = ''
};
const fermerMode = () => { if (mode) { mode.vu = false; gardeMode() } lacher(); $('sortie').close(); if (tab === 'home') draw() };
// Appelé quand la sortie est vraiment enregistrée : avant, rien n'est perdu.
let aNoter = false;
const finMode = () => { if (aNoter) { mode = null; aNoter = false; try { localStorage.removeItem(EKEY) } catch {} } };
function initMode() {
  const E = $('sortie');
  E.addEventListener('cancel', e => { e.preventDefault(); fermerMode() });
  E.addEventListener('input', e => { if (e.target.id === 's-no') { mode.no = e.target.value; gardeMode() } });
  E.addEventListener('toggle', e => { if (mode && e.target.className === 'ssac') { mode.sac = e.target.open; gardeMode() } }, true);
  document.addEventListener('visibilitychange', async () => { if (veille && document.visibilityState === 'visible' && E.open) try { veille = await navigator.wakeLock.request('screen') } catch { veille = null; drawMode() } });
  E.addEventListener('click', async e => {
    const b = e.target.closest('button'), d = b?.dataset; if (!d) return;
    const refaire = s => { gardeMode(); drawMode(); E.querySelector(s)?.focus({ preventScroll: true }) };
    if ('sfermer' in d) fermerMode();
    else if (d.type) { mode = null; ouvrirMode(d.type) }
    else if (d.kit) { mode.on = mode.on.includes(d.kit) ? mode.on.filter(x => x !== d.kit) : [...mode.on, d.kit]; refaire(`[data-kit="${CSS.escape(d.kit)}"]`) }
    else if (d.sapp) { mode.ap = +d.sapp; refaire(`[data-sapp="${d.sapp}"]`) }
    else if ('srouge' in d) { mode.rouge = !mode.rouge; refaire('[data-srouge]') }
    else if ('sveille' in d) { let m = ''; if (veille) lacher(); else try { veille = await navigator.wakeLock.request('screen'); m = 'L’écran reste allumé. Il use plus de batterie.' } catch { m = 'Ton iPhone ne le permet pas ici. Règle plutôt Verrouillage automatique dans Réglages.' } refaire('[data-sveille]'); $('s-dit').textContent = m }
    else if (d.sguide) { fermerMode(); go('guide'); genre = d.sguide; draw() }
    else if ('schanger' in d || 'sabandon' in d) {
      if (mode.no.trim() && !b.dataset.sur) { b.dataset.sur = '1'; b.textContent = 'Effacer mes notes ?'; return }
      mode = null; lacher(); try { localStorage.removeItem(EKEY) } catch {} if ('schanger' in d) { drawMode(); E.scrollTop = 0 } else { E.close(); draw() }
    } else if ('sfin' in d) {
      const t = typeDe(mode.ty), K = kitDe(t), j = [mode.d, today()].sort()[0], f = spots().find(x => t.l?.includes(x.id) && x.dt?.some(([a, b]) => a <= j && j <= b)); fermerMode(); aNoter = true;
      openOut('', { d: j, n: f ? f.n : t.n, c: f && COMMUNES.includes(f.c) ? f.c : '', g: [t.u], m: mode.no.trim(), eq: K.filter(k => k.eq && mode.on.includes(k.id)).map(k => k.eq), ar: f ? [f.id] : [] })
    }
  });
  $('out').addEventListener('close', () => { aNoter = false })
}
