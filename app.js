import { G } from './genres.js';
import { CATALOG } from './catalog.js';
import { POSTERS } from './posters.js';
import { SEEN, byId, taste, near, fresh, shelves } from './reco.js';
import { encode, decode, merge } from './share.js';
import { Spring, Track, project, rubber, calm } from './motion.js';

const $ = i => document.getElementById(i);
const E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const LABEL = { want: 'Envie', no: 'Non', loved: 'Vu, adoré', meh: 'Vu, pas aimé', seen: 'Vu, sans avis' };
const KEY = 'on-regarde-quoi', TABS = ['pour', 'swipe', 'liste', 'gouts'];
const blank = name => ({ name, pref: {}, votes: {} });

let S = { who: null, a: blank('Profil 1'), b: blank('Profil 2') };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
let tab = 'pour', kind = 'all', len = 'all', cur = null, nxt = null, last = null, pick = null, hero = 0;
const who = () => S.who || 'a', other = p => p === 'a' ? 'b' : 'a', me = () => S[who()];
const vote = (p, id) => S[p].votes[id]?.v, match = t => vote('a', t.id) === 'want' && vote('b', t.id) === 'want';
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast("Ce navigateur refuse d'enregistrer vos réponses."); } }
function put(p, id, v, why) {
  const was = vote(p, id);
  if (v) S[p].votes[id] = { v, at: Date.now(), ...(why?.length ? { why } : {}) }; else delete S[p].votes[id];
  save(); badge();
  if (v === 'want' && was !== 'want' && match(byId.get(id))) party(byId.get(id));
}
let tt; function toast(s) { $('toast').textContent = s; $('toast').classList.add('show'); clearTimeout(tt); tt = setTimeout(() => $('toast').classList.remove('show'), 3200); }

// ---------- Affiches ----------
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
function poster(t, tag = 'div') {
  const main = G[t.g[0]], alt = G[t.g[1]]?.[3] && hash(t.id) % 2 ? G[t.g[1]] : main;
  const long = Math.max(...t.t.split(/[\s-]+/).map(w => w.length)), fs = Math.min(17, 132 / long, t.t.length > 26 ? 11.5 : t.t.length > 16 ? 14 : 17);
  return `<${tag} class="poster" aria-hidden="true" style="--p:color-mix(in oklab,${main[1]} 82%,${G[t.g[1]]?.[1] || main[1]});--pi:${main[2]};--fs:${fs.toFixed(1)}cqw;--px:${-4 - hash(t.t) % 22}%"><svg viewBox="0 0 200 200">${alt[3]}</svg><b lang="fr">${E(t.t)}</b>${POSTERS[t.id] || t.p ? `<img src="${E(POSTERS[t.id] || t.p)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ''}</${tag}>`;
}
const time = t => t.k === 'f' ? `${Math.floor(t.m / 60)} h ${String(t.m % 60).padStart(2, '0')}` : `${t.m} min`;
const meta = t => t.k === 'f' ? `Film, ${t.y}, ${time(t)}` : `${t.mini ? 'Mini-série' : 'Série'}, ${t.y}, environ ${time(t)} par épisode`;
const genres = t => t.g.map(g => G[g]?.[0]).filter(Boolean).join(', ');
const rank = () => { const A = taste(S.a), B = taste(S.b); return t => .7 * Math.min(A(t), B(t)) + .15 * (A(t) + B(t)); };

