// Novedades de tus juegos: anuncios oficiales y notas de parche que el estudio publica en Steam
// (API pública ISteamNews, sin clave). Sirve para los juegos de Steam y para los de otras tiendas que tienen su página en Steam.
const API = 'https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/';
const CLAN_IMG = 'https://clan.fastly.steamstatic.com/images/';
const PATCH_RE = /\b(update|patch|hotfix|patch ?notes|title update|changelog|actualizaci[oó]n|parche|notas del parche|mise à jour|aktualisierung)\b|\bv?\d+\.\d+(\.\d+)?\b/i;

const newsUrl = (appid) => `${API}?appid=${encodeURIComponent(appid)}&count=8&maxlength=0&feeds=steam_community_announcements&format=json`;

// El texto viene con BBCode de Steam ([p], [b], [url=…], [img]…) y a veces HTML: se deja en texto plano
function toText(s) {
  return String(s || '')
    .replace(/\[img[^\]]*\][\s\S]*?\[\/img\]/gi, ' ')
    .replace(/\[(previewyoutube|video)[^\]]*\][\s\S]*?\[\/\1\]/gi, ' ')
    .replace(/\{STEAM_CLAN_IMAGE\}\S*/g, ' ')
    .replace(/\[\/?(p|h\d|list|olist|\*|li|tr|td|th|table|hr|quote|code)[^\]]*\]/gi, ' ')
    .replace(/\[[^\]]{1,40}\]/g, ' ')
    .replace(/<\/?(p|br|li|h\d|div)[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\\/g, ' ') // Valve separa las líneas de sus parches con «\»
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .replace(/ ([,.;:!?])/g, '$1')
    .trim();
}
function clip(s, n) { if (s.length <= n) return s; const c = s.slice(0, n); const sp = c.lastIndexOf(' '); return (sp > n * 0.6 ? c.slice(0, sp) : c).replace(/[\s,.;:–-]+$/, '') + '…'; }
function firstImage(s) {
  const m = /\{STEAM_CLAN_IMAGE\}(\/[^\s"\[\]<>]+?\.(?:jpe?g|png|gif|webp))/i.exec(s || '');
  if (m) return CLAN_IMG + m[1].replace(/^\//, '');
  const h = /(https:\/\/[^\s"\[\]<>]+?\.(?:jpe?g|png|webp))/i.exec(s || '');
  return h ? h[1] : '';
}
const isPatch = (n) => (Array.isArray(n.tags) && n.tags.includes('patchnotes')) || PATCH_RE.test(String(n.title || ''));

// Respuesta de la API -> [{ gid, appid, title, url, at, summary, image, patch }]
function parse(json, appid) {
  const list = (json && json.appnews && Array.isArray(json.appnews.newsitems)) ? json.appnews.newsitems : [];
  return list
    .filter((n) => n && n.gid && n.title && !(Array.isArray(n.tags) && n.tags.includes('mod_hide_library_overview')))
    .map((n) => ({
      gid: String(n.gid),
      appid: String(appid),
      title: String(n.title).trim(),
      url: `https://store.steampowered.com/news/app/${appid}/view/${n.gid}`,
      at: (Number(n.date) || 0) * 1000,
      summary: clip(toText(n.contents), 260),
      image: firstImage(n.contents),
      patch: isPatch(n),
      body: String(n.contents || '').slice(0, 150000), // texto completo (BBCode) para leerla en Comptus
    }));
}

// Número de Steam de un juego de la biblioteca (el suyo, o el de su página de Steam si es de otra tienda)
function steamAppOf(g) {
  if (!g) return null;
  if (g.source === 'steam' && g.appid) return String(g.appid);
  if (g.info && g.info.source === 'steam' && g.info.appid) return String(g.info.appid);
  return null;
}
// Juegos a seguir: instalados o jugados en los últimos `days` días, sin ocultos ni duplicados (máx. `max`)
function pickGames(lib, { days = 120, max = 80 } = {}) {
  const since = Date.now() - days * 864e5, seen = new Set(), out = [];
  const list = (Array.isArray(lib) ? lib : []).filter((g) => g && !g.hidden && !g.dupOf)
    .sort((a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0));
  for (const g of list) {
    const appid = steamAppOf(g); if (!appid || seen.has(appid)) continue;
    const installed = g.installed !== false;
    if (!installed && !((g.lastPlayed || 0) > since)) continue;
    seen.add(appid); out.push({ id: g.id, name: g.name, appid, installed });
    if (out.length >= max) break;
  }
  return out;
}

// ---------- Noticia completa: BBCode de Steam -> bloques que la interfaz dibuja sin usar HTML ----------
// Bloques: { t:'h', n, runs } · { t:'p', runs } · { t:'list', ol, items:[runs] } · { t:'quote', runs } · { t:'img', src }
//          { t:'yt', id } · { t:'link', href, text } · { t:'code', text } · { t:'hr' }
// runs = [{ text, b?, i?, u?, s?, href? }]
const ENT = { nbsp: ' ', amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', '#39': "'" };
const decode = (s) => String(s).replace(/&(nbsp|amp|quot|apos|lt|gt|#39);/g, (_, k) => ENT[k]).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const unq = (s) => String(s || '').trim().replace(/^["']|["']$/g, '');
const safeUrl = (u) => { u = unq(u).replace(/\{STEAM_CLAN_IMAGE\}\/?/, CLAN_IMG); return /^https?:\/\//i.test(u) ? u : ''; };
function attr(raw, name) { const m = new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s\\]]+))`, 'i').exec(raw || ''); return m ? (m[2] ?? m[3] ?? m[4]) : ''; }

function toBlocks(src) {
  const s = String(src || '').replace(/\r/g, '').replace(/\\\[/g, '\u0001').replace(/\\\]/g, '\u0002').replace(/\\(?=\s|$)/g, '');
  const blocks = [];
  let runs = [], heading = 0, quote = 0, code = null;
  const st = { b: 0, i: 0, u: 0, s: 0, href: '' };
  const lists = []; // pila de listas abiertas; cada una { ol, items, cur }
  const text = (t) => {
    t = decode(t).replace(/\u0001/g, '[').replace(/\u0002/g, ']');
    if (code !== null) { code += t; return; }
    const parts = t.split(/\n{2,}|\n(?=\s*\n)/); // un salto doble separa párrafos; uno simple es un espacio
    parts.forEach((p, k) => {
      if (k) flush();
      p = p.replace(/\s*\n\s*/g, ' ');
      if (!p) return;
      const r = { text: p }; if (st.b) r.b = 1; if (st.i) r.i = 1; if (st.u) r.u = 1; if (st.s) r.s = 1; if (st.href) r.href = st.href;
      const last = runs[runs.length - 1];
      if (last && last.b === r.b && last.i === r.i && last.u === r.u && last.s === r.s && last.href === r.href) last.text += p; else runs.push(r);
    });
  };
  const clean = (rs) => { const out = rs.filter((r) => r.text); if (out.length) { out[0].text = out[0].text.replace(/^\s+/, ''); out[out.length - 1].text = out[out.length - 1].text.replace(/\s+$/, ''); } return out.filter((r) => r.text); };
  function flush() {
    const rs = clean(runs); runs = [];
    if (!rs.length) return;
    const L = lists[lists.length - 1];
    if (L) { (L.cur || (L.cur = [])).push(...(L.cur.length ? [{ text: ' ' }] : []), ...rs); return; }
    blocks.push(heading ? { t: 'h', n: heading, runs: rs } : quote ? { t: 'quote', runs: rs } : { t: 'p', runs: rs });
  }
  const endItem = (L) => { if (L && L.cur && L.cur.length) L.items.push(L.cur); if (L) L.cur = null; };
  const put = (b) => { flush(); const L = lists[lists.length - 1]; if (L && b.t !== 'img' && b.t !== 'yt') return; blocks.push(b); };
  const re = /\[(\/?)([a-z0-9*]+)((?:=|\s)[^\]]*)?\]/gi;
  let i = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > i) text(s.slice(i, m.index));
    i = re.lastIndex;
    const close = !!m[1], tag = m[2].toLowerCase(), raw = m[3] || '';
    if (code !== null && !(close && tag === 'code')) { code += m[0]; continue; }
    const arg = raw.startsWith('=') ? raw.slice(1) : '';
    switch (tag) {
      case 'p': case 'tr': flush(); break;
      case 'br': flush(); break;
      case 'td': case 'th': if (close) text(' · '); break;
      case 'table': flush(); break;
      case 'h1': case 'h2': case 'h3': case 'h4': case 'h5': flush(); heading = close ? 0 : Math.min(3, Number(tag[1])); break;
      case 'b': st.b = close ? 0 : 1; break;
      case 'i': st.i = close ? 0 : 1; break;
      case 'u': st.u = close ? 0 : 1; break;
      case 'strike': case 's': st.s = close ? 0 : 1; break;
      case 'url': st.href = close ? '' : safeUrl(arg || attr(raw, 'href')); if (!close && !st.href) { /* el texto del enlace es la dirección */ const end = s.indexOf('[/url]', i); const u = end > 0 ? safeUrl(s.slice(i, end)) : ''; if (u) st.href = u; } break;
      case 'dynamiclink': if (!close) { const h = safeUrl(attr(raw, 'href') || arg); if (h) put({ t: 'link', href: h, text: h.replace(/^https?:\/\/(www\.)?/, '').slice(0, 80) }); } break;
      case 'img': if (!close) {
        let u = safeUrl(attr(raw, 'src') || arg);
        const end = s.toLowerCase().indexOf('[/img]', i);
        if (!u && end > 0) u = safeUrl(s.slice(i, end));
        if (end > 0) { i = end + 6; re.lastIndex = i; }
        if (u) put({ t: 'img', src: u });
      } break;
      case 'previewyoutube': if (!close) {
        const id = (unq(arg).split(';')[0] || '').replace(/[^\w-]/g, '');
        const end = s.toLowerCase().indexOf('[/previewyoutube]', i); if (end > 0) { i = end + 17; re.lastIndex = i; }
        if (id) put({ t: 'yt', id });
      } break;
      case 'video': if (!close) { const end = s.toLowerCase().indexOf('[/video]', i); if (end > 0) { i = end + 8; re.lastIndex = i; } } break;
      case 'list': case 'olist':
        flush();
        if (!close) lists.push({ ol: tag === 'olist', items: [], cur: null });
        else { const L = lists.pop(); endItem(L); if (L && L.items.length) { const P = lists[lists.length - 1]; if (P) { (P.cur || (P.cur = [])).push(...L.items.flatMap((it, k) => [{ text: k ? ' · ' : ' ' }, ...it])); } else blocks.push({ t: 'list', ol: L.ol, items: L.items }); } }
        break;
      case '*': flush(); if (!close) { const L = lists[lists.length - 1]; endItem(L); } break;
      case 'quote': flush(); quote = close ? 0 : 1; break;
      case 'code': if (!close) { flush(); code = ''; } else { const c = code.trim(); code = null; if (c) put({ t: 'code', text: c }); } break;
      case 'hr': if (!close) put({ t: 'hr' }); break;
      default: break; // [spoiler], [noparse]…: se queda el texto
    }
  }
  if (i < s.length) text(s.slice(i));
  flush();
  while (lists.length) { const L = lists.pop(); endItem(L); if (L.items.length) blocks.push({ t: 'list', ol: L.ol, items: L.items }); }
  // sin dos separadores seguidos ni al principio/final
  return blocks.filter((b, k, a) => !(b.t === 'hr' && (k === 0 || k === a.length - 1 || (a[k - 1] && a[k - 1].t === 'hr'))));
}
// Texto plano de un bloque (para traducirlo)
const runsText = (rs) => rs.map((r) => r.text).join('').trim();

module.exports = { newsUrl, parse, toText, firstImage, isPatch, steamAppOf, pickGames, toBlocks, runsText };
