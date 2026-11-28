// Llamadas directas a Windows, sin abrir PowerShell (con koffi): ventana activa, mandos XInput, lista de procesos y teclas
// de volumen. Antes cada una de estas cosas era un PowerShell oculto, que gasta ~85 MB y a quien lo ve le puede parecer sospechoso.
// Si koffi no se pudiera cargar, `available()` devuelve false y main.js usa el método antiguo con PowerShell.
const path = require('path');

let api; // undefined: aún sin cargar · null: no disponible
let loadError = '';
function load() {
  if (api !== undefined) return api;
  api = null;
  if (process.platform !== 'win32') { loadError = 'solo Windows'; return api; }
  try {
    const koffi = require('koffi');
    const u = koffi.load('user32.dll'), k = koffi.load('kernel32.dll');
    let x = null; try { x = koffi.load('xinput1_4.dll'); } catch { /* Windows sin XInput 1.4 */ }
    api = {
      fg: u.func('void * __stdcall GetForegroundWindow()'),
      winPid: u.func('uint32 __stdcall GetWindowThreadProcessId(void *h, _Out_ uint32 *pid)'),
      open: k.func('void * __stdcall OpenProcess(uint32 access, int inherit, uint32 pid)'),
      query: k.func('int __stdcall QueryFullProcessImageNameW(void *h, uint32 flags, void *buf, _Inout_ uint32 *size)'),
      close: k.func('int __stdcall CloseHandle(void *h)'),
      enumProcs: k.func('int __stdcall K32EnumProcesses(void *ids, uint32 cb, _Out_ uint32 *needed)'),
      keybd: u.func('void __stdcall keybd_event(uint8 vk, uint8 scan, uint32 flags, uintptr_t extra)'),
      xget: x ? x.func('uint32 __stdcall XInputGetState(uint32 index, void *state)') : null,
      // XInputGetStateEx (sin nombre, ordinal 100): igual que la anterior pero también da el botón Guía
      xgetEx: x ? (() => { try { return x.func(100, 'uint32', ['uint32', 'void *']); } catch { return null; } })() : null,
    };
  } catch (e) { api = null; loadError = e && e.message ? e.message : String(e); }
  return api;
}
const available = () => !!load();
const error = () => loadError;

const PROCESS_QUERY_LIMITED_INFORMATION = 0x1000;
const pathBuf = Buffer.alloc(2048);
// Ruta del ejecutable de un proceso (o null si Windows no la deja leer)
function pathOf(pid) {
  const a = load(); if (!a || !pid) return null;
  const h = a.open(PROCESS_QUERY_LIMITED_INFORMATION, 0, pid);
  if (!h) return null;
  try { const size = [1024]; return a.query(h, 0, pathBuf, size) ? pathBuf.toString('utf16le', 0, size[0] * 2) : null; }
  finally { a.close(h); }
}
// Ventana en primer plano: { pid, path }
function foreground() {
  const a = load(); if (!a) return null;
  const pid = [0];
  a.winPid(a.fg(), pid);
  return { pid: pid[0], path: pathOf(pid[0]) };
}
// Procesos con ruta legible: [{ pid, name, path }] (lo mismo que daba WMI, y más rápido)
let idsBuf = Buffer.alloc(4096 * 4);
function processes() {
  const a = load(); if (!a) return null;
  const need = [0];
  for (;;) {
    if (!a.enumProcs(idsBuf, idsBuf.length, need)) return [];
    if (need[0] < idsBuf.length) break;
    idsBuf = Buffer.alloc(idsBuf.length * 2); // hay más procesos de los que cabían
  }
  const out = [];
  for (let i = 0; i < need[0] / 4; i++) {
    const pid = idsBuf.readUInt32LE(i * 4); if (!pid) continue;
    const p = pathOf(pid);
    if (p) out.push({ pid, name: path.win32.basename(p), path: p });
  }
  return out;
}
// Estado de un mando XInput (0–3): { buttons, lt, rt, lx, ly } o null si no está conectado. `guide`: incluye el botón Guía (0x400)
const padBuf = Buffer.alloc(16);
function pad(i, guide) {
  const a = load(); if (!a || !a.xget) return null;
  const fn = guide && a.xgetEx ? a.xgetEx : a.xget;
  padBuf.fill(0);
  if (fn(i, padBuf) !== 0) return null;
  return { buttons: padBuf.readUInt16LE(4), lt: padBuf[6], rt: padBuf[7], lx: padBuf.readInt16LE(8), ly: padBuf.readInt16LE(10) };
}
const padsSupported = () => { const a = load(); return !!(a && a.xget); };
// Pulsa una tecla virtual `n` veces (teclas multimedia de volumen: 0xAF sube, 0xAE baja, 0xAD silencia)
function pressKey(vk, n = 1) {
  const a = load(); if (!a) return false;
  for (let k = 0; k < n; k++) { a.keybd(vk, 0, 0, 0); a.keybd(vk, 0, 2, 0); }
  return true;
}

module.exports = { available, error, foreground, pathOf, processes, pad, padsSupported, pressKey };
