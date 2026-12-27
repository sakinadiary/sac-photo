// Catégories de la page Inspirations. Les trois premières sont fixes mais se renomment ; les autres sont créées par Sakina.
// extra.ci garde les noms changés et les catégories ajoutées : [{id, n}]. L'id ne change jamais, les comptes y sont reliés (champ c).
const CATEGORIES = [['photographe', 'Photo et vidéo'], ['nature', 'Nature et observation'], ['voyage', 'Exploration et voyage']];
// Anciens types : montrés seulement s'ils servent encore.
const ANCIENNES = [['compte', 'Comptes et magazines'], ['oeuvre', 'Livres, expos et films']];
const bonneCat = c => /^[a-z][\w-]*$/.test(String(c || ''));
const cleanCats = a => [...new Map((Array.isArray(a) ? a : []).filter(x => x && bonneCat(x.id) && String(x.n || '').trim()).map(x => [x.id, { id: String(x.id), n: String(x.n).trim().slice(0, 32) }])).values()];
const cats = () => {
  const noms = new Map(extra.ci.map(x => [x.id, x.n])), sert = new Set(items.filter(x => x.l === 'inspi').map(x => x.c)), L = [...CATEGORIES], a = id => L.some(c => c[0] === id);
  for (const x of extra.ci) if (!a(x.id) && !ANCIENNES.some(c => c[0] === x.id)) L.push([x.id, x.n]);
  for (const c of ANCIENNES) if (sert.has(c[0])) L.push(c);
  for (const id of sert) if (!a(id)) L.push([id, 'Autres']);
  return L.map(([id, n]) => [id, noms.get(id) || n])
};
const nbCat = id => items.filter(x => x.l === 'inspi' && x.c === id).length;
const memeCat = (n, sauf) => cats().find(c => c[0] !== sauf && norm(c[1]) === norm(n));
// Le menu du formulaire est refait avec les nouveaux noms.
const majCats = L => { extra.ci = cleanCats(L); keep(XKEY, extra); const y = scrollY; menu = ''; draw(); scrollTo(0, y) };
// La bande d'images montre les catégories, le menu les styles. catOn : catégorie choisie.
let catOn = '';
const IMAGES_CAT = [[/\bson|audio|musi|sonore/, 'son'], [/astro|etoile|ciel|espace/, 'voielactee'], [/martinique|antille|caraibe|guadeloupe|guyane|local/, '@endroits'], [/tech|astuce|appli|logiciel/, '@regl'], [/marin|mer\b|plong|eau/, 'eau'], [/oiseau|digiscop/, 'digiscopie'], [/macro|insecte|champignon/, 'macro'], [/archi|street/, 'archi'], [/portrait|gens/, 'portrait'], [/voyage|explor|rando|paysage/, 'paysage'], [/nature|animau|faune|plante|observ/, 'animaux'], [/photo|video|film/, 'video']];
const imageCat = ([, n], i) => { const k = IMAGES_CAT.find(([re]) => re.test(norm(n)))?.[1], L = k?.[0] === '@' ? POSTERS : GENRES; return L.find(g => g[0] === k?.replace('@', ''))?.[2] || OWN[i % OWN.length] };
const tuilesCats = () => { const L = cats(), k = JSON.stringify(['inspi', L]); if (k === strip) return; strip = k; $('genres').innerHTML = L.map((c, i) => `<button data-g="${c[0]}" aria-pressed="false"><svg viewBox="0 0 80 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${imageCat(c, i)}</svg><span>${esc(c[1])}<small></small></span></button>`).join('') };
const optsStyles = () => { const s = new Set(items.filter(x => x.l === 'inspi').flatMap(x => x.g)); return [...s].map(k => [k, gname(k)]).sort((a, b) => a[1].localeCompare(b[1], 'fr')).map(([k, n]) => `<option value="${esc(k)}">${esc(n)}</option>`).join('') };
const majStyles = () => { const v = $('fcat').value; $('fcat').innerHTML = '<option value="">Tous styles</option>' + optsStyles(); $('fcat').value = v; if ($('fcat').selectedIndex < 0) $('fcat').value = '' };
const creerCat = n => { const d = memeCat(n); if (d) return d[0]; const id = 'cat-' + uid(); majCats([...extra.ci, { id, n }]); return id };
const catForm = () => { $('f-cnl').hidden = !(tab === 'inspi' && $('f-c').value === '+') };
const optsCats = () => cats().map(([id, n]) => `<option value="${id}">${esc(n)}</option>`).join('');
const gererCats = () => `<details class="grp" ${pli('cats', false)}><summary><h2>Mes catégories</h2><span>${cats().length}</span></summary><div class="cats">${cats().map(([id, n]) => `<div class="new"><input data-catn="${id}" maxlength="32" autocomplete="off" enterkeyhint="done" aria-label="Nom de la catégorie ${esc(n)}" value="${esc(n)}"><button data-catok="${id}">Renommer</button>${id.startsWith('cat-') && !nbCat(id) ? `<button data-catdel="${id}" aria-label="Supprimer ${esc(n)}">×</button>` : ''}</div>`).join('')}<div class="new"><input data-catn="+" maxlength="32" autocomplete="off" enterkeyhint="done" aria-label="Nouvelle catégorie" placeholder="Nouvelle catégorie"><button data-catok="+">Ajouter</button></div><p class="lead">Pour changer un compte de catégorie, touche son nom.</p></div></details>`;
const catsTap = d => {
  if (d.catok) {
    const id = d.catok, n = document.querySelector(`#list [data-catn="${id}"]`).value.trim();
    if (!n) toast('Écris un nom.'); else if (memeCat(n, id)) toast('Cette catégorie existe déjà.');
    else if (id === '+') { creerCat(n); toast('Catégorie ajoutée') } else { majCats([...extra.ci.filter(x => x.id !== id), { id, n }]); toast('Catégorie renommée') }
  } else if (d.catdel) { const avant = extra.ci; majCats(avant.filter(x => x.id !== d.catdel)); toast('Catégorie supprimée', () => majCats(avant)) }
  else return false; return true
};
function initCats() {
  $('f-c').addEventListener('change', () => { catForm(); if (!$('f-cnl').hidden) $('f-cn').focus() });
  $('list').addEventListener('keydown', e => { const id = e.target.dataset?.catn; if (id && e.key === 'Enter') { e.preventDefault(); catsTap({ catok: id }) } })
}
