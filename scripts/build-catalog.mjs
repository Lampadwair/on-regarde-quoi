// Fabrique data/catalog.json : des centaines de films et séries en plus du catalogue choisi à la main.
// Avec le secret TMDB_KEY : données TMDB, en français. Sans : séries TVmaze et films Wikidata/Wikipédia.
// Lancé chaque semaine par .github/workflows/catalogue.yml. Node 20 ou plus, aucune dépendance.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const KEY = (process.env.TMDB_KEY || '').trim();
const OUT = 'data/catalog.json';
const MAIN = ['comedie', 'romance', 'suspense', 'espions', 'policier', 'costumes', 'sf', 'fantastique', 'gangsters', 'pouvoir', 'drame', 'action'];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = (...a) => console.log(...a);

export const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
export function short(s, n = 170) {
  s = String(s || '').replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  const cut = s.slice(0, n), i = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  return i > 60 ? cut.slice(0, i + 1) : cut.replace(/\s+\S*$/, '') + '…';
}
// Le premier genre doit être l'un des 12 qui ont une couleur et un dessin dans l'app
export function tags(list) {
  const out = [...new Set(list.flat().filter(Boolean))];
  const i = out.findIndex(g => MAIN.includes(g));
  if (i < 0) out.unshift('drame'); else if (i > 0) out.unshift(...out.splice(i, 1));
  return out.slice(0, 7);
}

async function get(url, opt = {}) {
  for (let i = 0; ; i++) {
    let r;
    try { r = await fetch(url, opt); } catch (e) { if (i < 4) { await sleep(1500 * (i + 1)); continue; } throw e; }
    if (r.status === 404) return null;
    if ((r.status === 429 || r.status >= 500) && i < 5) { await sleep(2000 * (i + 1)); continue; }
    if (!r.ok) throw new Error(r.status + ' ' + url.replace(/api_key=\w+/, 'api_key=…'));
    return r.json();
  }
}
async function pool(items, n, fn) {
  const out = []; let k = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (k < items.length) { const i = k++; out[i] = await fn(items[i], i); } }));
  return out;
}

// ---------- TMDB ----------
const TM = {
  movie: { 28: ['action'], 12: ['action'], 16: ['animation'], 35: ['comedie'], 80: ['policier'], 18: ['drame'], 10751: ['famille'], 14: ['fantastique'], 36: ['costumes'], 27: ['suspense', 'horreur'], 9648: ['suspense', 'enquete'], 10749: ['romance'], 878: ['sf'], 53: ['suspense'], 10752: ['action', 'guerre'], 37: ['action'] },
  tv: { 10759: ['action'], 16: ['animation'], 35: ['comedie'], 80: ['policier'], 18: ['drame'], 10751: ['famille'], 9648: ['suspense', 'enquete'], 10765: ['sf', 'fantastique'], 10768: ['pouvoir', 'politique', 'guerre'], 37: ['action'] }
};
async function tmdb() {
  const bearer = KEY.length > 40;
  const api = (path, q = {}) => {
    const p = new URLSearchParams({ language: 'fr-FR', ...q, ...(bearer ? {} : { api_key: KEY }) });
    return get(`https://api.themoviedb.org/3/${path}?${p}`, bearer ? { headers: { Authorization: 'Bearer ' + KEY } } : {});
  };
  const found = new Map();
  const scan = async (kind, q, pages, gem) => {
    for (let page = 1; page <= pages; page++) {
      const r = await api('discover/' + kind, { ...q, page });
      for (const x of r?.results || []) {
        const k = kind + x.id, o = found.get(k);
        if (o) { o.gem ||= gem; continue; }
        found.set(k, { kind, x, gem });
      }
      if (!r || page >= r.total_pages) break;
    }
  };
  const tvNo = '99,10764,10767,10763,10762,10766';
  await scan('movie', { sort_by: 'vote_count.desc', 'vote_count.gte': 600, 'vote_average.gte': 6.8, without_genres: '99,10770', 'primary_release_date.gte': '1975-01-01' }, 45, false);
  await scan('movie', { sort_by: 'vote_average.desc', 'vote_count.gte': 150, 'vote_count.lte': 2500, 'vote_average.gte': 7.2, without_genres: '99,10770,16', 'primary_release_date.gte': '1975-01-01' }, 20, true);
  await scan('tv', { sort_by: 'vote_count.desc', 'vote_count.gte': 250, 'vote_average.gte': 7, without_genres: tvNo }, 35, false);
  await scan('tv', { sort_by: 'vote_average.desc', 'vote_count.gte': 60, 'vote_count.lte': 900, 'vote_average.gte': 7.5, without_genres: tvNo + ',16' }, 15, true);
  log('TMDB :', found.size, 'titres trouvés');
  const all = await pool([...found.values()], 8, async ({ kind, x, gem }) => {
    if (!x.overview || !x.poster_path) return null;
    if (x.original_language === 'ja' && x.genre_ids.includes(16)) return null; // pas d'anime japonais
    const d = await api(`${kind}/${x.id}`);
    if (!d) return null;
    const tv = kind === 'tv', year = +(tv ? x.first_air_date : x.release_date)?.slice(0, 4);
    if (!year) return null;
    const m = tv ? (d.episode_run_time?.[0] || d.last_episode_to_air?.runtime || 45) : d.runtime;
    if (!m) return null;
    return {
      t: tv ? x.name : x.title, o: tv ? x.original_name : x.original_title, y: year, k: tv ? 's' : 'f', m,
      mini: tv && (d.type === 'Miniseries' || (d.number_of_seasons === 1 && d.status === 'Ended')),
      gem, g: tags(x.genre_ids.map(i => TM[kind][i])), d: short(x.overview),
      p: 'https://image.tmdb.org/t/p/w342' + x.poster_path, pop: Math.round(x.vote_count), r: x.vote_average
    };
  });
  return all.filter(Boolean);
}

