// Rendimiento para el overlay: CPU, RAM, GPU (uso, VRAM y temperatura) del equipo y del juego en curso.
// Todo se lee directamente de Windows con koffi (sin PowerShell): GetSystemTimes, GlobalMemoryStatusEx, los contadores
// «GPU Engine» / «GPU Process Memory» (los mismos del Administrador de tareas) y D3DKMT para la temperatura de la GPU.
// Solo se consulta mientras el overlay está abierto (main.js llama a sample() cada segundo).
let api; // undefined: sin cargar · null: no disponible
let loadError = '';
function load() {
  if (api !== undefined) return api;
  api = null;
  if (process.platform !== 'win32') { loadError = 'solo Windows'; return api; }
  try {
    const koffi = require('koffi');
    const k = koffi.load('kernel32.dll');
    const FT = koffi.struct('PERF_FT', { lo: 'uint32', hi: 'uint32' });
    const MEM = koffi.struct('PERF_MEMEX', { len: 'uint32', load: 'uint32', total: 'uint64', avail: 'uint64', tp: 'uint64', ap: 'uint64', tv: 'uint64', av: 'uint64', ae: 'uint64' });
    const PMC = koffi.struct('PERF_PMC', { cb: 'uint32', faults: 'uint32', peakWs: 'uintptr_t', ws: 'uintptr_t', a: 'uintptr_t', b: 'uintptr_t', c: 'uintptr_t', d: 'uintptr_t', pf: 'uintptr_t', peakPf: 'uintptr_t' });
    const a = {
      koffi,
      sysTimes: k.func('int __stdcall GetSystemTimes(_Out_ PERF_FT *idle, _Out_ PERF_FT *kern, _Out_ PERF_FT *user)'),
      mem: k.func('int __stdcall GlobalMemoryStatusEx(_Inout_ PERF_MEMEX *m)'),
      open: k.func('void * __stdcall OpenProcess(uint32 access, int inherit, uint32 pid)'),
      close: k.func('int __stdcall CloseHandle(void *h)'),
      procTimes: k.func('int __stdcall GetProcessTimes(void *h, _Out_ PERF_FT *c, _Out_ PERF_FT *e, _Out_ PERF_FT *k, _Out_ PERF_FT *u)'),
      procMem: k.func('int __stdcall K32GetProcessMemoryInfo(void *h, _Inout_ PERF_PMC *m, uint32 cb)'),
      PMC, MEM,
      cores: require('os').cpus().length || 1,
    };
    try { // contadores de la GPU
      const p = koffi.load('pdh.dll');
      a.pdhOpen = p.func('uint32 __stdcall PdhOpenQueryW(void *src, uintptr_t user, _Out_ void **q)');
      a.pdhAdd = p.func('uint32 __stdcall PdhAddEnglishCounterW(void *q, str16 path, uintptr_t user, _Out_ void **c)');
      a.pdhCollect = p.func('uint32 __stdcall PdhCollectQueryData(void *q)');
      a.pdhArr = p.func('uint32 __stdcall PdhGetFormattedCounterArrayW(void *c, uint32 fmt, _Inout_ uint32 *size, _Out_ uint32 *count, void *buf)');
      a.ITEM = koffi.struct('PERF_PDHITEM', { name: 'str16', status: 'uint32', value: 'double' });
    } catch { /* sin GPU */ }
    try { // temperatura y memoria total de la GPU
      const g = koffi.load('gdi32.dll');
      a.ADI = koffi.struct('PERF_ADI', { h: 'uint32', lo: 'uint32', hi: 'int32', src: 'uint32', pr: 'int32' });
      a.ENUM = koffi.struct('PERF_ENUM2', { n: 'uint32', p: 'void *' });
      a.QAI = koffi.struct('PERF_QAI', { h: 'uint32', type: 'uint32', data: 'void *', size: 'uint32' });
      a.kmtEnum = g.func('int32 __stdcall D3DKMTEnumAdapters2(_Inout_ PERF_ENUM2 *e)');
      a.kmtQuery = g.func('int32 __stdcall D3DKMTQueryAdapterInfo(PERF_QAI *q)');
    } catch { /* sin temperatura */ }
    api = a;
  } catch (e) { api = null; loadError = e && e.message ? e.message : String(e); }
  return api;
}
const ft = (f) => f.hi * 4294967296 + f.lo; // FILETIME en unidades de 100 ns

