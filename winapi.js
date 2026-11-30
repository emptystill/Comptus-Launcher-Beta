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
    const nt = koffi.load('ntdll.dll');
    let x = null; try { x = koffi.load('xinput1_4.dll'); } catch { /* Windows sin XInput 1.4 */ }
    api = {
      fg: u.func('void * __stdcall GetForegroundWindow()'),
      winPid: u.func('uint32 __stdcall GetWindowThreadProcessId(void *h, _Out_ uint32 *pid)'),
      open: k.func('void * __stdcall OpenProcess(uint32 access, int inherit, uint32 pid)'),
      query: k.func('int __stdcall QueryFullProcessImageNameW(void *h, uint32 flags, void *buf, _Inout_ uint32 *size)'),
      close: k.func('int __stdcall CloseHandle(void *h)'),
      enumProcs: k.func('int __stdcall K32EnumProcesses(void *ids, uint32 cb, _Out_ uint32 *needed)'),
      suspend: nt.func('int32 __stdcall NtSuspendProcess(void *h)'),
      resume: nt.func('int32 __stdcall NtResumeProcess(void *h)'),
      setFg: u.func('int __stdcall SetForegroundWindow(void *h)'),
      isWin: u.func('int __stdcall IsWindow(void *h)'),
      winRect: u.func('int __stdcall GetWindowRect(void *h, void *r)'),
      showWin: u.func('int __stdcall ShowWindow(void *h, int cmd)'),
      isIconic: u.func('int __stdcall IsIconic(void *h)'),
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

// La ventana que está delante (para devolverle el foco más tarde) y devolvérselo: { h, pid }
function foregroundWindow() { const a = load(); if (!a) return null; const h = a.fg(); if (!h) return null; const pid = [0]; a.winPid(h, pid); return { h, pid: pid[0] }; }
// Congelar / reanudar un proceso entero (todos sus hilos). Devuelve true si Windows lo hizo
const PROCESS_SUSPEND_RESUME = 0x0800;
function suspendProcess(pid, on) {
  const a = load(); if (!a || !pid) return false;
  const h = a.open(PROCESS_SUSPEND_RESUME, 0, pid); if (!h) return false;
  try { return (on ? a.suspend(h) : a.resume(h)) === 0; } catch { return false; } finally { a.close(h); }
}
// Devolver el foco a una ventana. Windows a veces no deja cambiarlo («bloqueo de primer plano»): se reintenta tras pulsar y
// soltar Alt (lo que Windows acepta como gesto del usuario) y, si la ventana se minimizó, se restaura
function focusWindow(w) {
  const a = load(); if (!a || !w || !w.h) return false;
  try {
    if (!a.isWin(w.h)) return false;
    if (a.isIconic(w.h)) a.showWin(w.h, 9); // SW_RESTORE
    if (a.setFg(w.h)) { const f = a.fg(); if (f && koffiAddr(f) === koffiAddr(w.h)) return true; }
    a.keybd(0x12, 0, 0, 0); a.keybd(0x12, 0, 2, 0); // Alt abajo / arriba
    return !!a.setFg(w.h);
  } catch { return false; }
}
const koffiAddr = (p) => { try { return require('koffi').address(p); } catch { return p; } };
// Rectángulo de una ventana en píxeles de pantalla: { x, y, width, height } o null
const rectBuf = Buffer.alloc(16);
function windowRect(w) {
  const a = load(); if (!a || !w || !w.h) return null;
  try { if (!a.winRect(w.h, rectBuf)) return null; const l = rectBuf.readInt32LE(0), t = rectBuf.readInt32LE(4), r = rectBuf.readInt32LE(8), b = rectBuf.readInt32LE(12); return { x: l, y: t, width: r - l, height: b - t }; } catch { return null; }
}
module.exports = { available, error, foreground, foregroundWindow, focusWindow, windowRect, suspendProcess, pathOf, processes, pad, padsSupported, pressKey };
