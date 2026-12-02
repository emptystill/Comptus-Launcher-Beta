// Sincronizar entre PCs a través de una carpeta compartida (OneDrive, Google Drive, Dropbox, una carpeta de red…).
// Sin servidor: cada PC escribe SOLO su propio archivo, «<carpeta>/Comptus Sync/<id del PC>.json», y lee los de los demás.
// Así el servicio de la nube nunca ve dos PCs escribiendo el mismo archivo (no hay «conflictos» de OneDrive).
//
// Qué se sincroniza: lo que decides tú en cada juego (favorito, oculto, estado, notas, etiquetas, nombre, uniones,
// posición del logotipo…), el tiempo jugado y las sesiones, tus colecciones, temas y ajustes de aspecto.
// Qué NO: rutas de este PC (carpetas de bibliotecas, juegos locales, imágenes propias), sesiones de Epic/Xbox
// (van cifradas con la cuenta de Windows de cada PC), claves de API, cachés (información, logros) ni la ventana.
//
// Cómo se combinan los cambios: cada valor lleva la hora en que cambió (se detecta comparando con la última
// sincronización) y gana el más reciente. El tiempo jugado y la última partida se quedan con el mayor, y las
// sesiones se juntan (sin repetir).
const fs = require('fs');
const path = require('path');

const FORMAT = 1;
const DIR = 'Comptus Sync';
const META_KEYS = ['favorite', 'hidden', 'notes', 'status', 'tags', 'accent', 'name', 'logoPos', 'logoSize', 'logoX', 'logoY', 'logoOff', 'colorMode', 'prefer', 'noMerge', 'mergeWith', 'heroPos'];
const META_MAX = ['playTime', 'lastPlayed']; // se quedan con el mayor
const SETTING_KEYS = ['theme', 'myThemes', 'collections', 'cardSize', 'cardSizes', 'cardShape', 'cardView', 'hideNames', 'wideLogos', 'boxTransp',
  'transitions', 'autoBgColors', 'gameBg', 'autoCollBg', 'autoTheme', 'sizeAnim', 'onlyInstalled', 'diceMode', 'diceSkip', 'hotkeys', 'padOverlay',
  'padOverlayBtns', 'overlay', 'overlayAny', 'overlayPerf', 'overlayFreeze', 'newsNotify', 'eventNotify', 'wishNotify', 'freeNotify', 'freeNotifyDlc', 'nowPlaying',
  'gameMode', 'cleanAge', 'sgdbKinds', 'sgdbReplace', 'couch', 'showOwned', 'ubisoftViaStore', 'navCollapsed', 'filterOpen', 'sideMini', 'achRing', 'cardPreview', 'cardTilt', 'bgMotion', 'uiFont', 'uiSound', 'shotFormat', 'uiGrad', 'sideDock', 'fxMine', 'bgMotionGame'];

const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const isLocalId = (id) => /^local:/.test(id); // los juegos locales tienen otro id (y otra ruta) en cada PC

// Valores sincronizables del almacén, como mapa plano: «m|id|clave» y «s|clave»
function flatten(store) {
  const out = {};
  for (const [id, m] of Object.entries(store.meta || {})) {
    if (!isObj(m) || isLocalId(id)) continue;
    for (const k of META_KEYS) if (m[k] != null && m[k] !== false && m[k] !== '') out[`m|${id}|${k}`] = m[k];
  }
  const st = store.settings || {};
  for (const k of SETTING_KEYS) if (st[k] !== undefined) out[`s|${k}`] = st[k];
  return out;
}

// Marca con la hora actual lo que cambió desde la última sincronización (también lo que se borró: queda como null)
// La primera vez (PC recién unido) lo de este PC se marca como «muy antiguo» (1): manda lo que ya hay en la carpeta
// y solo se añade lo que los demás no tienen. Si no, el tema o las colecciones por defecto de un PC nuevo pisarían las tuyas.
function stampChanges(state, cur, now) {
  const first = !state.last, last = state.last || {}, stamps = { ...(state.stamps || {}) };
  for (const k of new Set([...Object.keys(cur), ...Object.keys(last)])) {
    if (first) { if (!stamps[k]) stamps[k] = 1; } else if (!same(cur[k], last[k])) stamps[k] = now;
  }
  return stamps;
}

// Aplica un valor «m|id|clave» / «s|clave» al almacén (null = quitarlo)
function applyValue(store, key, v) {
  const [kind, a, b] = key.split('|');
  if (kind === 's') {
    if (!SETTING_KEYS.includes(a)) return;
    if (v == null) delete store.settings[a]; else store.settings[a] = v;
  } else if (kind === 'm') {
    if (!META_KEYS.includes(b) || isLocalId(a)) return;
    const m = { ...(store.meta[a] || {}) };
    if (v == null) delete m[b]; else m[b] = v;
    store.meta[a] = m;
  }
}