// ---- GPU: adaptador principal (el de más memoria dedicada) ----
const hex8 = (n) => (n >>> 0).toString(16).toUpperCase().padStart(8, '0'); // como en los nombres de los contadores: luid_0x00000000_0x0000DF54
let gpu; // undefined: sin buscar · null: no hay
function findGpu(a) {
  if (gpu !== undefined) return gpu;
  gpu = null;
  if (!a.kmtEnum) return gpu;
  try {
    const e = { n: 0, p: null };
    if (a.kmtEnum(e) !== 0 || !e.n) return gpu;
    const buf = Buffer.alloc(20 * e.n); e.p = buf;
    if (a.kmtEnum(e) !== 0) return gpu;
    for (const ad of a.koffi.decode(buf, a.koffi.array(a.ADI, e.n))) {
      const seg = Buffer.alloc(24); // D3DKMT_SEGMENTSIZEINFO (KMTQAITYPE_GETSEGMENTSIZE = 3)
      if (a.kmtQuery({ h: ad.h, type: 3, data: seg, size: 24 }) !== 0) continue;
      const ded = Number(seg.readBigUInt64LE(0));
      if (!gpu || ded > gpu.vramTotal) gpu = { h: ad.h, luid: 'luid_0x' + hex8(ad.hi) + '_0x' + hex8(ad.lo), vramTotal: ded };
    }
  } catch { gpu = null; }
  return gpu;
}
function gpuTemp(a, g) {
  try {
    const pd = Buffer.alloc(64); // D3DKMT_ADAPTER_PERFDATA (KMTQAITYPE_ADAPTERPERFDATA = 62): la temperatura va en décimas de grado
    if (a.kmtQuery({ h: g.h, type: 62, data: pd, size: 64 }) !== 0) return null;
    const t = pd.readUInt32LE(56) / 10;
    return t > 0 && t < 150 ? Math.round(t) : null;
  } catch { return null; }
}

// ---- contadores PDH ----
let pdh = null; // { q, eng, pmem, amem }
function pdhInit(a) {
  if (pdh !== null || !a.pdhOpen) return pdh;
  pdh = false;
  try {
    const q = [null]; if (a.pdhOpen(null, 0, q) !== 0) return pdh;
    const c1 = [null], c2 = [null], c3 = [null];
    if (a.pdhAdd(q[0], '\\GPU Engine(*)\\Utilization Percentage', 0, c1) !== 0) return pdh;
    a.pdhAdd(q[0], '\\GPU Process Memory(*)\\Dedicated Usage', 0, c2); // por proceso: lo que gasta el juego
    a.pdhAdd(q[0], '\\GPU Adapter Memory(*)\\Dedicated Usage', 0, c3); // por tarjeta: la VRAM usada de verdad (la del Administrador de tareas)
    a.pdhCollect(q[0]); // la primera lectura solo sirve de referencia
    pdh = { q: q[0], eng: c1[0], pmem: c2[0], amem: c3[0] };
  } catch { pdh = false; }
  return pdh;
}
function pdhItems(a, c) {
  if (!c) return [];
  const size = [0], cnt = [0], FMT = 0x200 | 0x8000; // PDH_FMT_DOUBLE | PDH_FMT_NOCAP100
  a.pdhArr(c, FMT, size, cnt, null);
  if (!size[0]) return [];
  const buf = Buffer.alloc(size[0]);
  if (a.pdhArr(c, FMT, size, cnt, buf) !== 0 || !cnt[0]) return [];
  return a.koffi.decode(buf, a.koffi.array(a.ITEM, cnt[0]));
}
const pidOf = (name) => { const m = /pid_(\d+)/.exec(name); return m ? Number(m[1]) : 0; };

