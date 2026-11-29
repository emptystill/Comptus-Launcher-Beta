// Capturas de pantalla: una carpeta por juego dentro de los datos de la app.
const fs = require('fs');
const path = require('path');

const safe = (id) => String(id || '_otros').replace(/[^a-zA-Z0-9._-]+/g, '_');
const root = (ud) => path.join(ud, 'screenshots');
const dirFor = (ud, id) => path.join(root(ud), safe(id));

function stamp(t) {
  const d = new Date(t), p = (n, l = 2) => String(n).padStart(l, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
}

function save(ud, id, buffer, t = Date.now(), ext = 'jpg') {
  const dir = dirFor(ud, id);
  fs.mkdirSync(dir, { recursive: true });
  const e = ext === 'png' ? 'png' : 'jpg';
  let file = path.join(dir, `${stamp(t)}.${e}`);
  for (let n = 2; fs.existsSync(file); n++) file = path.join(dir, `${stamp(t)}_${n}.${e}`);
  fs.writeFileSync(file, buffer);
  return file;
}

function list(ud, id) {
  const dir = dirFor(ud, id);
  let names = [];
  try { names = fs.readdirSync(dir); } catch { return []; }
  return names.filter((n) => /\.(jpe?g|png)$/i.test(n)).map((n) => {
    const file = path.join(dir, n);
    let time = 0;
    try { time = fs.statSync(file).mtimeMs; } catch { /* ignorar */ }
    return { path: file, time };
  }).sort((a, b) => b.time - a.time || (a.path < b.path ? 1 : -1));
}

// Las últimas capturas de todos los juegos (para el perfil): [{ path, time, folder }], de la más nueva a la más antigua.
// `folder` es el nombre de la carpeta del juego (su id pasado por `safe`).
function recent(ud, limit = 12) {
  let dirs = [];
  try { dirs = fs.readdirSync(root(ud), { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('.')).map((d) => d.name); } catch { return []; } // .thumbs: miniaturas, no capturas
  const out = [];
  for (const folder of dirs) {
    let names = [];
    try { names = fs.readdirSync(path.join(root(ud), folder)); } catch { continue; }
    for (const n of names) {
      if (!/\.(jpe?g|png)$/i.test(n)) continue;
      const file = path.join(root(ud), folder, n);
      let time = 0;
      try { time = fs.statSync(file).mtimeMs; } catch { continue; }
      out.push({ path: file, time, folder });
    }
  }
  out.sort((a, b) => b.time - a.time);
  return limit === Infinity ? out : out.slice(0, Math.max(1, Math.min(60, limit)));
}
// Todas las capturas de todos los juegos, de la más nueva a la más antigua (la galería del perfil)
const all = (ud) => recent(ud, Infinity);
// Miniatura de una captura (para la galería: las PNG pesan 5-10 MB): screenshots/.thumbs/<carpeta>__<archivo>.jpg
const thumbPath = (ud, file) => path.join(root(ud), '.thumbs', path.basename(path.dirname(file)) + '__' + path.basename(file).replace(/\.(jpe?g|png)$/i, '') + '.jpg');
const inShots = (ud, file) => { const r = path.resolve(root(ud)) + path.sep, f = path.resolve(String(file || '')); return f.startsWith(r) && !f.includes(path.sep + '.thumbs' + path.sep) && /\.(jpe?g|png)$/i.test(f) ? f : null; };

// Solo se borra dentro de la carpeta de capturas (nunca una ruta cualquiera)
function remove(ud, file) {
  const r = path.resolve(root(ud)) + path.sep;
  const f = path.resolve(String(file || ''));
  if (!f.startsWith(r) || !/\.(jpe?g|png)$/i.test(f)) return false;
  try { fs.unlinkSync(thumbPath(ud, f)); } catch { /* sin miniatura */ }
  try { fs.unlinkSync(f); return true; } catch { return false; }
}

module.exports = { save, list, recent, all, remove, dirFor, root, safe, thumbPath, inShots };