// ---------- Sans clé : TVmaze ----------
const TVG = { Comedy: ['comedie'], Romance: ['romance'], Thriller: ['suspense'], Mystery: ['suspense', 'enquete'], Horror: ['suspense', 'horreur'], Espionage: ['espions'], Crime: ['policier'], History: ['costumes'], 'Science-Fiction': ['sf'], Fantasy: ['fantastique'], Supernatural: ['fantastique'], Action: ['action'], Adventure: ['action'], War: ['action', 'guerre'], Western: ['action'], Drama: ['drame'], Legal: ['drame'], Medical: ['drame'], Family: ['famille'], Anime: ['animation'] };
const LANGS = ['English', 'French', 'Spanish', 'German', 'Danish', 'Swedish', 'Norwegian', 'Korean', 'Italian', 'Icelandic', 'Dutch'];
async function tvmaze() {
  const shows = [];
  for (let page = 0; page < 1000; page++) {
    const r = await get('https://api.tvmaze.com/shows?page=' + page);
    if (!r) break;
    shows.push(...r);
    await sleep(550);
  }
  log('TVmaze :', shows.length, 'séries lues');
  return shows.filter(s => ['Scripted', 'Animation'].includes(s.type) && LANGS.includes(s.language)
      && !s.genres.includes('Children') && s.rating?.average >= 7.4 && s.weight >= 70
      && +s.premiered?.slice(0, 4) >= 1990 && s.image?.medium && s.summary)
    .sort((a, b) => b.weight * b.rating.average - a.weight * a.rating.average).slice(0, 900)
    .map(s => ({
      t: s.name, o: s.name, y: +s.premiered.slice(0, 4), k: 's', m: s.averageRuntime || s.runtime || 45, mini: false,
      gem: s.rating.average >= 7.9 && s.weight < 93, g: tags(s.genres.map(g => TVG[g])), d: short(s.summary),
      p: s.image.medium.replace('http:', 'https:'), pop: s.weight, r: s.rating.average
    }));
}

