// Mes favoris (astuces, lieux, œuvres, espèces) et « Mes lieux » : une fiche par endroit, faite avec ce qui est déjà noté.
// Un favori est gardé dans extra.et : a:astuce, l:lieu ou œuvre, s:espèce. Les photos ont leur propre cœur (extra.fav).
const cleanEt = a => [...new Set((Array.isArray(a) ? a : []).map(String).filter(k => /^[als]:./.test(k)))];
const estFav = k => extra.et.includes(k);
const etoile = k => estFav(k) ? ' <i class="et" role="img" aria-label="favori">★</i>' : '';
const boutonFav = k => `<button type="button" data-et="${esc(k)}" aria-pressed="${estFav(k)}">${estFav(k) ? '★ Dans mes favoris' : '☆ Mettre en favori'}</button>`;
const majFav = L => { extra.et = L; keep(XKEY, extra); const y = scrollY; draw(); scrollTo(0, y) };
const changeFav = k => {
  const avant = extra.et, on = estFav(k); majFav(on ? avant.filter(x => x !== k) : [k, ...avant]);
  if (tab === 'fav' && on) toast('Retiré de tes favoris', () => majFav(avant));
  else document.querySelector(`#list [data-et="${CSS.escape(k)}"]`)?.focus({ preventScroll: true })
};
// Bouton des fiches Nature et À voir : la fiche reste ouverte, rien d'autre n'est enregistré.
const montreFav = (el, k) => { const b = $(el); b.hidden = !k; if (!k) return; b.dataset.cle = k; b.textContent = estFav(k) ? '★ Dans mes favoris' : '☆ Mettre en favori'; b.setAttribute('aria-pressed', estFav(k)) };
function initFavoris() {
  for (const el of ['n-et', 'r-et']) $(el).onclick = () => { const k = $(el).dataset.cle; changeFav(k); montreFav(el, k) };
  $('r-ici').onclick = () => { const k = $('r-ici').dataset.cle; $('rue').close(); ouvrirEndroit(k) }
}
const imageDe = x => thumb(x.o) ? tile(x.o, x.n || 'S') : x.k === 'l' ? face((SORTES.find(g => g[0] === x.z) || SORTES[0])[2], '0 64 80 80') : face((ZONES.find(z => z[0] === x.z) || ELSE)[2], '0 40 80 80');
const ligneLieu = x => row(`data-art="${esc(x.id)}"`, imageDe(x), x.n || (x.k === 'l' ? 'Sans nom' : 'Sans titre connu'), `<span>${esc([x.k !== 'l' && x.a, x.k === 'l' ? x.c : place(x)].filter(Boolean).join(', '))}</span>${x.o?.v ? `<span>${x.k === 'l' ? 'Visité' : 'Vue'}${x.o.d ? ' le ' + esc(day(x.o.d)) : ''}</span>` : ''}`);
const ligneEspece = (x, sub) => row(`data-sp="${esc(x.id)}"`, x.p ? `<img src="${pic(x.id)}" alt="" width="64" height="64" loading="lazy">` : tile(x.o, x.n), x.n, sub ? `<span>${esc(sub)}</span>` : '');

function viewFav() {
  const de = (p, l) => extra.et.filter(k => k.startsWith(p)).map(k => l.find(x => x.id === k.slice(2))).filter(Boolean);
  const A = de('a:', guide()), L = de('l:', spots()), R = de('l:', walls()), S = de('s:', wild());
  if (!A.length && !L.length && !R.length && !S.length) return '<div class="empty"><h2>Pas encore de favori</h2><p>Ouvre une astuce, un lieu, une œuvre ou une espèce, puis touche « Mettre en favori ». Tu retrouveras tout ici.</p><button class="big" data-go="guide">Voir les astuces</button></div>';
  const ul = l => `<ul>${l.join('')}</ul>`, G = (t, r, b) => r.length ? groupe(t, r, b(r), r) : '';
  return G('Astuces', A, r => r.map(x => `<details class="cal" ${pli('fa-' + x.id, false)}><summary><span>${esc(x.s)}<small>${esc(gname(x.g))}</small></span></summary><div class="tip">${exemple(x.id)}${SCHEMAS[x.id] ? `<svg class="schema" viewBox="0 0 160 100" aria-hidden="true">${SCHEMAS[x.id]}</svg>` : ''}${x.r.split('\n').filter(l => l.trim()).map(l => `<p>${esc(l)}</p>`).join('')}<div class="acts" style="padding:0">${boutonFav('a:' + x.id)}<button data-guide="${esc(x.g)}">Guide ${esc(gname(x.g))}</button></div></div></details>`).join('')) +
    G('Lieux et fêtes', L, r => ul(r.map(ligneLieu))) + G('Street art', R, r => ul(r.map(ligneLieu))) + G('Faune et flore', S, r => ul(r.map(x => ligneEspece(x, x.o?.v ? x.o.d ? 'Vu le ' + day(x.o.d) : 'Vu' : 'À observer'))))
}