// ---------- Pour vous ----------
function drawPour() {
  const n = [S.a, S.b].map(p => Object.values(p.votes).filter(r => r.v === 'loved').length);
  const R = shelves(S.a, S.b), h = R.hero[hero % R.hero.length];
  const thin = n.findIndex(x => x < 3), top = $('pour').scrollTop;
  const rails = [...$('pour').querySelectorAll('.rail')].map(r => [r.dataset.k, r.scrollLeft]);
  $('pour').innerHTML = `<header class="bar"><h1>Pour vous</h1></header>
  ${h ? `<article class="hero"><button class="item" style="width:100%" data-open="${h.id}" aria-label="${E(h.t)}">${poster(h, 'span')}</button><div><p class="sub">À essayer ce soir</p><h2>${E(h.t)}</h2><p>${E(h.d)}</p><p class="sub">${E(meta(h))}</p><div class="chips"><button class="go" data-open="${h.id}">Voir</button><button data-hero>Autre idée</button></div></div></article>` : '<div class="empty"><h2>Vous avez tout passé en revue</h2><p>Il ne reste aucun titre que vous n\'avez pas vu ou refusé.</p></div>'}
  ${thin >= 0 ? `<article class="hero" style="display:block"><h3>Des suggestions plus justes</h3><p class="sub" style="margin:4px 0 14px">${E(S[thin ? 'b' : 'a'].name)} a indiqué ${n[thin] ? n[thin] + (n[thin] > 1 ? ' titres adorés' : ' titre adoré') : 'zéro titre adoré'}. Avec trois ou plus, le tri devient fiable.</p><a class="btn" href="#gouts" data-as="${thin ? 'b' : 'a'}">Ajouter des titres vus</a></article>` : ''}
  ${R.list.map(s => `<section class="shelf"><header><h2>${E(s.title)}</h2><p class="sub">${E(s.sub)}</p></header><div class="rail" data-k="${E(s.title)}">${s.list.map(t => `<button class="item" data-open="${t.id}" aria-label="${E(t.t)}, ${E(meta(t))}">${poster(t, 'span')}<small>${t.k === 'f' ? 'Film' : t.mini ? 'Mini-série' : 'Série'}, ${time(t)}</small></button>`).join('')}</div></section>`).join('')}`;
  $('pour').scrollTop = top;
  for (const r of $('pour').querySelectorAll('.rail')) r.scrollLeft = rails.find(x => x[0] === r.dataset.k)?.[1] || 0;
}