// ---------- Sans clé : films Wikidata + Wikipédia ----------
const WG = [[/comedy|comédie/i, 'comedie'], [/romance|romantic/i, 'romance'], [/thriller|horror|mystery|suspense|psychological/i, 'suspense'], [/spy|espionage/i, 'espions'], [/heist|caper/i, 'braquage'], [/gangster|mafia|mob film/i, 'gangsters'], [/crime|detective|police|neo-noir|film noir/i, 'policier'], [/historical|period|costume|biographical/i, 'costumes'], [/science fiction|cyberpunk|dystopian/i, 'sf'], [/fantasy|fairy|supernatural/i, 'fantastique'], [/political|satire/i, 'pouvoir'], [/action|adventure|martial|war film|western|swashbuckler/i, 'action'], [/war/i, 'guerre'], [/drama/i, 'drame'], [/animated|animation/i, 'animation']];
async function wikidata() {
  const q = `SELECT ?f (SAMPLE(?fr) AS ?t) (SAMPLE(?ol) AS ?o) (MIN(YEAR(?date)) AS ?y) (SAMPLE(?dur) AS ?m) (SAMPLE(?links) AS ?n)
 (SAMPLE(?rt) AS ?rt) (GROUP_CONCAT(DISTINCT ?gl; separator="|") AS ?g) (SAMPLE(?enwiki) AS ?en) (SAMPLE(?frwiki) AS ?frw) WHERE {
 ?f wdt:P31 wd:Q11424; wdt:P577 ?date; wikibase:sitelinks ?links. FILTER(?links >= 40)
 ?frwiki schema:about ?f; schema:isPartOf <https://fr.wikipedia.org/>.
 ?enwiki schema:about ?f; schema:isPartOf <https://en.wikipedia.org/>.
 ?f rdfs:label ?fr. FILTER(LANG(?fr) = "fr")
 OPTIONAL { ?f wdt:P1476 ?ol }
 OPTIONAL { ?f wdt:P2047 ?dur }
 OPTIONAL { ?f p:P444 ?s. ?s ps:P444 ?rt; pq:P447 wd:Q105584 }
 OPTIONAL { ?f wdt:P136 ?gg. ?gg rdfs:label ?gl. FILTER(LANG(?gl) = "en") }
} GROUP BY ?f HAVING (MIN(YEAR(?date)) >= 1975) ORDER BY DESC(?n) LIMIT 1400`;
  const r = await get('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q), { headers: { 'User-Agent': 'on-regarde-quoi/1.0 (GitHub Actions)', Accept: 'application/sparql-results+json' } });
  const v = (b, k) => b[k]?.value;
  let films = r.results.bindings.map(b => {
    const gl = (v(b, 'g') || '').split('|');
    if (gl.some(g => /documentary|concert|pornographic|short film/i.test(g))) return null;
    const rt = parseInt(v(b, 'rt')) || null;
    if (rt !== null && rt < 60) return null;
    return {
      t: v(b, 't'), o: v(b, 'o') || v(b, 't'), y: +v(b, 'y'), k: 'f', m: Math.round(+v(b, 'm')) || 110, mini: false,
      gem: rt >= 90 && +v(b, 'n') < 70, g: tags(gl.map(g => WG.filter(([re]) => re.test(g)).map(x => x[1]))),
      en: decodeURIComponent(v(b, 'en').split('/wiki/')[1]).replace(/_/g, ' '), fr: decodeURIComponent(v(b, 'frw').split('/wiki/')[1]).replace(/_/g, ' '),
      pop: +v(b, 'n'), r: rt
    };
  }).filter(Boolean);
  log('Wikidata :', films.length, 'films');
  const wiki = async (host, titles, params) => {
    const p = new URLSearchParams({ action: 'query', format: 'json', redirects: '1', titles: titles.join('|'), ...params });
    const r = await get(`https://${host}/w/api.php?${p}`, { headers: { 'User-Agent': 'on-regarde-quoi/1.0 (GitHub Actions)' } });
    const map = {}, alias = {};
    for (const x of [...(r?.query?.normalized || []), ...(r?.query?.redirects || [])]) alias[x.to] = x.from;
    for (const pg of Object.values(r?.query?.pages || {})) { let t = pg.title; while (alias[t]) t = alias[t]; map[t] = pg; }
    return map;
  };
  for (let i = 0; i < films.length; i += 50) {
    const part = films.slice(i, i + 50);
    const m = await wiki('en.wikipedia.org', part.map(f => f.en), { prop: 'pageimages', piprop: 'thumbnail', pithumbsize: '342', pilicense: 'any' });
    part.forEach(f => { f.p = m[f.en]?.thumbnail?.source?.replace(/\?.*$/, ''); });
    await sleep(300);
  }
  for (let i = 0; i < films.length; i += 20) {
    const part = films.slice(i, i + 20);
    const m = await wiki('fr.wikipedia.org', part.map(f => f.fr), { prop: 'extracts', exintro: '1', explaintext: '1', exsentences: '2', exlimit: '20' });
    part.forEach(f => { f.d = short((m[f.fr]?.extract || '').replace(/\s*\([^)]*\)/g, '')); });
    await sleep(300);
  }
  return films.filter(f => f.p && f.d).map(({ en, fr, ...f }) => f);
}

// ---------- Assemblage ----------
export function assemble(items, aliases) {
  const known = new Map();
  for (const [id, t, y] of aliases) known.set(slug(t), [...(known.get(slug(t)) || []), y]);
  const isKnown = it => [it.t, it.o].some(t => { const ys = known.get(slug(t)); return ys && ys.some(y => y == null || Math.abs(y - it.y) <= 1); });
  const out = new Map();
  for (const it of items) {
    if (!it.t || !it.y || isKnown(it)) continue;
    const base = slug(it.o) || slug(it.t);
    if (!base) continue;
    const id = 'x-' + base.slice(0, 50) + '-' + it.y;
    const o = out.get(id);
    if (o) { o.gem ||= it.gem; continue; }
    const { o: _, ...rest } = it;
    out.set(id, { id, ...rest, d: rest.d || '' });
  }
  return [...out.values()].sort((a, b) => b.pop - a.pop);
}

async function main() {
  const aliases = JSON.parse(await readFile(new URL('./aliases.json', import.meta.url)));
  const items = KEY ? await tmdb() : [...await tvmaze(), ...await wikidata()];
  const list = assemble(items, aliases);
  if (list.length < 100) throw new Error('Trop peu de titres (' + list.length + ') : catalogue précédent conservé.');
  await mkdir('data', { recursive: true });
  await writeFile(OUT, JSON.stringify({ source: KEY ? 'tmdb' : 'tvmaze+wikidata', count: list.length, items: list }));
  log(`${OUT} : ${list.length} titres (${list.filter(x => x.k === 's').length} séries, ${list.filter(x => x.k === 'f').length} films, ${list.filter(x => x.gem).length} pépites).`);
}
if (import.meta.url === `file://${process.argv[1]}`) main().catch(e => { console.error(e); process.exit(1); });