// ---- muestreo ----
let prevSys = null, prevProc = new Map(), prevAt = 0;
function sample(gamePids = []) {
  const a = load(); if (!a) return { ok: false, error: loadError };
  const out = { ok: true };
  const now = Date.now();
  // CPU del equipo
  const i = {}, k = {}, u = {};
  if (a.sysTimes(i, k, u)) {
    const s = { idle: ft(i), total: ft(k) + ft(u) };
    if (prevSys && s.total > prevSys.total) out.cpu = Math.max(0, Math.min(100, Math.round(100 * (1 - (s.idle - prevSys.idle) / (s.total - prevSys.total)))));
    prevSys = s;
  }
  // RAM del equipo
  const m = { len: 64 };
  if (a.mem(m)) { out.ramTotal = Number(m.total); out.ramUsed = Number(m.total) - Number(m.avail); }
  // Juego: CPU y RAM de sus procesos
  const pids = [...new Set(gamePids.map(Number).filter((n) => n > 0))];
  const dt = prevAt ? (now - prevAt) * 10000 : 0; // ms → unidades de 100 ns
  const nextProc = new Map();
  let gCpu = 0, gRam = 0, gAny = false, gCpuOk = false;
  for (const pid of pids) {
    const h = a.open(0x1000, 0, pid); // PROCESS_QUERY_LIMITED_INFORMATION
    if (!h) continue;
    try {
      const c = {}, e = {}, kk = {}, uu = {};
      if (a.procTimes(h, c, e, kk, uu)) {
        const t = ft(kk) + ft(uu); nextProc.set(pid, t); gAny = true;
        const p = prevProc.get(pid);
        if (p !== undefined && dt > 0) { gCpu += (t - p) / dt; gCpuOk = true; }
      }
      const pm = { cb: 72 };
      if (a.procMem(h, pm, 72)) { gRam += Number(pm.ws); gAny = true; }
    } finally { a.close(h); }
  }
  prevProc = nextProc; prevAt = now;
  // GPU
  const g = findGpu(a), q = pdhInit(a);
  if (g) { out.vramTotal = g.vramTotal; const t = gpuTemp(a, g); if (t != null) out.gpuTemp = t; }
  let gGpu = null, gVram = 0;
  if (q && a.pdhCollect(q.q) === 0) {
    const set = new Set(pids);
    const eng = new Map(), gEng = new Map();
    for (const it of pdhItems(a, q.eng)) {
      if (g && !it.name.includes(g.luid)) continue;
      const key = it.name.replace(/^pid_\d+_/, '').replace(/_engtype_.*$/, ''); // motor (luid_…_phys_0_eng_N)
      eng.set(key, (eng.get(key) || 0) + it.value);
      if (set.has(pidOf(it.name))) gEng.set(key, (gEng.get(key) || 0) + it.value);
    }
    if (eng.size) out.gpu = Math.min(100, Math.round(Math.max(...eng.values())));
    if (pids.length) gGpu = gEng.size ? Math.min(100, Math.round(Math.max(...gEng.values()))) : 0;
    // VRAM usada: el contador de la tarjeta. Sumar la de cada proceso contaba varias veces la memoria compartida
    // entre programas (el juego, el overlay, Wallpaper Engine…) y podía pasar del total (p. ej. 16/12 GB)
    let used = 0;
    for (const it of pdhItems(a, q.amem)) if (!g || it.name.includes(g.luid)) used += it.value;
    for (const it of pdhItems(a, q.pmem)) {
      if (g && !it.name.includes(g.luid)) continue;
      if (set.has(pidOf(it.name))) gVram += it.value;
    }
    if (used) out.vramUsed = g && g.vramTotal ? Math.min(used, g.vramTotal) : used;
  }
  if (pids.length && (gAny || gGpu)) {
    out.game = { ram: gRam || null, cpu: gCpuOk ? Math.min(100, Math.round(100 * gCpu / a.cores)) : null, gpu: gGpu, vram: gVram || null };
  }
  return out;
}

module.exports = { sample, available: () => !!load(), error: () => loadError };