// ---------- Swiper ----------
function deal(keep) {
  const T = taste(me()), o = other(who());
  const d = CATALOG.filter(t => !vote(who(), t.id) && (kind === 'all' || t.k === kind))
    .map(t => [t, T(t) + ({ want: .6, no: -.5, meh: -.5, loved: -.1, seen: -.1 }[vote(o, t.id)] || 0)]).sort((x, y) => y[1] - x[1]).map(x => x[0]);
  const ok = t => t && d.includes(t);
  cur = keep && ok(cur) ? cur : !keep && ok(nxt) ? nxt : d[0] || null; nxt = d.find(t => t !== cur) || null;
}
const face = t => `${poster(t)}<div class="txt"><p class="sub">${E(meta(t))}</p><p class="sub">${E(genres(t))}</p><p>${E(t.d)}</p></div><span class="stamp y">Envie</span><span class="stamp n">Non</span>`;
let top = null, under = null;
function makeCard(t, scale) {
  const el = document.createElement('article'); el.className = 'sw'; el.innerHTML = face(t);
  const c = { el, t, s: scale, sx: 0, sy: 0 }, [y, n] = el.querySelectorAll('.stamp');
  c.draw = () => {
    el.style.transform = `translate3d(${c.sx}px,${c.sy}px,0) rotate(${c.sx / 24}deg) scale(${c.s})`;
    y.style.opacity = Math.min(1, Math.max(0, c.sx / 90)); n.style.opacity = Math.min(1, Math.max(0, -c.sx / 90));
  };
  c.x = new Spring(0, v => { c.sx = v; c.draw(); if (c === top && under) { under.z.stop(); under.s = .94 + .05 * Math.min(1, Math.abs(v) / 200); under.draw(); } });
  c.y = new Spring(0, v => { c.sy = v; c.draw(); });
  c.z = new Spring(scale, v => { c.s = v; c.draw(); });
  c.draw(); return c;
}
function drawStack() {
  $('stack').querySelectorAll('.sw:not(.gone),.empty').forEach(e => e.remove()); top = under = null;
  $('acts').hidden = !cur;
  if (!cur) { $('stack').insertAdjacentHTML('beforeend', `<div class="empty"><h2>Plus rien à swiper</h2><p>${kind === 'all' ? 'Tu as répondu à tous les titres.' : 'Tu as répondu à tous les titres de ce type.'} Vos matchs sont dans Liste.</p></div>`); return; }
  if (nxt) { under = makeCard(nxt, .94); under.el.setAttribute('aria-hidden', 'true'); $('stack').prepend(under.el); }
  top = makeCard(cur, 1); under ? under.el.after(top.el) : $('stack').prepend(top.el); grip(top);
}
function grip(c) {
  let g = null;
  c.el.onpointerdown = e => {
    if (c !== top || g || e.button) return;
    c.el.setPointerCapture(e.pointerId);
    g = { id: e.pointerId, x: e.clientX - c.x.stop(), y: e.clientY - c.y.stop(), tr: new Track() }; g.tr.add(e);
  };
  c.el.onpointermove = e => {
    if (!g || e.pointerId !== g.id) return;
    g.tr.add(e); c.x.set(e.clientX - g.x); c.y.set(rubber(e.clientY - g.y, 300));
  };
  c.el.onpointerup = c.el.onpointercancel = e => {
    if (!g || e.pointerId !== g.id) return;
    const [vx, vy] = g.tr.speed(e.timeStamp); g = null;
    const end = c.x.x + project(vx, .995), w = $('stack').clientWidth;
    if (e.type === 'pointerup' && Math.abs(end) > w * .42 && end * c.x.x > 0) answer(end > 0 ? 'want' : 'no', Math.sign(end), vx, vy);
    else { c.x.to(0, { v: vx, damp: .8 }); c.y.to(0, { v: vy, damp: .8 }); }
  };
}
// La carte part avec la vitesse du doigt ; la suivante est utilisable tout de suite.
function answer(v, dir, vx = 0, vy = 0) {
  if (!top) return;
  const c = top, id = cur.id, w = innerWidth, gone = () => c.el.remove();
  last = { p: who(), id, dir }; c.el.classList.add('gone'); c.el.style.pointerEvents = 'none'; c.el.style.zIndex = 1; top = null;
  if (dir) { c.x.to(dir * (w + 200), { v: vx || dir * 500, resp: .45, eps: 4, done: gone }); c.y.to(c.sy + vy * .15, { v: vy, resp: .45 }); }
  else c.y.to(-innerHeight, { resp: .45, eps: 4, done: gone });
  put(who(), id, v); deal();
  if (cur && under?.t === cur) {
    top = under; top.el.removeAttribute('aria-hidden'); top.z.to(1, { eps: .001, resp: .3 }); grip(top); under = null;
    if (nxt) { under = makeCard(nxt, .94); under.el.setAttribute('aria-hidden', 'true'); $('stack').prepend(under.el); }
  } else drawStack();
  drawAfter();
}
function undo() {
  if (!last) return;
  const { p, id, dir } = last; put(p, id, null); last = null; nxt = cur; cur = byId.get(id); drawStack();
  if (dir) { top.x.set(dir * innerWidth); top.x.to(0); } else { top.y.set(-innerHeight); top.y.to(0); }
  drawAfter();
}
function drawAfter() {
  const r = last && last.p === who() && S[last.p].votes[last.id], t = r && byId.get(last.id), b = '<button data-undo>Annuler</button>';
  $('after').innerHTML = !r ? '' : r.v === 'no'
    ? `<p><span>${E(t.t)} : qu'est-ce qui te freine&nbsp;?</span>${b}</p><div class="chips">${[...t.g.filter(g => G[g]), 'violent', 'lent'].filter((g, i, l) => l.indexOf(g) === i).map(g => `<button data-why="${g}" aria-pressed="${!!r.why?.includes(g)}" class="${r.why?.includes(g) ? 'on' : ''}">${G[g][0]}</button>`).join('')}</div>`
    : SEEN.includes(r.v) ? `<p><span>${E(t.t)} : tu as aimé&nbsp;?</span>${b}</p><div class="chips">${[['loved', 'Adoré'], ['meh', 'Pas aimé'], ['seen', 'Sans avis']].map(([k, l]) => `<button data-op="${k}" aria-pressed="${r.v === k}" class="${r.v === k ? 'on' : ''}">${l}</button>`).join('')}</div>`
    : `<p><span>${E(t.t)} : ajouté à tes envies</span>${b}</p>`;
}
function drawSwipe() {
  $('kind').innerHTML = [['all', 'Tout'], ['s', 'Séries'], ['f', 'Films']].map(([k, l]) => `<button data-kind="${k}" aria-pressed="${k === kind}">${l}</button>`).join('');
  deal(true); drawStack(); drawAfter();
}