/* Mes lieux. Une clé par endroit : l:id d'un lieu de la liste, n:nom écrit dans une sortie, c:commune. */
let endroit = '';
const nomDe = s => norm(s || '').replace(/’/g, "'").trim(), communeDe = c => (c || '').replace(/'/g, '’');
const ouvrirEndroit = k => { go('endroits'); endroit = k; draw() };
const parDate = (a, b) => (b.d || '').localeCompare(a.d || '') || b.t - a.t;
const uniques = l => [...new Set(l)];
function dossier(k) {
  const g = k[0], v = k.slice(2), S = spots();
  if (g === 'l') {
    const x = S.find(s => s.id === v); if (!x) return null;
    const outs = sorties.filter(o => o.ar.includes(v) || x.n && nomDe(o.n) === nomDe(x.n)).sort(parDate), p = position(x);
    return { k, n: x.n || 'Sans nom', c: communeDe(x.c), x, outs, ll: p?.[0], art: [], noms: [nomDe(x.n)], pics: [...x.o?.pics || [], ...outs.flatMap(o => o.pics)] }
  }
  if (g === 'n') {
    const outs = sorties.filter(o => nomDe(o.n) === v).sort(parDate); if (!outs.length) return null;
    const c = outs.find(o => o.c)?.c || ''; return { k, n: outs[0].n, c, outs, ll: CENTRES[slug(c)], art: [], noms: [v], pics: outs.flatMap(o => o.pics) }
  }
  if (!COMMUNES.includes(v)) return null;
  const vus = [...S, ...walls()].filter(x => communeDe(x.c) === v && (x.o?.v || x.o?.pics.length)), outs = sorties.filter(o => o.c === v).sort(parDate);
  return { k, n: v, c: '', com: v, outs, ll: CENTRES[slug(v)], art: vus, noms: [nomDe(v)], pics: [...vus.flatMap(x => x.o.pics), ...outs.flatMap(o => o.pics)] }
}
const resumeLieu = f => { const d = [f.outs[0]?.d, f.x?.o?.v && f.x.o.d].filter(Boolean).sort().at(-1), n = f.art.length; return [f.outs.length ? n1(f.outs.length, 'sortie') : n ? n + ' chose' + (n > 1 ? 's' : '') + ' vue' + (n > 1 ? 's' : '') : 'Visité', d && 'la dernière fois le ' + day(d)].filter(Boolean).join(', ') };
function viewEndroits() {
  const f = endroit && dossier(endroit); if (f) return ficheLieu(f); endroit = '';
  const S = spots(), noms = new Map(S.map(x => [nomDe(x.n), x.id])), cles = new Set(S.filter(x => x.o?.v).map(x => 'l:' + x.id)), com = new Set([...S, ...walls()].filter(x => x.o?.v).map(x => communeDe(x.c)));
  for (const o of sorties) {
    com.add(o.c); const li = o.ar.filter(id => S.some(x => x.id === id)), n = nomDe(o.n);
    for (const id of li) cles.add('l:' + id);
    if (noms.has(n)) cles.add('l:' + noms.get(n)); else if (n && !li.length && !COMMUNES.some(c => nomDe(c) === n)) cles.add('n:' + n)
  }
  const tri = (a, b) => (b.outs[0]?.d || b.x?.o?.d || '').localeCompare(a.outs[0]?.d || a.x?.o?.d || '') || a.n.localeCompare(b.n, 'fr');
  const L = [...cles].map(dossier).filter(Boolean).sort(tri), C = [...com].filter(c => COMMUNES.includes(c)).map(c => dossier('c:' + c)).sort((a, b) => a.n.localeCompare(b.n, 'fr'));
  const li = f => { const k = f.pics.map(p => thumbs.get(p)).find(Boolean); return row(`data-endroit="${esc(f.k)}"`, k ? `<img src="${k}" alt="" width="64" height="64">` : f.x ? imageDe(f.x) : poster('endroits'), f.n, `<span>${esc(resumeLieu(f))}</span>`) };
  if (!L.length && !C.length) return '<div class="empty"><h2>Tes lieux arriveront ici</h2><p>Note une sortie ou coche un lieu visité : chaque endroit aura sa fiche, avec tes sorties, tes photos, les espèces vues et la meilleure lumière.</p><button class="big" data-newout>Noter une sortie</button></div>';
  return (L.length ? groupe('Mes endroits', L, `<ul>${L.map(li).join('')}</ul>`, L) : '') + (C.length ? groupe('Par commune', C, `<ul>${C.map(li).join('')}</ul>`, L.length ? { length: 99 } : C) : '') + '<p class="lead" style="margin-top:14px">Pour un lieu pas encore visité, ouvre sa fiche dans « À voir » : tu y trouveras aussi sa lumière.</p>'
}
// Côté de la mer, en gros : ces communes ont une façade nette, les autres n'ont pas de conseil.
const CARAIBE = ['Le Prêcheur', 'Saint-Pierre', 'Le Carbet', 'Bellefontaine', 'Case-Pilote', 'Schoelcher', 'Les Anses-d’Arlet'], ATLANTIQUE = ['Le Lorrain', 'Le Marigot', 'Sainte-Marie', 'La Trinité', 'Le Robert', 'Le François', 'Le Vauclin'];
const VENTS = ['le nord', 'le nord-nord-est', 'le nord-est', 'l’est-nord-est', 'l’est', 'l’est-sud-est', 'le sud-est', 'le sud-sud-est', 'le sud', 'le sud-sud-ouest', 'le sud-ouest', 'l’ouest-sud-ouest', 'l’ouest', 'l’ouest-nord-ouest', 'le nord-ouest', 'le nord-nord-ouest'];
const vent = a => VENTS[Math.round(a / 22.5) % 16];
const saisonDite = m => m.length === 1 ? 'en ' + MOIS[m[0] - 1] : mois2(m).replace(/^D/, 'd');
const nuitNoire = () => { const t = utc(today()) + 24 * 36e5; let k = Math.floor((t - Date.UTC(2000, 0, 6)) / 864e5 / 29.530588861) - 1; while (+newMoon(k) < t) k++; return new Date(+newMoon(k) - 4 * 36e5).toISOString().slice(0, 10) };
const revenir = f => {
  const m = new Date().getMonth() + 1, x = f.x, L = [], sp = uniques(f.outs.flatMap(o => o.sp)), d = x && nextOf(x);
  if (d) L.push(['Prochaine date', `${soonText(d[0])}, ${span2(d[1], d[2])}.`]);
  else if (x?.mo?.length) L.push(['Meilleure période', x.mo.includes(m) ? `C’est maintenant, ${saisonDite(x.mo)}.` : mois2(x.mo) + '.']);
  for (const c of CALENDRIER) if (c.m.length < 12 && c.id !== 'chasse' && (x && c.l?.includes(x.id) && !d && !x.mo?.length || c.e.some(e => sp.includes(e)))) L.push([c.n, `${c.m.includes(m) ? 'C’est la saison, ' + saisonDite(c.m) : mois2(c.m)}.`]);
  return L
};
function ficheLieu(f) {
  const j = today(), s = soleil(j, f.ll), sp = new Map, W = wild(), ville = 'av'.includes(f.x?.z || '-'), com = f.com || f.c, bloc = (t, n, b) => `<details class="grp" ${pli('e-' + f.k + t, false)}><summary><h2>${t}</h2><span>${n}</span></summary>${b}</details>`;
  for (const o of f.outs) for (const id of new Set(o.sp)) sp.set(id, (sp.get(id) || 0) + 1);
  const E = [...sp].map(([id, n]) => [W.find(x => x.id === id), n]).filter(e => e[0]).sort((a, b) => b[1] - a[1] || a[0].n.localeCompare(b[0].n, 'fr'));
  const N = [...notesDe('todo'), ...notesDe('regl')].filter(o => f.noms.includes(nomDe(o.l))), P = uniques([...f.pics, ...N.flatMap(o => o.pics)]).filter(k => thumbs.has(k)), fois = f.outs.find(o => o.a), R = revenir(f);
  const mer = ville || f.x?.z === 'f' ? '' : CARAIBE.includes(com) ? 'Sur cette côte, le soleil se couche en général côté mer : viens en fin de journée.' : ATLANTIQUE.includes(com) ? 'Sur cette côte, le soleil se lève en général côté mer : viens tôt le matin.' : '';
  const nn = !ville && f.x?.z !== 'f' && nuitNoire();
  return `<button class="retour" data-endroit="">Tous mes lieux</button><h2 style="margin-top:4px">${esc(f.n)}</h2>${f.c ? `<p class="lead">${esc(f.c)}</p>` : ''}` +
    (R.length ? `<h3>Quand revenir</h3>${R.map(([t, v]) => `<p class="quand"><b>${esc(t)}</b>${esc(v)}</p>`).join('')}` : '') +
    `<h3>La lumière aujourd’hui</h3><p class="quand"><b>Matin</b>Lumière bleue dès ${heure(s.bleu1)}, soleil à ${heure(s.lever)} vers ${vent(s.az)}, lumière dorée jusqu’à ${heure(s.or1)}.</p><p class="quand"><b>Soir</b>Lumière dorée dès ${heure(s.or2)}, coucher à ${heure(s.coucher)} vers ${vent(360 - s.az)}, lumière bleue jusqu’à ${heure(s.bleu2)}.</p>${mer ? `<p class="quand">${mer}</p>` : ''}${nn ? `<p class="quand"><b>Nuit sans lune</b>Autour du ${day(nn)}.</p>` : ''}` +
    (fois ? `<h3>La prochaine fois</h3><p class="quand">${esc(fois.a).replace(/\n/g, '<br>')}</p>` : '') +
    `<div class="acts" style="margin-top:14px"><button class="buy" data-ici="${esc(f.k)}">Noter une sortie ici</button>${f.x ? `<button data-art="${esc(f.x.id)}">Voir la fiche du lieu</button>` : ''}${f.x ? boutonFav('l:' + f.x.id) : ''}</div>` +
    bloc('Mes sorties', f.outs.length, f.outs.length ? `<ul>${f.outs.map(o => row(`data-out="${esc(o.id)}"`, thumb(o) ? tile(o, 'S') : poster('carnet'), outName(o), outSub(o) + (o.w.length ? `<span>${esc(o.w.join(', '))}</span>` : ''))).join('')}</ul>` : '<p class="lead">Aucune sortie notée ici pour l’instant.</p>') +
    bloc('Mes photos', P.length, P.length ? `<div class="gal">${P.slice(0, 90).map((k, i) => `<button data-gal="${k}"${extra.fav.includes(k) ? ' class="fav"' : ''} aria-label="Voir la photo ${i + 1}"><img src="${thumbs.get(k)}" alt=""></button>`).join('')}</div>` : '<p class="lead">Les photos ajoutées à tes sorties et à ce lieu apparaîtront ici.</p>') +
    bloc('Espèces vues ici', E.length, E.length ? `<ul>${E.map(([x, n]) => ligneEspece(x, n > 1 ? `Lors de ${n} sorties` : 'Lors d’une sortie')).join('')}</ul>` : '<p class="lead">Ajoute les espèces vues sur la fiche de ta sortie.</p>') +
    (f.com ? bloc('Lieux et street art vus', f.art.length, f.art.length ? `<ul>${f.art.map(ligneLieu).join('')}</ul>` : '<p class="lead">Rien de coché dans cette commune.</p>') : '') +
    (N.length ? bloc('Mes images et réglages', N.length, `<ul>${N.map(ligneNote).join('')}</ul>`) : '') +
    bloc('Le soleil, mois par mois', '', `<table class="mois"><thead><tr><th>Le 15</th><th>Lever</th><th>Coucher</th><th>Se couche vers</th></tr></thead><tbody>${MOIS.map((n, i) => { const q = soleil(`${j.slice(0, 4)}-${String(i + 1).padStart(2, '0')}-15`, f.ll); return `<tr${i + 1 === +j.slice(5, 7) ? ' class="on"' : ''}><th>${n}</th><td>${heure(q.lever)}</td><td>${heure(q.coucher)}</td><td>${vent(360 - q.az)}</td></tr>` }).join('')}</tbody></table><p class="lead">Calculé sur l’iPhone, à une ou deux minutes près. Une montagne ou un bâtiment peut cacher le soleil plus tôt.</p>`)
}
const lieuxTap = d => {
  if (d.et) changeFav(d.et); else if ('endroit' in d) d.endroit ? ouvrirEndroit(d.endroit) : go('endroits');
  else if (d.ici) { const f = dossier(d.ici); openOut('', { n: f.com ? '' : f.n, c: COMMUNES.includes(f.com || f.c) ? f.com || f.c : '', ar: f.x ? [f.x.id] : [] }) }
  else return false; return true
};
