const $ = (s) => document.querySelector(s);
let confirming = false, confirmTimer;

function imgUrl(p) {
  if (/^https?:/.test(p)) return p;
  return encodeURI('file:///' + p.replace(/\\/g, '/')).replace(/#/g, '%23').replace(/\?/g, '%3F');
}

function resetExit() {
  confirming = false;
  clearTimeout(confirmTimer);
  $('#bExit').classList.remove('confirm');
  rich($('#bExit'), '[[power]] Cerrar el juego');
}

function draw(st) {
  resetExit();
  if (st.accent) document.documentElement.style.setProperty('--accent', st.accent);
  const g = st.game;
  $('#name').textContent = g ? g.name : 'Ningún juego detectado';
  const status = $('#status');
  status.textContent = g ? 'En ejecución' : 'Los juegos que abras desde el lanzador aparecen aquí';
  status.classList.toggle('on', !!g);
  $('#cover').style.backgroundImage = g && g.cover ? `url("${imgUrl(g.cover)}")` : '';
  $('#bExit').disabled = !g;
  rich($('#bExit'), '[[power]] Cerrar el juego');
  $('#msg').textContent = '';
}

// Reloj, cronómetro de la sesión, tiempo total jugado y batería
let tickT = null, sess = null, totalMin = 0;
const fmtDur = (ms) => { const m = Math.floor(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')} min` : `${m} min`; };
function tick() {
  $('#iClock').textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const run = sess ? Date.now() - sess : 0;
  $('#iSession').textContent = sess ? fmtDur(run) : '—';
  $('#iTotal').textContent = sess || totalMin ? fmtDur(totalMin * 60000 + run) : '—';
}
function startTick() { clearInterval(tickT); tick(); tickT = setInterval(tick, 1000); }
try { if (navigator.getBattery) navigator.getBattery().then((b) => { const f = () => { $('#iBatBox').classList.remove('hidden'); $('#iBat').textContent = Math.round(b.level * 100) + '%' + (b.charging ? ' ⚡' : ''); }; f(); b.addEventListener('levelchange', f); b.addEventListener('chargingchange', f); }).catch(() => {}); } catch {}

// Mezclador: barras de volumen general y por aplicación (el juego primero)
let mixRows = [], mixBusy = false;
function mixIcon(r) { return r.mute ? '🔇' : r.vol < 34 ? '🔈' : r.vol < 67 ? '🔉' : '🔊'; }
function drawMix(items) {
  const box = $('#mixer');
  const master = items.find((x) => x.pid === -1);
  const seen = new Set();
  const apps = items.filter((x) => x.pid > 0 && !/sonidos del sistema|system sounds/i.test(x.name) && !seen.has(x.name) && seen.add(x.name)).sort((a, b) => (b.game - a.game) || (b.active - a.active) || a.name.localeCompare(b.name)).slice(0, 3);
  const list = [master, ...apps].filter(Boolean);
  box.innerHTML = ''; mixRows = [];
  for (const it of list) {
    const row = document.createElement('div');
    row.className = 'mixrow' + (it.game ? ' game' : '') + (it.mute ? ' muted' : '');
    row.dataset.pid = it.pid;
    row.innerHTML = '<div class="mn"></div><input type="range" min="0" max="100" step="1"><span class="mv"></span><button class="mm" tabindex="-1"></button>';
    row.querySelector('.mn').textContent = it.pid === -1 ? 'Volumen general' : it.name;
    const rng = row.querySelector('input'), mv = row.querySelector('.mv'), mm = row.querySelector('.mm');
    const st = { pid: it.pid, vol: Math.round(it.vol), mute: !!it.mute, row, rng, mv, mm, t: 0, last: 0 };
    const paint = () => { rng.value = st.vol; mv.textContent = st.vol + '%'; mm.textContent = mixIcon(st); row.classList.toggle('muted', st.mute); };
    st.paint = paint;
    st.setVol = (v) => {
      st.vol = Math.max(0, Math.min(100, Math.round(v))); paint();
      const now = Date.now(), send = () => { st.last = Date.now(); window.overlay.mixSet(st.pid, st.vol); };
      clearTimeout(st.t);
      if (now - st.last > 80) send(); else st.t = setTimeout(send, 80);
    };
    st.toggle = async () => { const r = await window.overlay.mixMute(st.pid); if (r && r.ok !== false) { st.mute = !st.mute; paint(); } };
    rng.oninput = () => st.setVol(+rng.value);
    mm.onclick = st.toggle;
    paint(); box.appendChild(row); mixRows.push(st);
  }
  box.classList.toggle('hidden', !list.length);
}
function fit() {
  if (document.body.classList.contains('full')) return; // a pantalla completa no hace falta ajustar la ventana
  try { const p = $('#panel'); if (!p.classList.contains('hidden')) window.overlay.resize(p.offsetHeight + 24); } catch {}
}
async function loadMixer() {
  if (mixBusy) return; mixBusy = true;
  try {
    const r = window.overlay.mixList ? await window.overlay.mixList() : { ok: false };
    if (r && r.ok && r.items.length) { drawMix(r.items); $('#volFallback').classList.add('hidden'); }
    else { $('#mixer').classList.add('hidden'); $('#volFallback').classList.remove('hidden'); if (r && r.error) $('#msg').textContent = 'Mezclador no disponible: ' + r.error; }
  } catch { $('#mixer').classList.add('hidden'); $('#volFallback').classList.remove('hidden'); }
  mixBusy = false;
  window.dispatchEvent(new Event('mixready'));
  fit();
}

// Rendimiento: CPU, GPU (con temperatura), RAM y VRAM del equipo, y lo que gasta el juego. Se pide cada segundo solo con el panel abierto
let perfT = null;
const gb = (b) => (b / 1073741824).toFixed(b >= 10 * 1073741824 ? 0 : 1);
const size = (b) => b < 1073741824 ? Math.round(b / 1048576) + ' MB' : gb(b) + ' GB';
function bar(id, pct) { const b = $(id); b.style.width = Math.max(0, Math.min(100, pct || 0)) + '%'; b.className = pct >= 90 ? 'hot' : pct >= 70 ? 'warm' : ''; }
function drawPerf(r) {
  const box = $('#perf');
  if (!r || !r.ok) { const was = !box.classList.contains('hidden'); box.classList.add('hidden'); if (was) fit(); if (r && r.off) stopPerf(); return; }
  const was = box.classList.contains('hidden');
  box.classList.remove('hidden');
  $('#pCpu').textContent = r.cpu != null ? r.cpu + '%' : '—'; bar('#pCpuB', r.cpu);
  $('#pGpu').textContent = r.gpu != null ? r.gpu + '%' + (r.gpuTemp != null ? ' · ' + r.gpuTemp + '°' : '') : (r.gpuTemp != null ? r.gpuTemp + '°' : '—'); bar('#pGpuB', r.gpu);
  $('#pRam').textContent = r.ramTotal ? gb(r.ramUsed) + '/' + gb(r.ramTotal) + ' GB' : '—'; bar('#pRamB', r.ramTotal ? 100 * r.ramUsed / r.ramTotal : 0);
  $('#pVram').textContent = r.vramTotal && r.vramUsed != null ? gb(r.vramUsed) + '/' + gb(r.vramTotal) + ' GB' : '—'; bar('#pVramB', r.vramTotal ? 100 * (r.vramUsed || 0) / r.vramTotal : 0);
  $('#pGpu').title = r.gpuTemp != null ? 'Temperatura de la GPU: ' + r.gpuTemp + ' °C' : '';
  const g = r.game, gl = $('#pGame');
  if (g) {
    const parts = [g.cpu != null && 'CPU ' + g.cpu + '%', g.gpu != null && 'GPU ' + g.gpu + '%', g.ram && 'RAM ' + size(g.ram), g.vram && 'VRAM ' + size(g.vram)].filter(Boolean);
    gl.textContent = parts.length ? 'El juego: ' + parts.join(' · ') : '';
    gl.classList.toggle('hidden', !parts.length);
  } else gl.classList.add('hidden');
  if (was) fit();
}
async function perfTick() { try { drawPerf(await window.overlay.perf()); } catch { drawPerf(null); } }
function startPerf() { stopPerf(); if (!window.overlay.perf) return; perfTick(); perfT = setInterval(perfTick, 1000); }
function stopPerf() { clearInterval(perfT); perfT = null; }
document.addEventListener('visibilitychange', () => { if (document.hidden) stopPerf(); });

// Música (lo que suena en Windows)
function drawMusic(s) {
  const box = $('#music');
  if (!s || !s.has) { box.classList.add('hidden'); fit(); return; }
  box.classList.remove('hidden');
  $('#mTitle').textContent = s.title || 'Sin título';
  $('#mSub').textContent = [s.artist, s.app].filter(Boolean).join(' · ');
  $('#mCover').style.backgroundImage = s.thumb ? `url("${s.thumb}")` : '';
  const pb = $('#mPlay'); pb.replaceChildren(); const ic = document.createElement('i'); ic.dataset.ic = s.playing ? 'pause' : 'play'; pb.append(ic);
  try { if (typeof hydrateIcons === 'function') hydrateIcons(pb); } catch {}
  fit();
}
try { window.overlay.onMedia(drawMusic); } catch {}
for (const [id, c] of [['#mPrev', 'prev'], ['#mPlay', 'toggle'], ['#mNext', 'next']]) $(id).onclick = () => { try { window.overlay.mediaCmd(c); } catch {} };

async function showPanel() {
  document.body.classList.remove('full-out', 'full-in');
  document.body.classList.add('full', 'pre'); // fondo oscuro a pantalla completa con el panel en el centro; «pre»: aún invisible
  clearTimeout(preT); preT = setTimeout(panelShown, 400); // por si no llega el aviso de que ya se ve
  $('#toast').classList.add('hidden');
  $('#panel').classList.remove('hidden');
  try { const st = await window.overlay.getState(); sess = st.sessionStart || null; totalMin = st.playTime || 0; draw(st); } catch {}
  startTick();
  // ya tiene sus datos: que se muestre la ventana; la entrada empieza cuando ya se ve (panelShown), no antes: si empezaba con
  // la ventana aún oculta, al aparecer iba por la mitad y daba un salto
  requestAnimationFrame(() => { try { window.overlay.ready(); } catch {} });
  // lo que puede tardar, cuando ya terminó la entrada
  setTimeout(() => { if (document.body.classList.contains('full')) startPerf(); }, 260);
  setTimeout(() => { if (!document.body.classList.contains('full')) return; try { window.overlay.mediaGet().then(drawMusic).catch(() => {}); } catch {} loadMixer(); }, 320);
}

function showToast(text) {
  clearInterval(tickT); stopPerf();
  document.body.classList.remove('full', 'full-in', 'full-out', 'pre'); clearTimeout(preT);
  $('#panel').classList.add('hidden');
  const t = $('#toast'); t.replaceChildren();
  const parts = String(text).split('\n');
  if (parts.length > 1) { const a = document.createElement('div'), b = document.createElement('div'); a.className = 'tt'; b.className = 'tb'; a.textContent = parts[0]; b.textContent = parts.slice(1).join(' '); t.append(a, b); } else t.textContent = text;
  $('#toast').classList.remove('hidden');
}

window.overlay.onMode((mode, payload) => (mode === 'toast' ? showToast(payload) : mode === 'out' ? panelOut() : mode === 'shown' ? panelShown() : showPanel()));
let preT = null;
function panelShown() { clearTimeout(preT); if (!document.body.classList.contains('pre')) return; document.body.classList.remove('pre'); void document.body.offsetWidth; document.body.classList.add('full-in'); }
function panelOut() { stopPerf(); document.body.classList.remove('full-in'); document.body.classList.add('full-out'); } // salida suave (main oculta la ventana al terminar)

$('#bShot').onclick = () => window.overlay.shot();
$('#bLauncher').onclick = () => window.overlay.showLauncher();
$('#bHide').onclick = () => window.overlay.hide();
for (const [id, dir] of [['#bVolDown', 'down'], ['#bVolUp', 'up'], ['#bMute', 'mute']]) {
  $(id).onclick = async () => { $('#msg').textContent = ''; const r = await window.overlay.volume(dir); if (!r.ok) $('#msg').textContent = r.error || 'No se pudo cambiar el volumen.'; };
}
// Cerrar el juego pide una segunda pulsación para evitar accidentes
$('#bExit').onclick = async () => {
  if (!confirming) {
    confirming = true;
    $('#bExit').classList.add('confirm');
    $('#bExit').textContent = '¿Seguro? Pulsa otra vez para cerrar';
    confirmTimer = setTimeout(resetExit, 4000);
    return;
  }
  resetExit();
  $('#msg').textContent = 'Cerrando el juego…';
  const res = await window.overlay.exit();
  if (!res.ok) $('#msg').textContent = res.error || 'No se pudo cerrar el juego.';
};
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') window.overlay.hide(); });
// clic en el fondo oscuro (fuera del panel): se cierra, como en Steam
document.addEventListener('mousedown', (e) => { if (document.body.classList.contains('full') && e.target === document.body) window.overlay.hide(); });

// Mando: el overlay recibe arriba / abajo / A / B desde Comptus (que lee el mando aunque el juego tenga el foco)
(function () {
  let idx = 0;
  const btns = () => [...document.querySelectorAll('#panel .mixrow, #panel .music button, #panel .buttons button')].filter((b) => !b.disabled && b.offsetParent !== null);
  function mark() { const l = btns(); document.querySelectorAll('#panel .mixrow, #panel .music button, #panel .buttons button').forEach((b) => b.classList.remove('padsel')); if (l.length) { idx = (idx + l.length) % l.length; l[idx].classList.add('padsel'); } }
  window.overlay.onNav((d) => {
    if ($('#panel').classList.contains('hidden')) return;
    const l = btns();
    if (d === 'up') { idx--; mark(); } else if (d === 'down') { idx++; mark(); }
    else if (d === 'left' || d === 'right') {
      const st = l[idx] && mixRows.find((m) => m.row === l[idx]);
      if (st) st.setVol(st.vol + (d === 'right' ? 5 : -5));
    }
    else if (d === 'a') { const st = l[idx] && mixRows.find((m) => m.row === l[idx]); if (st) st.toggle(); else if (l[idx]) l[idx].click(); }
    else if (d === 'b') window.overlay.hide();
  });
  window.overlay.onMode((mode) => { if (mode === 'panel') { idx = 0; setTimeout(mark, 60); } });
  window.addEventListener('mixready', () => { idx = 0; mark(); });
  setTimeout(mark, 100);
})();