// ---------- Liste ----------
const row = (t, sub, btn = '', c = '') => `<article class="row ${c}">${poster(t)}<button class="open" data-open="${t.id}"><h3>${E(t.t)}</h3><span class="sub">${E(sub)}</span></button>${btn}</article>`;
const fits = t => len === 'all' || (len === 'f' ? t.k === 'f' : t.k === 's' && (len === 'court' ? t.m <= 35 : t.m > 35));
function drawListe() {
  const M = CATALOG.filter(match), m = M.filter(fits), r = rank(); m.sort((x, y) => r(y) - r(x));
  const solo = p => fresh(S.a, S.b).filter(t => vote(p, t.id) === 'want' && !match(t) && fits(t));
  $('liste').innerHTML = `<header class="bar"><h1>Liste</h1>${m.length > 1 ? '<button class="go" data-draw>Tirer au sort</button>' : ''}</header>
  <div class="chips">${[['all', 'Tout'], ['court', 'Épisodes courts'], ['long', 'Épisodes longs'], ['f', 'Films']].map(([k, l]) => `<button data-len="${k}" aria-pressed="${k === len}" class="${k === len ? 'on' : ''}">${l}</button>`).join('')}</div>
  <h2>Vous en avez envie tous les deux</h2>${m.length ? m.map(t => row(t, meta(t), `<button data-done="${t.id}">Vu</button>`, t.id === pick ? 'pick' : '')).join('') : `<p class="sub">${M.length ? 'Aucun match dans ce format.' : 'Pas encore de match. Dès que vous choisissez « Envie » tous les deux sur un titre, il arrive ici.'}</p>`}
  ${['a', 'b'].map(p => { const l = solo(p); return l.length ? `<h2>${E(S[p].name)} en a envie</h2><p class="sub">${E(S[other(p)].name)} n'a pas encore répondu.</p>${l.map(t => row(t, meta(t))).join('')}` : ''; }).join('')}`;
}

// ---------- Goûts ----------
const opts = (t, p) => `<select data-set="${t.id}" aria-label="Réponse pour ${E(t.t)}"><option value="">${vote(p, t.id) ? 'Effacer' : 'Choisir'}</option>${['loved', 'meh', 'seen', 'want', 'no'].map(k => `<option value="${k}" ${vote(p, t.id) === k ? 'selected' : ''}>${LABEL[k]}</option>`).join('')}</select>`;
const line = t => `<div class="v"><span>${E(t.t)} <span class="sub">${t.y}</span></span>${opts(t, who())}</div>`;
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function drawFound() {
  const q = norm($('q').value.trim());
  const l = q ? CATALOG.filter(t => norm(t.t).includes(q)).slice(0, 8) : [];
  $('found').innerHTML = l.length ? l.map(line).join('') : q ? '<p class="sub" style="margin:12px 0">Ce titre n\'est pas dans le catalogue.</p>' : '';
}
function drawGouts() {
  const pr = me().pref, v = me().votes;
  $('genres').innerHTML = Object.keys(G).map(g => `<button data-g="${g}" class="${pr[g] || ''}" aria-label="${G[g][0]} : ${{ like: "j'aime", avoid: "j'évite" }[pr[g]] || 'neutre'}">${G[g][0]}</button>`).join('');
  $('votes').innerHTML = Object.keys(v).filter(id => byId.has(id)).sort((x, y) => v[y].at - v[x].at).map(id => line(byId.get(id))).join('') || '<p class="sub" style="margin:12px 0">Aucune réponse pour le moment.</p>';
  $('share').textContent = `Envoyer nos réponses à ${S[other(who())].name}`;
  for (const [p, i] of [['a', 'na'], ['b', 'nb']]) if (document.activeElement !== $(i)) $(i).value = S[p].name;
  drawFound();
}

