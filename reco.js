// Suggestions : ce que chacun a aimé donne un poids à chaque genre et thème.
import { G } from './genres.js';
import { CATALOG } from './catalog.js';
export const SEEN = ['loved', 'meh', 'seen'];
export const byId = new Map(CATALOG.map(t => [t.id, t]));
const df = {}; CATALOG.forEach(t => t.g.forEach(g => df[g] = (df[g] || 0) + 1));
const idf = g => Math.log(1 + CATALOG.length / (df[g] || 1));

export function weights(person) {
  const s = {}, n = {};
  const add = (g, x) => { s[g] = (s[g] || 0) + x; n[g] = (n[g] || 0) + 1; };
  for (const [id, r] of Object.entries(person.votes)) {
    const t = byId.get(id), x = { loved: 2, want: .8, no: -.6, meh: -1.6 }[r.v] || 0;
    if (!t) continue;
    if (x) t.g.forEach(g => add(g, x));
    (r.why || []).forEach(g => add(g, -2));
  }
  const w = {};
  for (const g in df) w[g] = (s[g] || 0) / ((n[g] || 0) + 2) + ({ like: 1.4, avoid: -2.6 }[person.pref[g]] || 0);
  return w;
}
export function sim(a, b) {
  const sum = l => l.reduce((x, g) => x + idf(g) ** 2, 0);
  return a.id === b.id ? 0 : (a.g.slice(0, 2).some(g => b.g.slice(0, 2).includes(g)) ? 1 : .5) * sum(a.g.filter(g => b.g.includes(g))) / Math.sqrt(sum(a.g) * sum(b.g));
}
export const loved = p => Object.entries(p.votes).filter(([id, r]) => r.v === 'loved' && byId.has(id)).sort((a, b) => b[1].at - a[1].at).map(([id]) => byId.get(id));
export function near(p, t) { return loved(p).map(l => [l, sim(l, t)]).sort((a, b) => b[1] - a[1])[0]; }

// Accord estimé, de 0 à 1
export function taste(p) {
  const w = weights(p);
  return t => {
    const s = t.g.reduce((a, g, i) => a + w[g] * (i ? 1 : 1.5), 0) / Math.sqrt(t.g.length) + 1.6 * (near(p, t)?.[1] || 0) - .35;
    return Math.min(.97, Math.max(.04, 1 / (1 + Math.exp(-s))));
  };
}
// Jamais vu par l'un ni par l'autre, et refusé par personne
export const fresh = (a, b) => CATALOG.filter(t => [a, b].every(p => { const v = p.votes[t.id]?.v; return !v || v === 'want'; }));

export function shelves(a, b) {
  const A = taste(a), B = taste(b), sc = new Map();
  for (const t of fresh(a, b)) {
    if (a.votes[t.id] && b.votes[t.id]) continue; // déjà un match : il est dans la liste
    const x = A(t), y = B(t); sc.set(t, { a: x, b: y, both: .7 * Math.min(x, y) + .15 * (x + y) });
  }
  const pool = [...sc.keys()], used = new Set(), out = [];
  const both = t => sc.get(t).both;
  const take = (title, sub, ok, rank = both, n = 10, min = 3) => {
    const l = pool.filter(t => !used.has(t) && ok(t)).sort((x, y) => rank(y) - rank(x)).slice(0, n);
    if (l.length < min) return;
    l.forEach(t => used.add(t)); out.push({ title, sub, list: l });
  };
  const hero = pool.slice().sort((x, y) => both(y) - both(x)).slice(0, 6); hero.slice(0, 1).forEach(t => used.add(t));
  take('Pépites méconnues', 'Peu connues, et proches de vos goûts à tous les deux', t => t.gem, both, 12);
  take('Faits pour vous deux', 'Le meilleur accord estimé', () => true);
  const done = new Set();
  for (const [p, q] of [[a, b], [b, a]]) {
    // On part d'un titre aimé par les deux si possible, puis d'un favori de chacun
    const l = loved(p).filter(t => !done.has(t.id)); const s = p === a ? l.find(t => q.votes[t.id]?.v === 'loved') || l[0] : l.find(t => q.votes[t.id]?.v !== 'loved') || l[0];
    if (!s) continue; done.add(s.id);
    take(`${q.votes[s.id]?.v === 'loved' ? 'Vous avez' : p.name + ' a'} aimé ${s.t}`, 'Même esprit, jamais vu', t => sim(s, t) > .16, t => sim(s, t) * (.4 + both(t)), 8);
  }
  take('Une soirée, un film', 'Fini avant de dormir', t => t.k === 'f');
  take('Épisodes courts', '35 minutes au plus', t => t.k === 's' && t.m <= 35);
  take('Finies en quelques soirs', 'Des mini-séries avec une vraie fin', t => t.mini);
  take(`Plutôt pour ${a.name}`, 'Pour un soir en solo', t => sc.get(t).a - sc.get(t).b > .12, t => sc.get(t).a, 8);
  take(`Plutôt pour ${b.name}`, 'Pour un soir en solo', t => sc.get(t).b - sc.get(t).a > .12, t => sc.get(t).b, 8);
  take('Sorties récentes', 'Depuis l\'an dernier', t => t.y >= new Date().getFullYear() - 1);
  take('Classiques à rattraper', 'Sortis avant 2012', t => t.y < 2012);
  return { hero, list: out, score: sc };
}
