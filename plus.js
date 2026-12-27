// Recherche dans toute l'appli, Autour de moi, images à faire, réglages réussis, idée du jour et entretien.
// Chargé avant le code d'index.html : tout ce qui touche à la page est dans des fonctions, appelées plus tard.

// Centre des communes (GeoNames ; contours de l'IGN simplifiés pour celles qui n'y sont pas). Sert aux fiches sans position exacte.
const CENTRES = {
  'ajoupa-bouillon': [14.8209, -61.1175], 'basse-pointe': [14.8694, -61.1152], 'bellefontaine': [14.6758, -61.1468], 'case-pilote': [14.6585, -61.1253],
  'ducos': [14.5753, -60.9745], 'fonds-saint-denis': [14.7265, -61.1151], 'fort-de-france': [14.6037, -61.0742], 'grand-riviere': [14.8492, -61.1792],
  'gros-morne': [14.7, -61], 'la-trinite': [14.7381, -60.9632], 'le-carbet': [14.7109, -61.1646], 'le-diamant': [14.4801, -61.0254],
  'le-francois': [14.6151, -60.9031], 'le-lamentin': [14.6134, -60.9996], 'le-lorrain': [14.8326, -61.0555], 'le-marigot': [14.7807, -61.0512],
  'le-marin': [14.4716, -60.8699], 'le-morne-rouge': [14.7761, -61.1356], 'le-morne-vert': [14.7038, -61.1353], 'le-precheur': [14.8207, -61.2039],
  'le-robert': [14.6775, -60.9423], 'le-vauclin': [14.5454, -60.8383], 'les-anses-d-arlet': [14.4989, -61.0723], 'les-trois-ilets': [14.5391, -61.0335],
  'macouba': [14.8555, -61.1515], 'riviere-pilote': [14.4874, -60.9026], 'riviere-salee': [14.5259, -60.9648], 'saint-esprit': [14.55, -60.9333],
  'saint-joseph': [14.671, -61.0391], 'saint-pierre': [14.7431, -61.1754], 'sainte-anne': [14.4345, -60.8808], 'sainte-luce': [14.4685, -60.9214],
  'sainte-marie': [14.7835, -60.9923], 'schoelcher': [14.646, -61.1002]
};
// Lieux dont la position a été trouvée, et repères plus proches que le centre de la commune.
const EXACTS = { 'l-cap110': [14.4643, -61.0464], 'l-dubuc': [14.7682, -60.8901] };
const REPERES = { 'l-balata': [14.6642, -61.0876], 'l-larcher': [14.4686, -61.0471], 'l-caravelle': [14.7682, -60.8901] };

// Entretien proposé au départ. ev : jours entre deux fois, -1 après chaque sortie sous l'eau, 0 sans rythme. Conseils : guide Protéger.
const SOINS = [
  { id: 's-batteries', n: 'Recharger les batteries', ev: 30, m: 'Micros, lumières, batterie externe. Pour les laisser longtemps, garde-les à moitié pleines et au frais.' },
  { id: 's-rincer', n: 'Rincer le matériel de mer', ev: -1, m: 'Caisson, perche, trépied et vis à l’eau douce, puis séchage à l’ombre.' },
  { id: 's-joints', n: 'Vérifier les joints du caisson', ev: -1, m: 'Propres, sans sable, cheveu ni fissure. Fais ensuite un essai sans l’iPhone, avec un mouchoir en papier dedans.' },
  { id: 's-verres', n: 'Nettoyer objectifs et filtres', ev: 30, m: 'Poire soufflante, pinceau doux, puis microfibre propre.' },
  { id: 's-gel', n: 'Contrôler l’humidité de la boîte', ev: 30, m: 'Moins de 70 % sur l’hygromètre. Change ou régénère les sachets de gel de silice, selon leur notice.' },
  { id: 's-servir', n: 'Faire servir les objectifs rangés', ev: 60, m: 'Sors-les, regarde s’il y a des traces ou des champignons, et prends quelques photos avec.' },
  { id: 's-vis', n: 'Contrôler trépied, pinces et vis', ev: 90, m: 'Resserre ce qui bouge, enlève le sable et vérifie que rien ne rouille.' },
  { id: 's-copie', n: 'Copier mes photos à deux endroits', ev: 30, m: 'Avant de libérer de la place sur l’iPhone. Fais aussi la sauvegarde de l’appli.' }
];
const RYTHMES = [[-1, 'Après chaque sortie sous l’eau'], [7, 'Toutes les semaines'], [15, 'Tous les 15 jours'], [30, 'Tous les mois'], [60, 'Tous les 2 mois'], [90, 'Tous les 3 mois'], [180, 'Tous les 6 mois'], [365, 'Tous les ans'], [0, 'Sans rythme']];
const OBJECTIFS = ['0,5x', '1x', '2x', '3x', 'Macro', 'Longue-vue', 'Objectif ajouté'];

// notes : images à faire (todo), réglages réussis (regl) et entretien (soin). Pour SOINS, seule la version notée ou modifiée est gardée.
let notes = [];
const cleanNotes = a => (Array.isArray(a) ? a : []).filter(x => x && x.id && ['todo', 'regl', 'soin', 'prog', 'expo'].includes(x.k) && (x.n || x.del)).map(x => ({
  id: String(x.id), k: x.k, n: String(x.n || ''), l: String(x.l || ''), mo: ids(x.mo).map(Number).filter(m => m >= 1 && m <= 12), g: x.g ? usage(x.g) : '', app: String(x.app || ''),
  ob: ids(x.ob), s: String(x.s || ''), d: isDay(x.d), v: x.v ? 1 : 0, ev: Number(x.ev) || 0, m: String(x.m || ''), pics: cleanPics(x.pics), t: Number(x.t) || 0, ...(x.k === 'prog' ? { du: isDay(x.du), st: x.st === 'passe' ? 'passe' : '' } : {}), ...(x.del ? { del: 1 } : {}) }));