// ---------- Feuille ----------
let sheetH = 600, closing = false, sheetTitle = null;
const sheetY = new Spring(0, y => { $('sheet').style.transform = `translate3d(0,${y}px,0)`; $('scrim').style.opacity = Math.max(0, Math.min(1, 1 - y / sheetH)); });
function openSheet(html) {
  $('body').innerHTML = html; $('body').scrollTop = 0; const was = $('dlg').open; closing = false;
  if (!was) $('dlg').showModal();
  sheetH = $('sheet').offsetHeight; if (!was) sheetY.set(sheetH);
  sheetY.to(0, { resp: .34 });
}
function closeSheet(v) { if (!$('dlg').open) return; closing = true; sheetY.to(sheetH, { v: v ?? sheetY.v, resp: .3, done() { if (closing) { closing = false; sheetTitle = null; $('dlg').close(); } } }); }
$('dlg').addEventListener('cancel', e => { e.preventDefault(); closeSheet(); });
$('scrim').onclick = () => closeSheet();
{ let g = null;
  $('sheet').addEventListener('pointerdown', e => {
    if (g || e.button || !e.target.closest('#grab,.top')) return;
    $('sheet').setPointerCapture(e.pointerId); closing = false;
    g = { id: e.pointerId, y: e.clientY - sheetY.stop(), tr: new Track() }; g.tr.add(e);
  });
  $('sheet').addEventListener('pointermove', e => { if (g?.id !== e.pointerId) return; g.tr.add(e); const y = e.clientY - g.y; sheetY.set(y < 0 ? Math.max(-78, rubber(y, 200)) : y); });
  const up = e => { if (g?.id !== e.pointerId) return; const v = g.tr.speed(e.timeStamp)[1]; g = null;
    if (e.type === 'pointerup' && sheetY.x + project(v) > sheetH * .5) closeSheet(v); else sheetY.to(0, { v, damp: .8, resp: .3 }); };
  $('sheet').addEventListener('pointerup', up); $('sheet').addEventListener('pointercancel', up);
}
function detail(t) {
  sheetTitle = t; const p = who(), v = vote(p, t.id), q = encodeURIComponent(t.t);
  const why = ['a', 'b'].map(k => [S[k], near(S[k], t)]).filter(x => x[1]?.[1] > .12).map(([x, n]) => [n[0].t, x.name]);
  const same = why.length === 2 && why[0][0] === why[1][0];
  openSheet(`<div class="top">${poster(t)}<div><h2 id="dtitle">${E(t.t)}</h2><p class="sub" style="margin-top:6px">${E(meta(t))}</p><p class="sub">${E(genres(t))}</p></div></div>
  <p class="d">${E(t.d)}</p>
  ${why.length ? `<p class="sub">Proche de ${same ? E(why[0][0]) + ', que vous avez adoré' : why.map(([x, n]) => `${E(x)} (${E(n)})`).join(' et de ')}.</p>` : ''}
  <div class="fit">${['a', 'b'].map(k => { const s = Math.round(taste(S[k])(t) * 100); return `<span>${E(S[k].name)}</span><div class="meter" role="img" aria-label="Accord estimé : ${s} %"><i style="width:${s}%"></i></div>`; }).join('')}</div><p class="sub">Accord estimé d'après vos réponses.</p>
  <div class="cta"><button class="go" data-say="want">${v === 'want' ? 'Dans tes envies' : E(S[p].name) + ' en a envie'}</button><button data-say="seen">Déjà vu</button><button data-say="no">Pas pour moi</button></div>
  <div class="links"><a href="https://www.justwatch.com/fr/recherche?q=${q}" target="_blank" rel="noopener noreferrer">Où le regarder</a><a href="https://www.youtube.com/results?search_query=${q}%20${t.y}%20bande%20annonce%20vostfr" target="_blank" rel="noopener noreferrer">Bande-annonce</a></div>`);
}
const opinion = t => openSheet(`<div class="top">${poster(t)}<h2 id="dtitle">Tu as aimé ${E(t.t)}&nbsp;?</h2></div><div class="cta"><button class="go" data-say="loved">Adoré</button><button data-say="meh">Pas aimé</button><button data-say="seen!">Sans avis</button></div>`);
const party = t => { sheetTitle = t; navigator.vibrate?.(20); openSheet(`<div class="top">${poster(t)}<div><h2 id="dtitle">C'est un match</h2><p class="sub" style="margin-top:6px">Vous avez tous les deux envie de voir ${E(t.t)}.</p></div></div><div class="cta"><button class="go" data-close>Continuer</button></div>`); };
function welcome() {
  openSheet(`<h2 id="dtitle">Qui tient ce téléphone&nbsp;?</h2><p class="sub" style="margin:6px 0 16px">Tu pourras changer de profil à tout moment.</p>
  <label class="sub" for="wa">Premier prénom</label><input id="wa" maxlength="16" value="${E(S.a.name)}"><label class="sub" for="wb">Second prénom</label><input id="wb" maxlength="16" value="${E(S.b.name)}">
  <div class="cta"><button class="go" data-iam="a">Je suis ${E(S.a.name)}</button><button class="go" data-iam="b">Je suis ${E(S.b.name)}</button></div>`);
  for (const p of ['a', 'b']) $('w' + p).oninput = e => document.querySelector(`[data-iam=${p}]`).textContent = 'Je suis ' + (e.target.value.trim() || S[p].name);
}

