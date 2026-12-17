// Lien de partage : tout tient dans la partie après #, qui n'est jamais envoyée au serveur.
import { G } from './genres.js';
import { byId } from './reco.js';
const C = { want: 'w', no: 'n', loved: 'l', meh: 'm', seen: 's' }, D = Object.fromEntries(Object.entries(C).map(x => x.reverse()));
const pack = p => ({ n: p.name, p: p.pref, v: Object.entries(p.votes).map(([id, r]) => [id, C[r.v], Math.floor(r.at / 1000).toString(36), ...(r.why || [])].join('.')).join('~') });
export function encode(from, a, b) {
  const bytes = new TextEncoder().encode(JSON.stringify({ f: from, a: pack(a), b: pack(b) }));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unpack(o) {
  const votes = {}, pref = {};
  for (const x of String(o?.v || '').split('~')) {
    const [id, c, at, ...why] = x.split('.');
    if (byId.has(id) && Object.hasOwn(D, c)) votes[id] = { v: D[c], at: parseInt(at, 36) * 1000 || 0, why: why.filter(g => Object.hasOwn(G, g)) };
  }
  for (const g in G) if (['like', 'avoid'].includes(o?.p?.[g])) pref[g] = o.p[g];
  return { name: String(o?.n || '').slice(0, 16), pref, votes };
}
export function decode(text) {
  try {
    const s = String(text).match(/lien=([\w-]+)/)[1].replace(/-/g, '+').replace(/_/g, '/');
    const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0))));
    return { from: o.f === 'b' ? 'b' : 'a', a: unpack(o.a), b: unpack(o.b) };
  } catch { return null; }
}
// Pour chaque titre, la réponse la plus récente gagne
export function merge(mine, theirs, trust) {
  const votes = { ...mine.votes }; let n = 0;
  for (const [id, r] of Object.entries(theirs.votes)) if (!votes[id] || r.at > votes[id].at) { votes[id] = r; n++; }
  return { n, person: { name: trust && theirs.name || mine.name, pref: trust ? { ...mine.pref, ...theirs.pref } : { ...theirs.pref, ...mine.pref }, votes } };
}
