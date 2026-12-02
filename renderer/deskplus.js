// Modo escritorio: funciones traídas del modo consola que sí tienen sentido en el escritorio
//  · Jugando ahora (barra superior)  · Avisos (campana)  · Volumen y energía
(function (root) {
  const ICONS = {
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4"/>',
    volume: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
  };
  Object.keys(ICONS).forEach((k) => { if (!UI_ICONS[k]) UI_ICONS[k] = ICONS[k]; });
  const $ = (s) => document.querySelector(s);

  // ---------- Avisos (historial en la app) ----------
  const KEY = 'comptus.notes', KSEEN = 'comptus.notes.seen';
  let notes = []; try { notes = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch {}
  if (!Array.isArray(notes)) notes = [];
  let seenAt = 0; try { seenAt = +localStorage.getItem(KSEEN) || 0; } catch {}
  const saveNotes = () => { try { localStorage.setItem(KEY, JSON.stringify(notes.slice(0, 30))); } catch {} };
  let bell = null, badge = null;
  function paintBell() {
    if (!badge) return; const n = notes.filter((x) => x.at > seenAt).length;
    badge.textContent = n > 9 ? '9+' : String(n); badge.classList.toggle('hidden', !n);
  }
  function note(n) {
    if (!n || !n.title) return;
    notes.unshift({ kind: n.kind || 'info', title: n.title, body: n.body || '', open: n.open || '', at: Date.now() }); notes.length = Math.min(notes.length, 30);
    saveNotes(); paintBell();
  }
  const ago = (t) => { const m = Math.floor((Date.now() - t) / 60000); return m < 1 ? 'ahora' : m < 60 ? `hace ${m} min` : m < 1440 ? `hace ${Math.floor(m / 60)} h` : `hace ${Math.floor(m / 1440)} d`; };
  const NIC = { wish: '🏷', events: '🎉', free: '🎁', inst: '✅', uninst: '🗑', news: '📰' };
  function openNote(n) {
    const f = { wish: 'wish', events: 'events', free: 'free' }[n.kind] || (/^open:/.test(n.open || '') ? n.open.slice(5) : '');
    if (f) { state.filter = f; state.detailId = null; render(); }
  }
  function bellMenu() {
    seenAt = Date.now(); try { localStorage.setItem(KSEEN, String(seenAt)); } catch {} paintBell();
    const items = notes.length
      ? [...notes.slice(0, 14).map((n) => ({ icon: NIC[n.kind] || '🔔', label: `${n.title}${n.body ? ' — ' + n.body : ''}  ·  ${ago(n.at)}`, run: () => openNote(n) })), { sep: true }, { icon: 'trash', label: 'Borrar avisos', run: () => { notes = []; saveNotes(); paintBell(); } }]
      : [{ icon: '🔔', label: 'No hay avisos por ahora', run: () => {} }];
    showMenu(bell, items);
  }
  try { if (window.api.onAppNotice) window.api.onAppNotice((n) => note(n)); } catch {}

  // ---------- Volumen y energía ----------
  function powerMenu() {
    const say = (m) => toast(m);
    const vol = (dir, n, m) => { try { Promise.resolve(window.api.systemVolume(dir, n)).then((r) => { if (r && r.ok === false) say('El volumen del equipo solo se puede cambiar en Windows'); }); } catch {} say(m); };
    const sure = (action, txt) => { if (confirm(txt)) { say('Un momento…'); try { Promise.resolve(window.api.systemPower(action)).then((r) => { if (r && r.ok === false) say('Esto solo funciona en Windows'); }); } catch {} } };
    const row = el('div', 'pm-vol');
    const b = (ic, tip, fn) => { const x = el('button', 'pm-b'); x.type = 'button'; x.title = tip; x.append(iconEl(ic)); x.onclick = (e) => { e.stopPropagation(); fn(); }; return x; };
    row.append(el('span', 'pm-t', 'Volumen'), b('minus', 'Bajar', () => vol('down', 4, 'Volumen −')), b('volume', 'Silenciar / activar', () => vol('mute', 1, 'Sonido silenciado / activado')), b('plus', 'Subir', () => vol('up', 4, 'Volumen +')));
    showMenu(root.__pwrBtn, [
      { node: row }, { sep: true },
      { icon: 'monitor', label: 'Bloquear', run: () => { try { window.api.systemPower('lock'); } catch {} } },
      { icon: 'clock', label: 'Suspender', run: () => sure('sleep', '¿Suspender el equipo?') },
      { icon: 'refresh', label: 'Reiniciar…', run: () => sure('restart', '¿Reiniciar el equipo ahora?') },
      { icon: 'power', label: 'Apagar…', run: () => sure('shutdown', '¿Apagar el equipo ahora?') },
    ]);
  }

  // ---------- Jugando ahora ----------
  let pill = null, play = null, armT = null, armed = false;
  const clock = (ms) => { const m = Math.floor(ms / 60000); return m < 1 ? '<1 min' : m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0') + ' min'; };
  function paintPill() {
    if (!pill) return;
    const rg = runState ? state.games.find((g) => runStateFor(g)) : null;
    if (!rg) { pill.classList.add('hidden'); play = null; return; }
    if (!play || play.id !== rg.id) play = { id: rg.id, t: Date.now() };
    const rs = runStateFor(rg);
    pill.classList.remove('hidden');
    pill.querySelector('.np-n').textContent = rg.name;
    pill.querySelector('.np-s').textContent = !rs || rs.state === 'starting' ? 'Iniciando…' : rs.state === 'stopping' ? 'Cerrando…' : 'Jugando · ' + clock(Date.now() - play.t);
    const im = pill.querySelector('.np-i'), u = rg.coverSm || rg.cover || rg.coverFallback; if (im.dataset.u !== String(u)) { im.dataset.u = String(u); im.style.background = u ? `url("${imgUrl(u)}") center / cover` : colorFor(rg.name); }
    const x = pill.querySelector('.np-x'); x.disabled = !!rs && rs.state === 'stopping'; x.classList.toggle('arm', armed); x.textContent = armed ? '¿Cerrar?' : ''; if (!armed) x.append(iconEl('x'));
    pill.dataset.id = rg.id;
    if (tipSrc === pill) paintTip();
  }
  // aviso flotante de la barra compacta (fuera de la barra: ahí todo se recorta). Sirve para «Jugando ahora» y para lo que suena
  let tip = null, tipSrc = null;
  function paintTip() {
    if (!tip || !tipSrc || tipSrc.classList.contains('hidden') || !tipSrc.closest('.sidebar.mini')) return hideTip();
    const [n, s] = tipSrc === pill ? ['.np-n', '.np-s'] : ['.mp-n', '.mp-s'];
    tip.querySelector('.npt-n').textContent = tipSrc.querySelector(n).textContent;
    const sub = tipSrc.querySelector(s).textContent; tip.querySelector('.npt-s').textContent = sub; tip.querySelector('.npt-s').hidden = !sub;
    const r = tipSrc.getBoundingClientRect(); tip.style.left = Math.round(r.right + 10) + 'px'; tip.style.top = Math.round(r.top + r.height / 2) + 'px';
  }
  function showTip(src) {
    tipSrc = src;
    if (!tip) { tip = el('div', 'np-tip'); tip.append(el('div', 'npt-n'), el('div', 'npt-s')); document.body.append(tip); }
    paintTip();
    clearInterval(showTip.t); if (src === pill) showTip.t = setInterval(paintPill, 15000); // el tiempo se actualiza mientras lo miras
  }
  function hideTip() { clearInterval(showTip.t); tipSrc = null; if (tip) { tip.remove(); tip = null; } }
  function addTip(src) {
    src.addEventListener('mouseenter', () => { if (src.closest('.sidebar.mini')) showTip(src); });
    src.addEventListener('mouseleave', () => { if (tipSrc === src) hideTip(); });
  }
  function onRun() { paintPill(); }
  setInterval(paintPill, 30000);

  // ---------- Montaje en la interfaz ----------
  function mount() {
    const tb = document.querySelector('.toolbar'), couchBtn = $('#couchBtn'); if (!tb || !couchBtn) return;
    // Jugando ahora (a la derecha de la búsqueda)
    pill = el('div', 'now-pill hidden'); pill.id = 'nowPill';
    const im = el('div', 'np-i'), tx = el('div', 'np-t'); tx.append(el('div', 'np-n'), el('div', 'np-s'));
    const x = el('button', 'np-x'); x.type = 'button'; x.title = 'Cerrar el juego';
    pill.append(im, tx, x);
    pill.onclick = (e) => { if (e.target.closest('.np-x')) return; if (pill.dataset.id) openDetail(pill.dataset.id); };
    x.onclick = () => {
      const g = state.games.find((q) => q.id === pill.dataset.id); if (!g) return;
      if (armed) { armed = false; clearTimeout(armT); paintPill(); stopGame(g); return; }
      armed = true; paintPill(); clearTimeout(armT); armT = setTimeout(() => { armed = false; paintPill(); }, 3500);
    };
    const cfg = $('#openTheme'); if (cfg) cfg.before(pill); else tb.prepend(pill); // en la barra lateral, justo encima de «Configuración»
    mountMusic(pill);
    // barra compacta: al pasar el ratón, un aviso flotante con el juego y el tiempo que llevas (sin tener que desplegarla)
    addTip(pill);
    // Campana de avisos y menú de energía (antes del botón de modo consola)
    bell = el('button', 'icon-btn'); bell.id = 'bellBtn'; bell.type = 'button'; bell.title = 'Avisos'; bell.append(iconEl('bell'));
    badge = el('span', 'fbadge hidden'); bell.append(badge); bell.onclick = bellMenu;
    const pw = el('button', 'icon-btn'); pw.id = 'powerBtn'; pw.type = 'button'; pw.title = 'Volumen y energía del equipo'; pw.append(iconEl('power')); pw.onclick = powerMenu; root.__pwrBtn = pw;
    // la campana va en el menú superior, junto a tu nombre de Steam; energía, en la barra de iconos
    const prof = $('#topProfile'); if (prof) prof.before(bell); else couchBtn.before(bell);
    couchBtn.before(pw); paintBell();
    // Barra para cambiar el tamaño de las portadas: abajo a la derecha de la ventana
    const sz = $('#sizeQuick'); if (sz) { sz.classList.add('size-corner'); document.body.append(sz); }
    paintPill();
  }
  // ---------- Música (lo que suena en Windows) ----------
  let mp = null;
  function paintMusic(s) {
    if (!mp) return;
    mp.classList.toggle('hidden', !(s && s.has));
    if (!s || !s.has) { if (tipSrc === mp) hideTip(); return; }
    mp.querySelector('.mp-n').textContent = s.title || 'Sin título';
    mp.querySelector('.mp-s').textContent = [s.artist, s.app].filter(Boolean).join(' · ');
    const im = mp.querySelector('.mp-i'), t = s.thumb || ''; if (im.dataset.t !== t) { im.dataset.t = t; fitThumb(im, t); }
    if (tipSrc === mp) paintTip(); // cambió la canción con el aviso a la vista
    const pb = mp.querySelector('.mp-play'); const want = s.playing ? 'pause' : 'play'; if (pb.dataset.k !== want) { pb.dataset.k = want; pb.replaceChildren(iconEl(want)); }
  }
  // Miniatura de lo que suena: se recortan las franjas negras (las de vídeo suelen ser 4:3 con el vídeo 16:9 dentro, o llevar
  // bordes) y el recuadro toma su forma: cuadrado (portada de un disco) o apaisado (vídeo). Antes salía en un cuadrado con las
  // franjas y el vídeo recortado por los lados
  function fitThumb(box, src) {
    box.classList.remove('wide');
    if (!src) { box.style.backgroundImage = ''; return; }
    const img = new Image();
    img.onload = () => {
      if (box.dataset.t !== src) return; // ya cambió la canción
      try {
        const W = img.naturalWidth, H = img.naturalHeight, c = document.createElement('canvas'); c.width = W; c.height = H;
        const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
        const d = x.getImageData(0, 0, W, H).data;
        const dark = (i) => d[i] < 22 && d[i + 1] < 22 && d[i + 2] < 22;
        const rowDark = (y) => { let n = 0; for (let i = 0; i < W; i += 4) n += dark((y * W + i) * 4) ? 1 : 0; return n >= Math.ceil(W / 4) * 0.96; };
        const colDark = (xx) => { let n = 0; for (let j = 0; j < H; j += 4) n += dark((j * W + xx) * 4) ? 1 : 0; return n >= Math.ceil(H / 4) * 0.96; };
        let t = 0, b = H - 1, l = 0, r = W - 1;
        while (t < H / 3 && rowDark(t)) t++; while (b > H * 2 / 3 && rowDark(b)) b--;
        while (l < W / 3 && colDark(l)) l++; while (r > W * 2 / 3 && colDark(r)) r--;
        const cw = r - l + 1, ch = b - t + 1;
        let url = src;
        if (cw < W - 2 || ch < H - 2) { const o = document.createElement('canvas'); o.width = cw; o.height = ch; o.getContext('2d').drawImage(c, l, t, cw, ch, 0, 0, cw, ch); url = o.toDataURL('image/jpeg', 0.9); }
        box.classList.toggle('wide', cw / ch > 1.25); // vídeo: recuadro apaisado
        box.style.backgroundImage = `url("${url}")`;
      } catch { box.style.backgroundImage = `url("${src}")`; }
    };
    img.onerror = () => { box.style.backgroundImage = ''; };
    img.src = src;
  }
  function mountMusic(before) {
    if (!window.api.mediaGet) return;
    mp = el('div', 'music-pill hidden'); mp.id = 'musicPill';
    const im = el('div', 'mp-i'), tx = el('div', 'mp-t'); tx.append(el('div', 'mp-n'), el('div', 'mp-s'));
    const bt = el('div', 'mp-b');
    for (const [k, ic, tt] of [['prev', 'skipPrev', 'Anterior'], ['toggle', 'pause', 'Pausa / reanudar'], ['next', 'skipNext', 'Siguiente']]) {
      const b = el('button'); b.type = 'button'; b.title = tt; b.append(iconEl(ic)); if (k === 'toggle') b.classList.add('mp-play'); b.onclick = () => window.api.mediaCmd(k); bt.append(b);
    }
    mp.append(im, tx, bt); addTip(mp); // barra compacta: título y artista al pasar el ratón
    before.before(mp);
    try { window.api.onMediaState(paintMusic); window.api.mediaGet().then(paintMusic).catch(() => {}); } catch {}
  }
  root.DeskPlus = { onRun, note };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})(window);