// Lee los archivos de los demás PCs
function readOthers(folder, myId) {
  const dir = path.join(folder, DIR);
  const out = [];
  let files = [];
  try { files = fs.readdirSync(dir).filter((f) => /\.json$/i.test(f)); } catch { return out; }
  for (const f of files) {
    if (f.toLowerCase() === (myId + '.json').toLowerCase()) continue;
    try {
      const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      if (j && j.app === 'Comptus' && j.format <= FORMAT && j.pc && j.pc !== myId && isObj(j.values)) out.push(j);
    } catch { /* a medio subir o dañado: se mira en la próxima */ }
  }
  return out;
}

// Una pasada completa: marca los cambios propios, combina con los demás PCs y prepara el archivo propio.
// `store` se modifica en el sitio. Devuelve { changed, state, file, others }
function syncOnce({ store, state, folder, myId, pcName, now = Date.now() }) {
  if (!isObj(store.meta)) store.meta = {};
  if (!isObj(store.settings)) store.settings = {};
  const first = !state.last;
  let stamps = stampChanges(state, flatten(store), now);
  const others = readOthers(folder, myId);
  const changed = { meta: false, settings: false, sessions: false };
  for (const o of others) {
    for (const [k, pair] of Object.entries(o.values)) {
      if (!Array.isArray(pair) || pair.length !== 2) continue;
      const [ts, v] = pair;
      if (!(first ? Number(ts) >= (stamps[k] || 0) : Number(ts) > (stamps[k] || 0))) continue; // gana el cambio más reciente (al unirse, en empate, lo de la carpeta)
      const cur = flatten({ meta: { [k.split('|')[1]]: store.meta[k.split('|')[1]] }, settings: store.settings })[k];
      stamps[k] = Number(ts);
      if (same(cur, v == null ? undefined : v)) continue;
      applyValue(store, k, v);
      if (k[0] === 's') changed.settings = true; else changed.meta = true;
    }
    // tiempo jugado y última partida: el mayor
    for (const [id, pm] of Object.entries(isObj(o.maxes) ? o.maxes : {})) {
      if (isLocalId(id) || !isObj(pm)) continue;
      for (const k of META_MAX) {
        const v = Number(pm[k]) || 0, cur = Number((store.meta[id] || {})[k]) || 0;
        if (v > cur) { store.meta[id] = { ...(store.meta[id] || {}), [k]: v }; changed.meta = true; }
      }
    }
    // sesiones: se juntan sin repetir (mismo juego y misma hora de inicio)
    if (Array.isArray(o.sessions) && o.sessions.length) {
      const mine = Array.isArray(store.sessions) ? store.sessions : [];
      const seen = new Set(mine.map((x) => x.id + '|' + x.s));
      const add = o.sessions.filter((x) => isObj(x) && x.id && !isLocalId(x.id) && Number.isFinite(x.s) && Number.isFinite(x.m) && !seen.has(x.id + '|' + x.s));
      if (add.length) { store.sessions = [...mine, ...add].sort((a, b) => a.s - b.s); changed.sessions = true; }
    }
  }
  const cur = flatten(store);
  // archivo de este PC: cada valor con la hora en que cambió (los borrados van como null para que los demás también los quiten)
  const values = {};
  for (const [k, ts] of Object.entries(stamps)) values[k] = [ts, cur[k] === undefined ? null : cur[k]];
  const maxes = {};
  for (const [id, m] of Object.entries(store.meta)) {
    if (isLocalId(id) || !isObj(m)) continue;
    const e = {}; for (const k of META_MAX) if (Number(m[k]) > 0) e[k] = Number(m[k]);
    if (Object.keys(e).length) maxes[id] = e;
  }
  const file = { app: 'Comptus', format: FORMAT, pc: myId, name: pcName, at: now, values, maxes,
    sessions: (store.sessions || []).filter((x) => x && x.id && !isLocalId(x.id)) };
  // limpieza: los borrados de hace más de 90 días ya los vieron todos
  for (const [k, ts] of Object.entries(stamps)) if (cur[k] === undefined && now - ts > 90 * 864e5) delete stamps[k];
  return { changed, state: { last: cur, stamps }, file, others: others.map((o) => ({ name: o.name || 'Otro PC', at: o.at || 0 })) };
}

// Escribe el archivo propio sin dejarlo a medias (temporal + renombrar)
function writeOwn(folder, myId, file) {
  const dir = path.join(folder, DIR);
  fs.mkdirSync(dir, { recursive: true });
  const dest = path.join(dir, myId + '.json'), tmp = dest + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(file));
  fs.renameSync(tmp, dest);
  return dest;
}
// Fecha de modificación más reciente de los archivos de los demás (para saber si hay algo nuevo sin leerlos)
function othersStamp(folder, myId) {
  let max = 0;
  try {
    const dir = path.join(folder, DIR);
    for (const f of fs.readdirSync(dir)) if (/\.json$/i.test(f) && f.toLowerCase() !== (myId + '.json').toLowerCase()) max = Math.max(max, fs.statSync(path.join(dir, f)).mtimeMs);
  } catch {}
  return max;
}

module.exports = { syncOnce, writeOwn, othersStamp, flatten, DIR, META_KEYS, SETTING_KEYS };