// ---------- Partage ----------
async function share() {
  const url = location.href.split('#')[0] + '#lien=' + encode(who(), S.a, S.b);
  try { if (navigator.share) return await navigator.share({ title: 'On regarde quoi', text: 'Mes réponses pour choisir un film ou une série :', url }); }
  catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); toast('Lien copié. Colle-le dans un message.'); }
  catch { openSheet(`<h2 id="dtitle">Copie ce lien</h2><input readonly aria-label="Lien" value="${E(url)}" style="margin-top:14px"><div class="cta"><button class="go" data-close>Terminé</button></div>`); $('body').querySelector('input').select(); }
}
let incoming = null;
function receive(text) {
  incoming = decode(text);
  if (!incoming) return toast("Ce lien n'est pas complet. Copie-le en entier.");
  const s = incoming[incoming.from], n = Object.keys(incoming.a.votes).length + Object.keys(incoming.b.votes).length;
  openSheet(`<h2 id="dtitle">Ajouter les réponses de ${E(s.name)}&nbsp;?</h2><p class="sub" style="margin-top:6px">Le lien contient ${n} réponses. Pour chaque titre, la plus récente est gardée. Rien d'autre n'est effacé.</p><div class="cta"><button class="go" data-take>Ajouter</button><button data-close style="grid-column:1/-1">Pas maintenant</button></div>`);
}
function accept() {
  const first = !S.who, f = incoming.from; let n = 0;
  for (const p of ['a', 'b']) { const r = merge(S[p], incoming[p], first || p === f); S[p] = r.person; n += r.n; }
  incoming = null; save(); $('paste').value = ''; draw();
  if (first) welcome(); else { closeSheet(); toast(n ? n + (n > 1 ? ' réponses ajoutées.' : ' réponse ajoutée.') : 'Tout était déjà à jour.'); }
}