const setNotes = (n, msg) => commit(items, msg, tips, obs, art, jeux, prets, sorties, n);
const notesDe = k => notes.filter(x => x.k === k && !x.del);
const soins = () => { const m = new Map(notes.map(x => [x.id, x])); return [...SOINS.map(x => m.get(x.id) || { ...x, k: 'soin', pics: [], d: '', t: 0 }), ...notes.filter(x => x.k === 'soin' && !SOINS.some(s => s.id === x.id))].filter(x => !x.del) };
const plusTard = (d, n) => new Date(utc(d) + n * 864e5).toISOString().slice(0, 10);
const derniereMer = () => sorties.filter(x => x.g.includes('eau') && x.d && x.d <= today()).map(x => x.d).sort().at(-1) || '';
// [à faire maintenant, texte]
const etatSoin = x => {
  if (x.ev === -1) { const s = derniereMer(); return s && (!x.d || x.d < s) ? [1, 'À faire depuis ta sortie du ' + day(s)] : [0, x.d ? 'Fait le ' + day(x.d) : 'Après chaque sortie sous l’eau'] }
  const r = RYTHMES.find(r => r[0] === x.ev)?.[1] || `Tous les ${x.ev} jours`;
  if (!x.d) return [0, (x.ev ? r + ', p' : 'P') + 'as encore noté'];
  if (!x.ev) return [0, 'Fait le ' + day(x.d)];
  const n = plusTard(x.d, x.ev); return n <= today() ? [1, 'À refaire, fait le ' + day(x.d)] : [0, 'Fait le ' + day(x.d) + ', à refaire le ' + day(n)]
};

/* Programme de reprise. Une semaine non faite n'est jamais « en retard » : elle reste disponible quand on veut. */
const semaines = () => { const m = new Map(notes.map(x => [x.id, x])); return PROGRAMME.map((p, i) => { const o = m.get(p.id); return { ...p, k: 'prog', no: i + 1, nt: o, v: o?.v || 0, d: o?.d || '', st: o?.st || '', du: o?.du || plusTard(DEBUT, i * 7), pics: o?.pics || [], b: o?.m || '' } }) };
const finProg = x => { const f = plusTard(x.du, 6); return x.fin > f ? x.fin : f };
const MODE_DE = { w1: 'feux', w2: 'astro', w3: 'macro', w4: 'oiseaux', w5: 'murs', w6: 'fete', w7: 'film' };
const etapeDe = x => { const t = today(); return x.v ? 'fait' : x.st === 'passe' ? 'libre' : t < x.du ? 'apres' : t > finProg(x) ? 'libre' : 'ici' };
const sansAn = d => day(d).replace(/ \d{4}$/, '');
const quandProg = x => ({ fait: 'Faite' + (x.d ? ' le ' + sansAn(x.d) : ''), libre: 'Quand tu veux', ici: 'Cette semaine, jusqu’au ' + sansAn(finProg(x)), apres: `Du ${sansAn(x.du)} au ${sansAn(finProg(x))}` })[etapeDe(x)];
const majProg = (id, f, msg) => { const x = semaines().find(s => s.id === id), y = scrollY; setNotes(putIn(notes, cleanNotes([{ ...(x.nt || { id, k: 'prog', n: x.n, du: x.du }), ...f(x), t: Date.now() }])[0]), msg); scrollTo(0, y) };
const materielDe = x => x.m.map(([n, re]) => items.find(i => i.l === 'sac' && !i.lent && i.c !== 'sacs' && new RegExp(re).test(norm(i.n)))?.n || n + ', si tu en as');
const carteProg = (x, on) => {
  const e = etapeDe(x), d = games().find(g => g.id === x.f), l = x.l && spots().find(s => s.id === x.l), mat = materielDe(x);
  return `<details class="cal" ${pli('w-' + x.id, on)}><summary>${thumb(x) ? tile(x, x.n) : `<i class="noimg num" aria-hidden="true">${x.no}</i>`}<span>${esc(x.n)}<small>${esc(quandProg(x))}</small></span></summary><div class="in"><p><b>La technique</b><br>${esc(x.t)}</p><p><b>La sortie</b><br>${esc(x.a && (e === 'libre' || x.fin && today() > x.fin) ? x.a : x.o)}</p>${x.b ? `<p><b>Mon bilan</b><br>${esc(x.b)}</p>` : ''}<ul class="ideas">${x.e.map(t => `<li>${esc(t)}</li>`).join('')}</ul><p><b>À emporter</b><br>${esc(['Ton iPhone', ...mat].join(', '))}.</p>${d ? `<p><b>Le défi, si tu as envie</b><br>${esc(d.n)}</p>` : ''}${e === 'fait' ? '' : x.fx ? `<p class="soft">${esc(x.fx)} Tu peux passer la semaine et faire ceci plus tard : ${esc(x.a.replace(/^./, c => c.toLowerCase()))}</p>` : ''}` +
    `<div class="acts" style="padding:0"><button class="buy" data-note="${x.id}">${e === 'fait' ? 'Mon bilan' : 'C’est fait'}</button>${MODE_DE[x.id] && e !== 'fait' ? `<button data-mode="${MODE_DE[x.id]}">Mode Sortie</button>` : ''}<button data-guide="${x.g}">Guide ${esc(gname(x.g))}</button><button data-sacpour="${x.u}">Préparer mon sac</button>${d ? `<button data-defi="${d.id}">Voir le défi</button>` : ''}${l ? `<button data-art="${l.id}">${esc(l.n)}</button>` : ''}${x.pres ? '<button data-go="pres">Autour de moi</button>' : ''}${e === 'ici' || e === 'apres' ? `${x.fx ? '' : `<button data-decale="${x.id}">Décaler</button>`}<button data-passe="${x.id}">Passer</button>` : ''}${x.st === 'passe' && !x.v ? `<button data-reprend="${x.id}">Remettre à sa date</button>` : ''}</div></div></details>`
};
function viewProg() {
  const S = semaines(), de = e => S.filter(x => etapeDe(x) === e).sort((a, b) => a.du.localeCompare(b.du)), faites = de('fait'), bloc = (t, r, on, s) => r.length ? `<h2>${t}</h2>${s ? `<p class="lead">${s}</p>` : ''}${r.map(x => carteProg(x, on)).join('')}` : '';
  return `<p class="lead">Huit semaines, une petite sortie et une seule technique à la fois. Passe ou décale ce que tu veux : rien n’est jamais en retard.</p><div class="stat"><div><b>${faites.length === 8 ? 'Programme terminé, bravo !' : 'Semaines faites'}</b><span>${faites.length} sur 8</span></div><div class="gauge"><i style="width:${faites.length / 8 * 100}%"></i></div></div>` +
    bloc('En ce moment', de('ici'), true) + bloc(de('ici').length || faites.length ? 'Ensuite' : 'Bientôt', de('apres'), false) + bloc('Quand tu veux', de('libre'), false, 'Sans date : fais-les le jour où tu en as envie.') + bloc('Faites', faites, false)
}

