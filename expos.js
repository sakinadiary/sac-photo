// Expositions en Martinique. Les données sont dans expositions.json, mis à jour à part : l'appli le lit sur le réseau à l'ouverture
// et garde la dernière copie pour le hors ligne. Ce fichier-là ne passe pas par la réserve de sw.js, donc VERSION n'a pas à changer.
const EXKEY = 'sac-photo-expos-v1';
const TYPES = [['photo', 'Photo'], ['arts_visuels', 'Arts visuels'], ['patrimoine', 'Patrimoine'], ['autre', 'Autres']];
let expos = null, exLu = 0, exMsg = '';
const cleanExpos = d => {
  if (d?.format !== 1 || !Array.isArray(d.expositions)) return null;
  const s = v => typeof v === 'string' ? v.trim() : '', l = v => (Array.isArray(v) ? v : []), u = v => /^https:\/\//.test(s(v)) ? link(s(v)) || '' : '';
  return { maj: isDay(d.maj_le), lieux: l(d.lieux).map(x => ({ n: s(x?.nom), c: s(x?.commune), u: u(x?.lien), m: s(x?.note) })).filter(x => x.n), appels: l(d.appels).map(x => ({ n: s(x?.titre), c: s(x?.commune), u: u(x?.lien), m: s(x?.note), fin: isDay(x?.date_limite) })).filter(x => x.n),
    list: l(d.expositions).filter(x => s(x?.id) && s(x.titre)).map(x => ({ id: s(x.id), n: s(x.titre), a: l(x.artistes).map(s).filter(Boolean).join(', '), ty: TYPES.some(t => t[0] === x.type) ? x.type : 'autre', li: s(x.lieu), c: s(x.commune), ad: s(x.adresse), ll: pair([x.lat, x.lng]), du: isDay(x.debut), fin: isDay(x.fin), h: s(x.horaires), p: s(x.tarif), d: s(x.description), ok: x.statut === 'confirmee', q: s(x.note), s: l(x.sources).map(u).filter(Boolean), ve: isDay(x.verifie_le) })) }
};
const jourMQ = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Martinique', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const chargerExpos = () => { try { const d = JSON.parse(localStorage.getItem(EXKEY) || 'null'); if (d) expos = cleanExpos(d) } catch {} };
async function lireExpos(force) {
  if (!force && Date.now() - exLu < 6e5) return; exLu = Date.now(); const avant = JSON.stringify(expos) + exMsg;
  try { const r = await fetch('expositions.json', { cache: 'no-store' }); if (!r.ok) throw 0; const brut = await r.json(), n = cleanExpos(brut); if (!n) throw 1; expos = n; exMsg = ''; try { localStorage.setItem(EXKEY, JSON.stringify(brut)) } catch {} }
  catch { exLu = 0; exMsg = expos ? 'Pas de mise à jour possible pour l’instant, voici la dernière liste reçue.' : 'La liste n’a pas pu être chargée. Ouvre cette page une fois avec du réseau, elle sera ensuite gardée hors ligne.' }
  if (JSON.stringify(expos) + exMsg !== avant && ['expo', 'home', 'pres'].includes(tab) && !document.querySelector('dialog[open]')) { const y = scrollY; draw(); scrollTo(0, y) }
}
const exNotes = () => new Map(notes.filter(x => x.k === 'expo').map(x => [x.id, x]));
// Une exposition vue reste affichée même si elle disparaît un jour de la liste.
const toutesExpos = () => { const m = exNotes(), L = (expos?.list || []).map(x => ({ ...x, o: m.get(x.id) })), S = new Set(L.map(x => x.id)); return [...L, ...[...m.values()].filter(o => !S.has(o.id)).map(o => ({ id: o.id, n: o.n || 'Exposition', a: '', ty: 'autre', li: o.l || '', c: '', ad: '', ll: null, du: '', fin: '', h: '', p: '', d: '', ok: true, q: '', s: [], ve: '', o, perdue: true }))] };
const reste = f => Math.round((utc(f) - utc(jourMQ())) / 864e5);
const etatExpo = x => { const t = jourMQ(); return x.perdue || x.fin && x.fin < t ? 'fini' : x.du && x.du > t ? 'avenir' : x.fin && x.du ? 'cours' : x.du ? 'ouverte' : 'dates' };
const quandExpo = x => {
  const e = etatExpo(x), r = x.fin && reste(x.fin);
  return e === 'cours' ? (r ? r === 1 ? 'Encore un jour' : `Encore ${r} jours` : 'Dernier jour') + ', jusqu’au ' + sansAn(x.fin) : e === 'avenir' ? x.fin ? 'D' + span2(x.du, x.fin).slice(1) : 'Ouvre le ' + day(x.du) : e === 'ouverte' ? 'Ouverte le ' + day(x.du) + ', fin inconnue' : x.perdue ? 'N’est plus dans la liste' : e === 'fini' ? 'Terminée le ' + day(x.fin) : 'Dates à vérifier'
};
const carreExpo = x => { const e = etatExpo(x), c = (a, b) => `<i class="noimg num ex" aria-hidden="true"><b>${a}</b>${b ? `<em>${b}</em>` : ''}</i>`; if (thumb(x.o)) return tile(x.o, x.n); if (e === 'cours') { const r = reste(x.fin); return r ? c(r, r > 1 ? 'jours' : 'jour') : c(1, 'jour') } if (e === 'avenir') return c(+x.du.slice(8), ['janv.', 'févr.', 'mars', 'avril', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'][x.du.slice(5, 7) - 1]); return c(e === 'fini' ? '–' : '?') };
const siteDe = u => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(dom(u))}</a>`;
const carteExpo = x => {
  const w = [x.li, x.ad, x.c].filter(Boolean).join(', '), v = x.o?.v;
  return `<details class="cal" data-exid="${esc(x.id)}" ${pli('ex-' + x.id, false)}><summary>${carreExpo(x)}<span>${esc(x.n)}<small>${esc(quandExpo(x))}</small><small>${esc([x.li, x.c].filter(Boolean).join(', '))}${v ? ', déjà vue' : ''}</small>${x.ok ? '' : '<small class="hotx">À confirmer</small>'}</span></summary><div class="in">${x.ok ? '' : `<p class="danger">À confirmer avant de te déplacer. ${esc(x.q)}</p>`}${x.a ? `<p><b>${esc(x.a)}</b></p>` : ''}${x.d ? `<p>${esc(x.d)}</p>` : ''}<p><b>Où</b><br>${esc(w)}</p><p><b>Horaires</b><br>${esc(x.h || 'Non publiés')}</p><p><b>Tarif</b><br>${esc(x.p || 'Non indiqué')}</p>${x.ok && x.q ? `<p class="soft">À savoir : ${esc(x.q)}</p>` : ''}${x.o?.m ? `<p><b>Mon avis</b><br>${esc(x.o.m)}</p>` : ''}` +
    `<div class="acts" style="padding:0"><button class="buy" data-note="${esc(x.id)}">${v ? 'Mon avis' : 'Je l’ai vue'}</button><a href="https://maps.apple.com/?${x.ll ? 'll=' + x.ll.join(',') + '&' : ''}q=${encodeURIComponent([x.li, x.c, 'Martinique'].filter(Boolean).join(', '))}" target="_blank" rel="noopener noreferrer">Ouvrir dans Plans</a></div><p class="soft">${TYPES.find(t => t[0] === x.ty)[1]}.${x.ve ? ' Vérifiée le ' + esc(day(x.ve)) + '.' : ''}${x.s.length ? ' Sources : ' + x.s.map(siteDe).join(', ') : ''}</p></div></details>`
};
function drawExpos() {
  document.querySelector('.tools').hidden = false; $('sum').hidden = true; $('fcat').hidden = false;
  const v = $('fcat').value, q = $('q').value.trim(), re = motsDe(q), S = toutesExpos().filter(x => (!v || (v === 'vu' ? x.o?.v : x.ty === v)) && colle(re, x.n, x.a, x.li, x.c, x.d, x.o?.m));
  const de = (e, f) => S.filter(x => etatExpo(x) === e).sort((a, b) => (b.ty === 'photo') - (a.ty === 'photo') || f(a).localeCompare(f(b)));
  const C = de('cours', x => x.fin), O = de('ouverte', x => x.du), A = de('avenir', x => x.du), D = de('dates', x => x.n), F = de('fini', x => x.fin).reverse(), pl = (t, r, s) => r.length ? `<details class="grp" ${pli(t, !!q || !!v)}><summary><h2>${t}</h2><span>${r.length}</span></summary>${s ? `<p class="lead">${s}</p>` : ''}${r.map(carteExpo).join('')}</details>` : '';
  const li = (x, t) => `<div class="exl"><b>${esc(x.n)}</b><span>${esc([x.c, t].filter(Boolean).join(', '))}</span>${x.m ? `<p>${esc(x.m)}</p>` : ''}${x.u ? `<p>${siteDe(x.u)}</p>` : ''}</div>`, ap = (expos?.appels || []).filter(x => !x.fin || x.fin >= jourMQ()), vieux = expos?.maj && reste(expos.maj) < -14;
  $('list').innerHTML = `<div class="ou"><p role="status">${esc([expos?.maj && 'Liste du ' + day(expos.maj) + '.', vieux && 'Elle commence à dater : vérifie avant de partir.', exMsg].filter(Boolean).join(' ') || 'Chargement…')}</p><button data-exmaj>Actualiser</button></div>` +
    (C.length ? `<h2>En cours</h2>${C.map(carteExpo).join('')}` : '') + pl('Ouvertes, fin inconnue', O, 'Seule la date d’ouverture est publiée. Appelle avant d’y aller.') + pl('À venir', A) + pl('Dates à vérifier', D) + pl('Terminées', F) +
    (expos && !S.length ? '<div class="empty"><h2>Rien ici</h2><p>Aucune exposition ne correspond.</p></div>' : '') +
    (!q && !v && expos ? (expos.lieux.length ? `<details class="grp" ${pli('lieux', false)}><summary><h2>Lieux à surveiller</h2><span>${expos.lieux.length}</span></summary>${expos.lieux.map(x => li(x)).join('')}</details>` : '') + (ap.length ? `<details class="grp" ${pli('appels', false)}><summary><h2>Appels à candidatures</h2><span>${ap.length}</span></summary>${ap.map(x => li(x, x.fin ? 'jusqu’au ' + day(x.fin) : '')).join('')}</details>` : '') : '')
}
// Une ligne sur l'Accueil quand une exposition se termine dans la semaine, la photo d'abord.
const rappelExpo = () => { const x = toutesExpos().filter(x => etatExpo(x) === 'cours' && !x.o?.v && reste(x.fin) <= 8).sort((a, b) => (b.ty === 'photo') - (a.ty === 'photo') || a.fin.localeCompare(b.fin))[0]; return x ? row(`data-expo="${esc(x.id)}"`, carreExpo(x), x.n, `<span>Exposition, ${esc(quandExpo(x).replace(/^./, c => c.toLowerCase()))}</span>`) : '' };
const ouvrirExpo = id => { go('expo'); const x = toutesExpos().find(e => e.id === id), el = () => [...document.querySelectorAll('[data-exid]')].find(e => e.dataset.exid === id); if (!x || !el()) return; const g = el().closest('.grp'); if (g) g.open = true; el().open = true; el().scrollIntoView({ block: 'start' }) };