// ---------- Navigation ----------
function badge() { const n = CATALOG.filter(match).length; $('count').textContent = n; $('count').hidden = !n; }
function draw() {
  document.querySelectorAll('.who').forEach(w => w.innerHTML = ['a', 'b'].map(p => `<button data-who="${p}" aria-pressed="${p === who()}"><span>${E(S[p].name)}</span></button>`).join(''));
  for (const s of TABS) $(s).hidden = s !== tab;
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  badge(); ({ pour: drawPour, swipe: drawSwipe, liste: drawListe, gouts: drawGouts })[tab]();
}
function route() {
  const h = location.hash.slice(1);
  if (h.startsWith('lien=')) { history.replaceState(null, '', '#' + tab); draw(); return receive(h); }
  tab = TABS.includes(h) ? h : 'pour'; draw();
}
addEventListener('hashchange', route);
// Une affiche qui ne charge pas laisse voir l'illustration dessous
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.remove(); }, true);
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (d.as) { S.who = d.as; save(); }
  else if (d.open) detail(byId.get(d.open));
  else if ('hero' in d) { hero++; drawPour(); }
  else if (d.who) { S.who = d.who; last = cur = nxt = null; save(); draw(); }
  else if (d.kind) { kind = d.kind; cur = nxt = null; drawSwipe(); }
  else if ('undo' in d) undo();
  else if (d.why) { const r = S[last.p].votes[last.id], w = new Set(r.why); w.delete(d.why) || w.add(d.why); put(last.p, last.id, 'no', [...w]); drawAfter(); }
  else if (d.op) { put(last.p, last.id, d.op); drawAfter(); }
  else if (d.len) { len = d.len; pick = null; drawListe(); }
  else if ('draw' in d) { const m = CATALOG.filter(t => match(t) && fits(t) && t.id !== pick); pick = m[Math.random() * m.length | 0]?.id; drawListe(); document.querySelector('.pick')?.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' }); }
  else if (d.done) { put('a', d.done, 'seen'); put('b', d.done, 'seen'); drawListe(); toast('Marqué comme vu. Donnez votre avis dans Goûts.'); }
  else if (d.say) {
    const t = sheetTitle, p = who();
    if (d.say === 'seen') { put(p, t.id, 'seen'); opinion(t); }
    else { const v = d.say.replace('!', ''), other2 = vote(other(p), t.id) === 'want' && v === 'want' && vote(p, t.id) !== 'want'; put(p, t.id, v); if (!other2) { closeSheet(); toast(`${S[p].name} : ${LABEL[v].toLowerCase()}.`); } }
    draw();
  }
  else if (d.iam) { for (const p of ['a', 'b']) S[p].name = $('w' + p).value.trim() || S[p].name; S.who = d.iam; save(); closeSheet(); draw(); }
  else if ('take' in d) accept();
  else if ('close' in d) closeSheet();
  else if (d.g) { const f = me().pref; f[d.g] = { like: 'avoid', avoid: '' }[f[d.g]] ?? 'like'; if (!f[d.g]) delete f[d.g]; save(); drawGouts(); }
});
$('yes').onclick = () => answer('want', 1); $('no').onclick = () => answer('no', -1); $('seen').onclick = () => answer('seen', 0);
addEventListener('keydown', e => {
  if (tab !== 'swipe' || $('dlg').open) return;
  const f = { ArrowRight: ['want', 1], ArrowLeft: ['no', -1], ArrowUp: ['seen', 0] }[e.key]; if (f) { e.preventDefault(); answer(...f); }
});
$('gouts').addEventListener('change', e => {
  const id = e.target.dataset.set;
  if (id) { put(who(), id, e.target.value || null); drawGouts(); }
  for (const [p, i] of [['a', 'na'], ['b', 'nb']]) if (e.target.id === i && e.target.value.trim()) { S[p].name = e.target.value.trim(); save(); draw(); }
});
$('q').oninput = drawFound; $('share').onclick = share; $('import').onclick = () => receive($('paste').value);
addEventListener('storage', e => { if (e.key === KEY && e.newValue) { S = { ...S, ...JSON.parse(e.newValue) }; draw(); } });
route(); if (!S.who && !incoming) welcome();
