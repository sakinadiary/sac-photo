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
  'ret-15': ['masques-etapes', 'La photo de départ, puis les cinq masques. Le trait blanc montre la zone de chaque masque.', 'moqueur-savanes']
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
