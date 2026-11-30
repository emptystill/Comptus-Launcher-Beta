// Modo juego: mientras juegas, Windows pasa al plan de energía «Alto rendimiento» y al cerrar el juego vuelve al que tenías.
// Usa powercfg (incluido en Windows). Si Comptus se cerrara a mitad de partida, el plan anterior se recuerda y se repone al abrirlo.
const { execFile } = require('child_process');

const HIGH = '8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c';     // Alto rendimiento
const ULTIMATE = 'e9a42b02-d5df-448d-aa00-03f14749eb61'; // Máximo rendimiento (solo algunos Windows lo muestran)
const GUID_RE = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;

function powercfg(args) {
  return new Promise((resolve) => {
    execFile('powercfg', args, { windowsHide: true, timeout: 8000 }, (err, out) => resolve(err ? null : String(out || '')));
  });
}
async function activeScheme() { const out = await powercfg(['/getactivescheme']); const m = out && GUID_RE.exec(out); return m ? m[1].toLowerCase() : null; }
// Planes que hay en este PC: [{ guid, name, active }]
async function schemes() {
  const out = await powercfg(['/list']); if (!out) return [];
  const seen = new Set(), list = [];
  for (const line of out.split(/\r?\n/)) {
    const m = GUID_RE.exec(line); if (!m) continue;
    const guid = m[1].toLowerCase(); if (seen.has(guid)) continue; seen.add(guid);
    const n = /\(([^)]*)\)/.exec(line);
    list.push({ guid, name: n ? n[1] : guid, active: /\*\s*$/.test(line) });
  }
  return list;
}
// El plan de rendimiento de este PC: «Máximo rendimiento» si existe, si no «Alto rendimiento»
async function perfScheme() {
  const l = await schemes();
  return (l.find((x) => x.guid === ULTIMATE) || l.find((x) => x.guid === HIGH) || {}).guid || null;
}
async function setScheme(guid) { return (await powercfg(['/setactive', guid])) !== null; }

// Tiempos de inactividad (apagar la pantalla, suspender, hibernar) de un plan, con corriente (ac) y con batería (dc), en segundos.
// El plan de rendimiento trae los suyos (Alto rendimiento: pantalla a los 15 min) y al cambiar de plan las pantallas se
// apagaban jugando aunque tu plan normal no las apague nunca: el modo juego solo debe cambiar el rendimiento.
const IDLE = [['SUB_VIDEO', 'VIDEOIDLE'], ['SUB_SLEEP', 'STANDBYIDLE'], ['SUB_SLEEP', 'HIBERNATEIDLE']];
async function readIdle(guid) {
  const r = {};
  for (const [sub, key] of IDLE) {
    const out = await powercfg(['/query', guid, sub, key]); if (!out) continue;
    // las dos últimas líneas con «0x…» son los valores actuales con corriente y con batería (vale en cualquier idioma)
    const v = out.split(/\r?\n/).map((l) => /:\s*0x([0-9a-f]+)\s*$/i.exec(l)).filter(Boolean).map((m) => parseInt(m[1], 16));
    if (v.length >= 2) r[key] = { sub, ac: v[v.length - 2], dc: v[v.length - 1] };
  }
  return r;
}
async function writeIdle(guid, vals) {
  let ok = true;
  for (const [key, x] of Object.entries(vals || {})) {
    if (!x || !Number.isFinite(x.ac) || !Number.isFinite(x.dc) || !/^SUB_(VIDEO|SLEEP)$/.test(x.sub) || !IDLE.some((i) => i[1] === key)) continue;
    ok = (await powercfg(['/setacvalueindex', guid, x.sub, key, String(x.ac)])) !== null && ok;
    ok = (await powercfg(['/setdcvalueindex', guid, x.sub, key, String(x.dc)])) !== null && ok;
  }
  return ok;
}

module.exports = { activeScheme, schemes, perfScheme, setScheme, readIdle, writeIdle, HIGH, ULTIMATE };