/* Pages de l'accueil */
const outilsHome = () => {
  const q = $('q').value.trim(), n = { carnet: sorties.length, todo: notesDe('todo').length, regl: notesDe('regl').length }[tab] || 0;
  document.querySelector('.tools').hidden = !(tab === 'home' || n > 4 || q)
};
const motsDe = q => norm(q).split(/\s+/).filter(Boolean).map(w => new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
const colle = (re, ...t) => { const s = norm(t.flat().filter(Boolean).join(' ')); return re.every(r => r.test(s)) };
const vide = (h, t, b, k) => `<div class="empty"><h2>${h}</h2><p>${t}</p>${b ? `<button class="big" data-neuf="${k}">${b}</button>` : ''}</div>`;
const ligneNote = x => row(`data-note="${esc(x.id)}"`, thumb(x) ? tile(x, x.n) : poster(x.k), x.n, sousNote(x).map(t => `<span>${esc(t)}</span>`).join(''));
const moisDits = m => m.length > 6 ? m.length + ' mois possibles' : m.map(i => MOIS[i - 1]).join(', ').replace(/^./, c => c.toUpperCase());
const sousNote = x => x.k === 'todo' ? [x.l, x.v ? 'Réalisée' + (x.d ? ' le ' + day(x.d) : '') : x.mo.length ? moisDits(x.mo) : ''].filter(Boolean)
  : x.k === 'regl' ? [[x.app, ...x.ob].filter(Boolean).join(', '), x.s.split('\n')[0]].filter(Boolean) : [etatSoin(x)[1]];
function viewTodo() {
  const re = motsDe($('q').value), all = notesDe('todo'), seen = all.filter(x => colle(re, x.n, x.l, x.m, x.g && gname(x.g), x.mo.map(m => MOIS[m - 1]))), now = new Date().getMonth() + 1;
  if (!all.length) return vide('L’image dont tu rêves', 'Note ici les photos que tu veux faire un jour : une yole au soleil levant, un colibri en vol… Avec le lieu et la bonne période, l’appli te les rappelle le bon mois.', 'Noter une image à faire', 'todo');
  if (!seen.length) return vide('Rien ici', 'Aucune image ne correspond.');
  return [['Possibles ce mois-ci', x => !x.v && x.mo.includes(now)], ['Quand tu veux', x => !x.v && !x.mo.length], ['Plus tard dans l’année', x => !x.v && x.mo.length && !x.mo.includes(now)], ['Réalisées', x => x.v]]
    .map(([t, f]) => { const r = seen.filter(f).sort((a, b) => b.t - a.t); return r.length ? groupe(t, r, `<ul>${r.map(ligneNote).join('')}</ul>`, seen) : '' }).join('')
}
function viewRegl() {
  const re = motsDe($('q').value), all = notesDe('regl'), seen = all.filter(x => colle(re, x.n, x.l, x.m, x.s, x.app, x.ob, x.g && gname(x.g)));
  if (!all.length) return vide('Une photo réussie ?', 'Garde ses réglages : l’appli utilisée, l’objectif, l’ISO, la vitesse, le filtre. Tu les retrouveras la prochaine fois au même endroit.', 'Noter mes réglages', 'regl');
  if (!seen.length) return vide('Rien ici', 'Aucun réglage ne correspond.');
  return [...new Set([...GENRES.map(g => g[0]), ...own(), ''])].map(k => { const r = seen.filter(x => x.g === k).sort((a, b) => b.d.localeCompare(a.d)); return r.length ? groupe(k ? gname(k) : 'Autres', r, `<ul>${r.map(ligneNote).join('')}</ul>`, seen) : '' }).join('')
}
function viewSoin() {
  const all = soins(), li = x => `<li><div class="row"><button class="item" data-note="${esc(x.id)}"><b>${esc(x.n)}</b><span${etatSoin(x)[0] ? ' class="hotx"' : ''}>${esc(etatSoin(x)[1])}</span></button><button class="fait" data-fait="${esc(x.id)}" aria-label="Fait aujourd’hui : ${esc(x.n)}">Fait</button></div></li>`;
  const A = all.filter(x => etatSoin(x)[0]), B = all.filter(x => !etatSoin(x)[0] && x.d), C = all.filter(x => !etatSoin(x)[0] && !x.d);
  return (A.length ? `<h2>À faire maintenant</h2><ul>${A.map(li).join('')}</ul>` : '') + (C.length ? `<h2>Pas encore noté</h2><p class="lead">Touche « Fait » la première fois : l’appli compte ensuite toute seule. Le rythme se change sur chaque fiche.</p><ul>${C.map(li).join('')}</ul>` : '') + (B.length ? `<h2>À jour</h2><ul>${B.map(li).join('')}</ul>` : '')
}

/* Recherche dans toute l'appli, depuis l'Accueil */
let deplie = new Set();
function chercher(q) {
  const re = motsDe(q), T = [];
  const add = (id, titre, list, html) => {
    const r = list.filter(x => colle(re, x.t, x.x)).sort((a, b) => colle(re, b.t) - colle(re, a.t)); if (!r.length) return;
    const max = deplie.has(id) ? 200 : 4; T.push([r.filter(x => colle(re, x.t)).length ? 1 : 0, `<h2>${titre}</h2>${html(r.slice(0, max))}${r.length > max ? `<button class="plus" data-deplie="${id}">Voir les ${r.length}</button>` : ''}`])
  }, ul = f => r => `<ul>${r.map(x => f(x.o)).join('')}</ul>`;
  add('note', 'Mes notes', [...notesDe('todo'), ...notesDe('regl'), ...soins()].map(o => ({ o, t: o.n, x: [o.l, o.m, o.s, o.app, ...(o.ob || []), o.g && gname(o.g)] })), ul(ligneNote));
  add('prog', 'Programme', semaines().map(o => ({ o, t: o.n, x: [o.t, o.o, o.b, ...o.e] })), ul(o => row('data-go="prog"', poster('prog'), o.n, `<span>${esc(quandProg(o))}</span>`)));
  add('mat', 'Matériel', items.map(o => ({ o, t: o.n, x: [o.m, o.lent?.w, ...o.g.map(gname)] })), ul(o => row(`data-objet="${esc(o.id)}"`, tile(o, o.n), o.n, `<span>${{ sac: 'Mon matériel', envie: 'Envies', cours: 'Formations', inspi: 'Inspirations' }[o.l]}${o.lent ? ', prêté à ' + esc(o.lent.w) : ''}</span>`)));
  add('tip', 'Astuces', guide().map(o => ({ o, t: o.s, x: [o.r, o.i, gname(o.g), ASTUCES.find(a => a.id === o.id)?.k] })), r => r.map(({ o }) => `<details class="cal"><summary><span>${esc(o.s)}<small>${esc(gname(o.g))}</small></span></summary><div class="tip">${o.r.split('\n').filter(l => l.trim()).map(l => `<p>${esc(l)}</p>`).join('')}<div class="acts" style="padding:0"><button data-guide="${esc(o.g)}">Ouvrir le guide ${esc(gname(o.g))}</button></div></div></details>`).join(''));
  add('sp', 'Faune et flore', wild().map(o => ({ o, t: [o.n, o.k].join(' '), x: [o.s, o.d, o.o?.m] })), ul(o => row(`data-sp="${esc(o.id)}"`, o.own ? tile(o.o, o.n) : `<img src="${pic(o.id)}" alt="" width="64" height="64" loading="lazy">`, o.n, `<span>${esc(GROUPS.find(g => g[0] === o.g)?.[1] || '')}${o.o?.v ? ', déjà vue' : ''}</span>`)));
  add('lieu', 'Lieux et fêtes', spots().map(o => ({ o, t: o.n || '', x: [o.c, o.ad, o.qd, o.d, o.i, o.o?.m] })), ul(o => row(`data-art="${esc(o.id)}"`, thumb(o.o) ? tile(o.o, o.n) : face(SORTES.find(g => g[0] === o.z)[2], '0 64 80 80'), o.n || 'Sans nom', `<span>${esc(place(o))}</span>`)));
  add('rue', 'Street art', walls().map(o => ({ o, t: [o.n, o.n2, o.a].join(' '), x: [o.c, o.ad, o.q, o.fe, o.d, o.o?.m] })), ul(o => row(`data-art="${esc(o.id)}"`, thumb(o.o) ? tile(o.o, 'S') : face((ZONES.find(z => z[0] === o.z) || ELSE)[2], '0 40 80 80'), o.n || 'Sans titre connu', `<span>${esc([o.a, place(o)].filter(Boolean).join(', '))}</span>`)));
  add('expo', 'Expositions', toutesExpos().map(o => ({ o, t: [o.n, o.a].join(' '), x: [o.li, o.c, o.d, 'exposition', o.o?.m] })), ul(o => row(`data-expo="${esc(o.id)}"`, carreExpo(o), o.n, `<span>${esc(quandExpo(o))}</span>`)));
  for (const [k, t] of [['sorties', 'Randos et sorties'], ['groupes', 'Groupes photo'], ['ateliers', 'Ateliers et cours'], ['concours', 'Concours photo']]) add(k, t, (expos?.[k] || []).map(o => ({ o, t: o.n, x: [o.g, o.c, o.d, o.li, o.th, o.co, o.org, t] })), ul(o => row(`data-expo="${esc(o.id)}"`, carreAg[k](o), o.n, `<span>${esc(quandAg[k](o))}</span>`)));
  add('cal', 'Calendrier', CALENDRIER.map(o => ({ o, t: o.n, x: [o.d] })), ul(o => row(`data-cal="${o.id}"`, calPic(o), o.n, `<span>${o.m.length === 12 ? 'Toute l’année' : esc(moisDits(o.m))}</span>`)));
  add('defi', 'Défis', games().map(o => ({ o, t: o.n, x: [o.d, ...o.i, o.o?.m] })), ul(o => row(`data-defi="${esc(o.id)}"`, face(paint(o), '0 25 80 60'), o.n, `<span>${{ afaire: 'À faire', encours: 'En cours', fini: 'Réussi' }[step(o)]}</span>`)));
  add('out', 'Mon carnet', lastOuts().map(o => ({ o, t: outName(o), x: [o.c, o.m, o.a, ...o.w] })), ul(o => row(`data-out="${esc(o.id)}"`, thumb(o) ? tile(o, 'S') : poster('carnet'), outName(o), outSub(o))));
  // Les rubriques où le mot est dans un titre passent devant.
  return T.sort((a, b) => b[0] - a[0]).map(x => x[1]).join('') || vide('Rien trouvé', 'Essaie un seul mot, ou un mot plus court.')
}

/* Autour de moi : la position reste dans la page, elle n'est ni gardée ni envoyée. */
let ici = null, iciMsg = '', depuis = '', loin = 10, loin2 = 10;
const slug = s => norm(s).replace(/[^a-z]+/g, '-');
const metres = ([a, b], [c, d]) => { const r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r; return Math.hypot(x, y) * 6371000 };
const dit = m => m < 1000 ? Math.max(10, Math.round(m / 10) * 10) + ' m' : (m / 1000).toFixed(m < 1e4 ? 1 : 0).replace('.', ',') + ' km';
const locate = () => {
  iciMsg = 'Recherche de ta position…'; ici = null; const fin = m => { iciMsg = m; if (tab === 'pres') draw() };
  if (!navigator.geolocation) return fin('Position indisponible sur cet appareil.');
  navigator.geolocation.getCurrentPosition(p => { ici = [p.coords.latitude, p.coords.longitude]; loin = loin2 = 10; fin(p.coords.accuracy > 300 ? `Position à ${dit(p.coords.accuracy)} près.` : '') },
    e => fin(e.code === 1 ? 'Position refusée. Autorise-la dans les réglages de l’iPhone, ou choisis une commune.' : 'Position introuvable. Réessaie à ciel ouvert, ou choisis une commune.'), { enableHighAccuracy: true, timeout: 20000, maximumAge: 30000 })
};
const position = x => { const e = x.ll || EXACTS[x.id]; if (e) return [e, 1]; const moy = !x.k && ['c', 'd'].includes(x.z) && OEUVRES.filter(o => o.z === x.z && o.ll); if (moy?.length) return [[0, 1].map(i => moy.reduce((s, o) => s + o.ll[i], 0) / moy.length), 0]; const c = REPERES[x.id] || x.c && CENTRES[slug(x.c)]; return c ? [c, 0] : null };
function drawPres() {
  document.querySelector('.tools').hidden = false; $('sum').hidden = true; $('fcat').hidden = false;
  const v = $('fcat').value, re = motsDe($('q').value), org = depuis ? CENTRES[slug(depuis)] : ici;
  const all = [...walls().filter(x => x.et !== 'd'), ...spots().filter(x => x.z !== 'f' || (nextOf(x)?.[0] ?? 99) <= 7), ...toutesExpos().filter(x => etatExpo(x) === 'cours').map(x => ({ ...x, k: 'x', ad: x.li }))].filter(x => (v !== 'rue' || !x.k) && (v !== 'expo' || x.k === 'x') && (v !== 'lieu' || x.k === 'l') && (v !== 'avoir' || !x.o?.v) && colle(re, x.n, x.n2, x.a, x.c, x.ad, x.q, x.d));
  const from = `<label class="quoi">Partir de<select id="depuis"><option value="">Ma position</option>${COMMUNES.map(c => `<option${c === depuis ? ' selected' : ''}>${c}</option>`).join('')}</select></label>`;
  const etatPos = depuis ? '' : `<div class="ou"><p role="status">${esc(iciMsg || 'Position trouvée. Elle reste sur ton iPhone.')}</p><button data-locate>Actualiser</button></div>`;
  if (!org) { $('list').innerHTML = from + etatPos; return }
  const L = all.map(x => { const p = position(x); return p && { x, m: metres(org, p[0]), sur: p[1] } }).filter(Boolean).sort((a, b) => a.m - b.m), A = L.filter(l => l.sur), B = L.filter(l => !l.sur);
  const li = ({ x, m, sur }) => row(`data-${x.k === 'x' ? 'expo' : 'art'}="${esc(x.id)}"`, x.k === 'x' ? carreExpo(x) : thumb(x.o) ? tile(x.o, x.n || 'S') : x.k === 'l' ? face(SORTES.find(g => g[0] === x.z)[2], '0 64 80 80') : face((ZONES.find(z => z[0] === x.z) || ELSE)[2], '0 40 80 80'), x.n || (x.a ? 'Sans titre, ' + x.a : 'Sans titre connu'),
    `<span><strong>${sur ? dit(m) : m < 2000 ? 'Moins de 2 km' : 'Environ ' + dit(m)}</strong>${x.o?.v ? ', déjà vu' + (x.k === 'l' ? '' : 'e') : ''}</span><span>${esc(place(x))}</span>${etat(x) ? `<span class="hotx">${etat(x)}</span>` : ''}`);
  $('list').innerHTML = from + etatPos + (L.length && L[0].m > 6e4 ? '<p class="lead">Tu es loin de la Martinique : choisis une commune pour préparer ta visite.</p>' : '') +
    (A.length ? `<h2>Le plus près</h2><ul>${A.slice(0, loin).map(li).join('')}</ul>${A.length > loin ? '<button class="plus" data-loin="1">Voir 10 de plus</button>' : ''}` : '') +
    (B.length ? `<details class="grp" ${pli('approx', !A.length)}><summary><h2>Position approximative</h2><span>${B.length}</span></summary><p class="lead">On connaît seulement la commune ou le quartier de ces fiches. La distance est donc une idée, pas un trajet. Sur place, « Noter ma position actuelle » dans la fiche les fera passer dans la liste du haut.</p><ul>${B.slice(0, loin2).map(li).join('')}</ul>${B.length > loin2 ? '<button class="plus" data-loin="2">Voir 10 de plus</button>' : ''}</details>` : '') +
    (L.length ? '<p class="soft">Distances à vol d’oiseau. Par la route, c’est souvent bien plus long.</p>' : '<div class="empty"><h2>Rien ici</h2><p>Aucune fiche ne correspond.</p></div>')
}

/* Idée du jour : la date choisit, sans internet. */
let ideeN = 0, ideeOn = false;
const jourNo = () => Math.floor(utc(today()) / 864e5);
// Jours depuis la nouvelle lune la plus proche (négatif : avant), et phase en toutes lettres.
const lune = (now = new Date(utc(today()) + 24 * 36e5)) => {
  let k = Math.floor((now - Date.UTC(2000, 0, 6)) / 864e5 / 29.530588861) - 1; while (+newMoon(k + 1) <= now) k++;
  const a = (now - newMoon(k)) / 864e5, L = (newMoon(k + 1) - newMoon(k)) / 864e5;
  return { noire: Math.min(a, L - a), pleine: Math.abs(a - L / 2), t: Math.min(a, L - a) < 1.5 ? 'nouvelle lune' : Math.abs(a - L / 2) < 1.2 ? 'pleine lune' : a < L / 2 ? 'lune croissante' : 'lune décroissante' }
};
const DEFI_DE = { archi: 'a', voielactee: 'e', animaux: 'n', macro: 'n', eau: 'n', paysage: 'l', portrait: 'm' };
function idee(n) {
  const m = new Date().getMonth() + 1, j = jourNo(), S = [], lu = lune(), de = (a, k) => a[((k % a.length) + a.length) % a.length];
  for (const x of spots()) { const d = nextOf(x); if (d && d[0] <= 1 && d[2] === d[1]) S.push({ n: x.n, w: (d[0] ? 'C’est demain. ' : 'C’est aujourd’hui. ') + (x.qd || ''), i: x.i, img: face(SORTES[0][2], '0 64 80 80'), g: x.g === 'feux' ? 'paysage' : 'portrait', gd: x.g || 'gens', a: `data-art="${x.id}"` }) }
  if (lu.noire < 1.5) S.push({ n: COEUR[m - 1] ? 'La Voie lactée' : 'Un ciel plein d’étoiles', w: 'La lune ne gêne pas cette nuit.', i: COEUR[m - 1] ? `Le cœur se voit ${COEUR[m - 1]}, vers le sud. Loin des lampes, sur trépied.` : 'Loin des lampes, sur trépied, avec le mode Nuit au maximum. Cherche Orion.', img: face(GENRES.find(g => g[0] === 'voielactee')[2]), g: 'voielactee', gd: 'voielactee' });
  if (lu.pleine < 1.2) S.push({ n: 'Le lever de la pleine lune', w: 'Elle se lève à peu près au coucher du soleil, vers l’est.', i: 'Place un phare, un arbre ou une yole devant. PhotoPills te donne l’heure et la direction exactes.', img: face(GENRES.find(g => g[0] === 'voielactee')[2]), g: 'paysage', gd: 'paysage' });
  if (n < S.length) return S[n];
  const i = j + n - S.length, tour = Math.floor(i / 3), voir = l => { const r = l.filter(x => !x.o?.v); return r.length ? r : l };
  const P = [
    () => { const l = voir(spots().filter(x => x.z !== 'f' && !x.own && (!x.mo.length || x.mo.includes(m)))), x = l.length && de(l, tour * 5); return x && { n: x.n, w: place(x), i: x.i, img: face(SORTES.find(g => g[0] === x.z)[2], '0 64 80 80'), g: { m: 'archi', a: 'archi', v: 'portrait' }[x.z] || 'paysage', gd: { v: 'gens', m: 'archi', a: 'archi' }[x.z] || 'paysage', a: `data-art="${x.id}"` } },
    () => { const l = CALENDRIER.filter(x => x.m.includes(m) && x.e.length), x = l.length && de(l, tour * 3), e = x && ESPECES.find(s => s.id === x.e[0]), g = 'tf'.includes(e?.g) ? 'macro' : e?.g === 'm' ? 'eau' : 'animaux'; return x && { n: x.n, w: x.m.length === 12 ? 'Possible toute l’année.' : 'C’est la saison.', i: x.d, r: x.r, img: calPic(x), g, gd: g, a: `data-cal="${x.id}"` } },
    () => { const l = voir(walls().filter(x => x.et !== 'd' && !x.own)), x = l.length && de(l, tour * 11); return x && { n: x.n || 'Une fresque' + (x.a ? ' de ' + x.a : ''), w: [x.n && (x.a ? 'Fresque de ' + x.a : 'Fresque'), place(x)].filter(Boolean).join(', '), i: 'Photographie-la de face, puis avec une personne qui passe, puis un seul détail.', img: face((ZONES.find(z => z[0] === x.z) || ELSE)[2], '0 40 80 80'), g: 'archi', gd: 'cadrage', a: `data-art="${x.id}"` } }
  ];
  return P[i % 3]() || P[0]() || P[2]()
}
const blocIdee = () => {
  const x = idee(ideeN); if (!x) return '';
  const live = games().find(g => step(g) === 'encours'), G = games().filter(g => step(g) === 'afaire'), K = G.filter(g => g.g === DEFI_DE[x.g]), L = K.length ? K : G, d = live || L[(jourNo() + ideeN) % (L.length || 1)];
  const eq = items.filter(i => i.l === 'sac' && !i.lent && !['sacs', 'appli', 'livre'].includes(i.c) && i.g.includes(x.g)).slice(0, 4).map(i => i.n);
  return `<h2>Idée du jour</h2><details class="cal" data-idee${ideeOn ? ' open' : ''}><summary>${x.img}<span>${esc(x.n)}<small>${esc(x.w)}</small></span></summary><div class="in"><p>${esc(x.i || '')}</p>${x.r ? `<p class="danger">${esc(x.r)}</p>` : ''}${d ? `<p><b>${live ? 'Ton défi en cours' : 'Avec un défi'}</b><br>${esc(d.n)}</p>` : ''}<p><b>À emporter</b><br>${eq.length ? esc(eq.join(', ')) : 'Ton iPhone suffit.'}</p><p class="soft">Ce soir : ${lune().t}. L’appli ne connaît pas la météo : regarde-la avant de partir.</p><div class="acts" style="padding:0">${x.a ? `<button class="buy" ${x.a}>Voir la fiche</button>` : ''}<button data-guide="${x.gd}">Guide ${esc(gname(x.gd))}</button>${d ? `<button data-defi="${esc(d.id)}">Voir le défi</button>` : ''}<button data-sacpour="${x.g}">Préparer mon sac</button><button data-autre>Une autre idée</button></div></div></details>`
};
// Rappels courts de l'Accueil : une ligne au plus pour chacun.
const rappels = () => {
  const s = soins().filter(x => etatSoin(x)[0]), t = notesDe('todo').filter(x => !x.v && x.mo.includes(new Date().getMonth() + 1));
  const S = semaines(), w = S.find(x => etapeDe(x) === 'ici') || S.filter(x => etapeDe(x) === 'apres' && x.du <= plusTard(today(), 7)).sort((a, b) => a.du.localeCompare(b.du))[0];
  return (w ? row('data-go="prog"', poster('prog'), 'Programme : ' + w.n.replace(/^./, c => c.toLowerCase()), `<span>${esc(quandProg(w))}</span>`) : '') + rappelRando() + rappelConcours() + rappelExpo() + (t.length ? row('data-go="todo"', poster('todo'), n1(t.length, 'image') + ' à faire ce mois-ci', `<span>${esc(t.slice(0, 2).map(x => x.n).join(', '))}</span>`) : '') + (s.length ? row('data-go="soin"', poster('soin'), 'Entretien à faire', `<span>${esc(s.slice(0, 2).map(x => x.n).join(', '))}${s.length > 2 ? '…' : ''}</span>`) : '')
};

/* Fiche commune aux trois sortes de notes */
let mcur = null, mk = 'todo';
const MT = { todo: ['Une image à faire', 'Mon image à faire', 'L’image que tu imagines', 'Ex. yole face au Diamant au lever du soleil'], regl: ['Noter mes réglages', 'Mes réglages', 'Quelle photo ?', 'Ex. cascade lisse au Saut du Gendarme'], prog: ['', '', '', ''], expo: ['', '', '', ''], soin: ['Ajouter un entretien', 'Entretien', 'Que faut-il faire ?', 'Ex. nettoyer la housse'] };
function openNote(id, k = 'todo') {
  const x = id ? (notes.find(n => n.id === id) || toutesExpos().filter(e => e.id === id).map(e => cleanNotes([{ id, k: 'expo', n: e.n, l: [e.li, e.c].filter(Boolean).join(', ') }])[0])[0] || soins().find(n => n.id === id) || semaines().filter(n => n.id === id).map(n => cleanNotes([{ ...n, l: '', g: '', m: '' }])[0])[0]) : null; mcur = x; mk = x?.k || k; const v = x || { n: '', l: '', mo: [], g: '', app: '', ob: [], s: '', d: mk === 'regl' ? today() : '', v: 0, ev: mk === 'soin' ? 30 : 0, m: '', pics: [] }, T = mk === 'todo', R = mk === 'regl', S = mk === 'soin', X = mk === 'expo', P = mk === 'prog' || X;
  $('mtitle').textContent = P ? v.n : MT[mk][x ? 1 : 0]; $('m-nw').hidden = P; $('m-nl').textContent = MT[mk][2]; $('m-n').placeholder = MT[mk][3]; $('m-n').value = v.n;
  $('m-ll').hidden = S || P; $('m-l').value = v.l || ''; $('m-mof').hidden = !T; chipSet('m-mo', MOIS.map((n, i) => [String(i + 1), n]), (v.mo || []).map(String));
  $('m-gl').hidden = S || P; $('m-g').innerHTML = '<option value="">Choisir</option>' + [...new Set([...GENRES.filter(g => USAGES.includes(g) || ['feux', 'orage'].includes(g[0])).map(g => g[0]), ...own(), ...(v.g ? [v.g] : [])])].map(k => `<option value="${esc(k)}">${esc(gname(k))}</option>`).join(''); $('m-g').value = v.g || '';
  $('m-regl').hidden = !R; $('m-app').value = v.app || ''; chipSet('m-ob', [...new Set([...OBJECTIFS, ...(v.ob || [])])].map(o => [o, o]), v.ob || []); $('m-s').value = v.s || '';
  $('m-evl').hidden = !S; $('m-ev').value = String(v.ev || 0); if ($('m-ev').selectedIndex < 0) { $('m-ev').add(new Option(`Tous les ${v.ev} jours`, v.ev)); $('m-ev').value = String(v.ev) }
  $('m-vl').hidden = !T && !P; $('m-vt').textContent = X ? 'Je l’ai vue' : 'C’est fait'; $('m-v').checked = P || !!v.v; if (P && !v.d) v.d = today(); $('m-dt').textContent = X ? 'Vue le' : P ? 'Faite le' : T ? 'Réalisée le' : S ? 'Fait la dernière fois le' : 'Date'; $('m-d').value = v.d || ''; $('m-dl').hidden = T && !v.v;
  $('m-ml').textContent = X ? 'Mon avis' : P ? 'Mon bilan' : R ? 'La prochaine fois' : S ? 'Comment faire' : 'Mes notes'; $('m-m').placeholder = X ? 'Une image qui t’a marqué, une idée à essayer…' : P ? 'Ce qui a marché, ce qui a coincé, ce que tu veux refaire…' : R ? 'Ce que tu referais, ce que tu changerais…' : T ? 'Lumière, heure, matériel, qui contacter…' : ''; $('m-m').value = v.m || '';
  $('m-lieux').innerHTML = [...new Set([...spots().map(s => s.n), ...COMMUNES])].filter(Boolean).map(n => `<option value="${esc(n)}">`).join(''); $('m-applis').innerHTML = ['Appareil photo d’Apple', ...APPLIS.map(a => a[1])].map(n => `<option value="${esc(n)}">`).join('');
  $('m-pb').hidden = S; box = 'm'; shots = [...v.pics || []]; drawShots(); $('merr').hidden = true; $('mdel').hidden = !x || P; $('note').showModal(); $('note').scrollTop = 0; if (!x) $('m-n').focus()
}
function initPlus() {
  $('m-ev').innerHTML = opts(RYTHMES);
  $('m-v').onchange = () => { $('m-dl').hidden = !$('m-v').checked; $('m-d').value = $('m-v').checked ? $('m-d').value || today() : '' };
  $('mclose').onclick = () => $('note').close();
  $('mform').onsubmit = e => {
    e.preventDefault(); if (busyPics) return; const n = $('m-n').value.trim(); if (!n) { $('merr').textContent = 'Écris un titre.'; $('merr').hidden = false; $('m-n').focus(); return }
    const T = mk === 'todo', R = mk === 'regl', S = mk === 'soin', X = mk === 'expo', P = mk === 'prog' || X, v = (T || P) && $('m-v').checked ? 1 : 0;
    const x = cleanNotes([{ id: mcur?.id || uid(), k: mk, n, du: mcur?.du, st: v ? '' : mcur?.st, l: X ? mcur.l : S ? '' : $('m-l').value.trim(), mo: T ? chipped('m-mo') : [], g: S ? '' : $('m-g').value, app: R ? $('m-app').value.trim() : '', ob: R ? chipped('m-ob') : [], s: R ? $('m-s').value.trim() : '', d: (T || P) && !v ? '' : $('m-d').value, v, ev: S ? $('m-ev').value : 0, m: $('m-m').value.trim(), pics: shots, t: Date.now() }])[0];
    $('note').close(); if (!mcur && tab !== 'home') $('q').value = ''; setNotes(putIn(notes, x), (T || P) && v && !mcur?.v ? X ? 'Exposition vue' : P ? 'Bravo, semaine faite !' : 'Bravo, image réalisée !' : 'Enregistré')
  };
  $('mdel').onclick = () => { const x = mcur; $('note').close(); setNotes(SOINS.some(s => s.id === x.id) ? putIn(notes, { ...cleanNotes([x])[0], del: 1, pics: [], t: Date.now() }) : notes.filter(n => n.id !== x.id), 'Supprimé') };
  $('list').addEventListener('change', e => { if (e.target.id === 'depuis') { depuis = e.target.value; loin = loin2 = 10; if (!depuis && !ici) locate(); draw(); $('depuis').focus({ preventScroll: true }) } });
  $('list').addEventListener('toggle', e => { if (e.target.dataset && 'idee' in e.target.dataset) ideeOn = e.target.open }, true)
}
// Boutons ajoutés par ce fichier ; renvoie vrai si le toucher est traité.
const plusTap = d => {
  const garde = f => { const y = scrollY; f(); draw(); scrollTo(0, y) };
  if (lieuxTap(d) || catsTap(d)) return true;
  if ('mode' in d) ouvrirMode(d.mode); else if (d.expo) ouvrirExpo(d.expo); else if (d.rnote) { const x = expos.sorties.find(s => s.id === d.rnote); openOut('', { n: x.n, d: x.du, c: COMMUNES.find(c => nomDe(c) === nomDe(x.c)) || '' }) } else if (d.rubr) { rubr = d.rubr; $('fcat').value = ''; draw(); document.querySelector(`[data-rubr="${rubr}"]`).focus() } else if ('exmaj' in d) { lireExpos(true); toast('Je regarde s’il y a du nouveau') } else if (d.passe) majProg(d.passe, () => ({ st: 'passe' }), 'Passée. Elle t’attend dans « Quand tu veux ».');
  else if (d.reprend) majProg(d.reprend, () => ({ st: '' }), 'Remise à sa date');
  else if (d.decale) majProg(d.decale, () => ({ du: plusTard(semaines().map(s => s.du).sort().at(-1), 7) }), 'Décalée à la fin du programme');
  else if (d.note) openNote(d.note); else if (d.neuf) openNote('', d.neuf); else if (d.fait) { const x = soins().find(s => s.id === d.fait); setNotes(putIn(notes, { ...cleanNotes([x])[0], d: today(), t: Date.now() }), 'Noté pour aujourd’hui') }
  else if (d.objet) { const x = items.find(i => i.id === d.objet); if (x) { go(x.l); open(x.id) } }
  else if (d.guide) { go('guide'); genre = d.guide; draw() } else if (d.deplie) garde(() => deplie.add(d.deplie)); else if (d.loin) garde(() => { if (d.loin === '1') loin += 10; else loin2 += 10 });
  else if ('locate' in d) { locate(); draw() } else if ('autre' in d) garde(() => { ideeN++; ideeOn = true }); else if (d.sacpour) { pack.g = [d.sacpour]; keep(PKEY, pack); go('prep') }
  else if (d.cal) { const x = CALENDRIER.find(c => c.id === d.cal), n = new Date().getMonth() + 1; go('cal'); mois = x.m.includes(n) ? n : x.m[0]; draw(); const el = document.querySelector(`[data-fiche="${x.id}"]`); if (el) { el.open = true; el.scrollIntoView({ block: 'center' }) } }
  else return false; return true
};
