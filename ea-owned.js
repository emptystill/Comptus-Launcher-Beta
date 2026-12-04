// Juegos de tu cuenta de EA (EA app) aunque no estén instalados.
// EA no tiene una API pública: se usa lo mismo que la EA app y otros lanzadores (Legion Launch, la integración de GOG
// Galaxy). 1) Inicias sesión en ea.com en tu navegador (EA bloquea las ventanas dentro de otras aplicaciones).
// 2) Con esa sesión, accounts.ea.com muestra un permiso temporal (access_token, ~1 hora) que pegas en Comptus.
// 3) Con el permiso, la API GraphQL de la EA app («Juno») devuelve los juegos de tu cuenta; la lista se guarda.
// Al no ser oficial, EA puede cambiarlo: los errores se devuelven con un texto claro y nada se rompe.
// `request(url, {headers})` se inyecta y devuelve { status, json }.

const SIGNIN_URL = 'https://www.ea.com/login';
// con la sesión de ea.com abierta en el navegador, responde con un JSON con el access_token
const TOKEN_URL = 'https://accounts.ea.com/connect/auth?client_id=ORIGIN_JS_SDK&response_type=token&redirect_uri=nucleus:rest&release_type=prod&prompt=none';
const GRAPHQL = 'https://service-aggregation-layer.juno.ea.com/graphql';
const PAGE = 100, MAX_PAGES = 30;

// Texto de la página de accounts.ea.com -> { token, expires } o { error }
function parseToken(text) {
  const raw = String(text || '').trim(); const m = raw.match(/\{[\s\S]*\}/); // por si se copia algo de más alrededor
  let j = null; try { j = JSON.parse(m ? m[0] : raw); } catch { return { error: '' }; }
  if (j && j.access_token) return { token: String(j.access_token), expires: Date.now() + (Number(j.expires_in) || 3600) * 1000 - 60000 };
  return { error: (j && (j.error_description || j.error)) || '' };
}

// Consulta completa (con tipo de juego y forma de compra) y, si EA la rechaza, una mínima
const fields = (full) => `items { originOfferId product { name ${full ? 'gameSlug baseItem { gameType } gameProductUser { ownershipMethods }' : 'baseItem { gameType }'} } }`;
const query = (full, next, store) => `query { me { ownedGameProducts(storefronts: [${store}], locale: "DEFAULT", paging: {limit: ${PAGE}${next ? `, next: "${String(next).replace(/"/g, '')}"` : ''}}, productFound: true, downloadableOnly: false, entitlementEnabled: true, platforms: [PC]) { next ${fields(full)} } } }`;

const EXTRA = /DLC|EXTRA|ADDON|ADD_ON|EXPANSION|ULC|SOUNDTRACK|DEMO|TRIAL/i;
const cleanName = (s) => String(s || '').replace(/[™®©]/g, '').replace(/\s+/g, ' ').trim();
const norm = (s) => cleanName(s).toLowerCase().replace(/[^a-z0-9]+/g, '');

async function page(token, request, full, next, store) {
  let r;
  try { r = await request(`${GRAPHQL}?query=${encodeURIComponent(query(full, next, store))}`, { headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' } }); }
  catch { return { code: 'net', error: 'No se pudo conectar con EA. Revisa tu conexión.' }; }
  if (r.status === 401 || r.status === 403) return { code: 'expired', error: 'EA cerró la sesión. Vuelve a iniciar sesión en Configuración > EA app.' };
  const errs = r.json && Array.isArray(r.json.errors) ? r.json.errors.map((e) => e && e.message).filter(Boolean).join('; ') : '';
  const data = r.json && r.json.data && r.json.data.me && r.json.data.me.ownedGameProducts;
  if (!data) return { code: 'api', error: `EA respondió con un error (${r.status}${errs ? ': ' + errs.slice(0, 200) : ''}). Puede que EA haya cambiado su sistema.` };
  return { items: Array.isArray(data.items) ? data.items : [], next: data.next || '' };
}

// Juegos de una tienda: los comprados en EA y los de EA comprados en Steam o Epic (vinculados a tu cuenta de EA)
async function fetchStore(token, request, store, state) {
  let first = await page(token, request, state.full, '', store);
  if (first.code === 'api' && state.full) { state.full = false; first = await page(token, request, false, '', store); } // campos que EA ya no acepta
  if (first.code) return first;
  const all = [...first.items];
  let next = first.next;
  for (let i = 1; next && i < MAX_PAGES; i++) {
    const p = await page(token, request, state.full, next, store);
    if (p.code) break; // nos quedamos con lo que hay
    all.push(...p.items); next = p.next;
  }
  return { items: all };
}

// Devuelve { games: [{ offerId, name, slug, via? }] } o { code, error }. «via» (steam/epic): comprado en esa tienda; Comptus
// lo une a la ficha de esa tienda (con el icono de EA al lado) y se juega desde allí
async function fetchOwnedEa({ token, request }) {
  if (!token) return { code: 'expired', error: 'Inicia sesión en EA (Configuración > EA app).' };
  const state = { full: true };
  const games = [], seen = new Set();
  for (const [store, via] of [['EA', ''], ['STEAM', 'steam'], ['EPIC', 'epic']]) {
    const r = await fetchStore(token, request, store, state);
    if (r.code) { if (store === 'EA') return r; continue; } // las de otras tiendas son un extra: si fallan, se sigue
    for (const it of r.items) {
      const p = it && it.product; const name = cleanName(p && p.name);
      if (!name || !it.originOfferId) continue;
      const type = (p.baseItem && p.baseItem.gameType) || '';
      if (type && EXTRA.test(type)) continue; // contenido extra, demos
      const how = (p.gameProductUser && p.gameProductUser.ownershipMethods) || [];
      if (Array.isArray(how) && how.length && how.every((m) => /XGP_VAULT|VAULT/i.test(String(m)))) continue; // solo por EA Play: no es tuyo
      const k = norm(name); if (seen.has(k)) continue; seen.add(k);
      games.push({ offerId: String(it.originOfferId), name, ...(p.gameSlug ? { slug: String(p.gameSlug) } : {}), ...(via ? { via } : {}) });
    }
  }
  return { games };
}

// Lista guardada -> juegos sin instalar (se omiten los que ya están instalados, comparando por nombre)
function eaOwnedToGames(list, installedNames) {
  const out = [];
  for (const o of list || []) {
    if (!o || !o.offerId || !o.name) continue;
    if (installedNames && installedNames.has(norm(o.name))) continue;
    out.push({
      id: `ea:offer:${o.offerId}`, source: 'ea', name: o.name, installed: false, cover: null,
      // comprado en Steam o Epic: se une a la ficha de esa tienda y se juega desde allí (como los de Ubisoft vinculados)
      ...(o.via ? { viaStore: true } : { installUri: `origin2://game/launch?offerIds=${encodeURIComponent(o.offerId)}&autoDownload=1` }), // la EA app lo descarga
    });
  }
  return out;
}

module.exports = { SIGNIN_URL, TOKEN_URL, parseToken, fetchOwnedEa, eaOwnedToGames, norm };
