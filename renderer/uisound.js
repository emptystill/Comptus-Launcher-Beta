// Efectos de sonido del modo escritorio. Se sintetizan al momento con Web Audio: no hay archivos (son originales y no pesan).
// Ocho estilos con carácter propio (suave, digital, cristal, retro 8 bits, madera, mecánico, espacial y burbujas). Cada acción
// tiene su sonido, siempre el mismo: pasar el ratón por una portada, clic, cambiar de apartado, abrir (adelante) y volver (atrás),
// jugar, casillas (marcar y desmarcar distinto), favoritos (añadir y quitar distinto), ventanas internas y avisos.
// No suenan en el modo consola (tiene los suyos) ni con la ventana en segundo plano.
(function () {
  const cfg = { pack: 'soft', vol: 40, hover: true };
  let ac = null, master = null, noiseBuf = null;
  function ctx() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      // recorte suave al final: no toca nada por debajo del 85 % y redondea lo que se pase (varias notas juntas no distorsionan).
      // (El compresor de Web Audio no sirve aquí: aplasta los sonidos tan cortos hasta 12 dB)
      const clip = ac.createWaveShaper(), N = 2048, curve = new Float32Array(N);
      for (let i = 0; i < N; i++) { const x = (i / (N - 1)) * 2 - 1, ax = Math.abs(x); curve[i] = Math.sign(x) * (ax <= 0.85 ? ax : 0.85 + 0.15 * Math.tanh((ax - 0.85) / 0.15)); }
      clip.curve = curve; clip.oversample = '2x';
      master = ac.createGain(); master.connect(clip).connect(ac.destination);
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); // 1 s de ruido blanco (clics mecánicos, soplidos)
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume();
    master.gain.value = 3.4 * Math.pow(cfg.vol / 100, 1.4); // al 100 % los sonidos llegan casi al máximo
    return ac;
  }
  // volumen de cada estilo para que todos suenen parecido de fuerte (medido)
  const PACK_GAIN = { soft: 1, digital: 1.7, glass: 1.2, retro: 2.4, wood: 0.8, mech: 1.1, space: 1.15, bubble: 1.1 };
  const env = (g, t, vol, attack, dur) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); };
  // Un tono. f -> f2: deslizamiento · lp (-> lpTo): filtro que puede barrer · bell: armónico de campana · harm: armónico que se apaga
  // rápido (golpe de marimba) · det: segunda voz desafinada (sonido más ancho)
  function tone({ f, f2, type = 'sine', dur = 0.06, vol: v0 = 0.3, at = 0, attack = 0.004, lp = 0, lpTo = 0, q = 0.7, bell = 0, harm = 0, harmMul = 4, det = 0 }) {
    const a = ctx(), t = a.currentTime + at, vol = v0 * (PACK_GAIN[cfg.pack] || 1);
    const voices = det ? [-det, det] : [0];
    for (const dc of voices) {
      const o = a.createOscillator(), g = a.createGain();
      o.type = type; o.detune.value = dc; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur * 0.9);
      env(g, t, vol / voices.length, attack, dur);
      let node = o;
      if (lp) { const fl = a.createBiquadFilter(); fl.type = 'lowpass'; fl.Q.value = q; fl.frequency.setValueAtTime(lp, t); if (lpTo) fl.frequency.exponentialRampToValueAtTime(lpTo, t + dur); o.connect(fl); node = fl; }
      node.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.03);
    }
    for (const [mul, amt, len] of [[2.76, bell, 0.6], [harmMul, harm, 0.25]]) {
      if (!amt) continue;
      const o2 = a.createOscillator(), g2 = a.createGain();
      o2.type = 'sine'; o2.frequency.setValueAtTime(f * mul, t);
      env(g2, t, vol * amt, attack, Math.max(0.02, dur * len));
      o2.connect(g2).connect(master); o2.start(t); o2.stop(t + dur + 0.03);
    }
  }
  // Ruido filtrado: clics, golpes y soplidos. bp: frecuencia central (-> bpTo para barrer)
  function noise({ dur = 0.03, vol: v0 = 0.3, at = 0, bp = 3000, bpTo = 0, q = 1.2, attack = 0.002, kind = 'bandpass' }) {
    const a = ctx(), t = a.currentTime + at, vol = v0 * (PACK_GAIN[cfg.pack] || 1);
    const s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain();
    s.buffer = noiseBuf; fl.type = kind; fl.Q.value = q; fl.frequency.setValueAtTime(bp, t); if (bpTo) fl.frequency.exponentialRampToValueAtTime(bpTo, t + dur);
    env(g, t, vol, attack, dur);
    s.connect(fl).connect(g).connect(master); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.03);
  }
  const many = (list) => list.forEach((n) => (n.noise ? noise(n) : tone(n)));

  // Cada estilo: una función por acción. `on` = marcar / añadir (true) o desmarcar / quitar (false)
  const PACKS = {
    soft: { // suave: senos y triángulos, cortos y redondos
      hover: () => tone({ f: 1320, dur: 0.035, vol: 0.1 }),
      click: () => tone({ f: 900, f2: 700, type: 'triangle', dur: 0.05, vol: 0.22 }),
      tab: () => many([{ f: 523, dur: 0.05, vol: 0.17 }, { f: 784, dur: 0.07, vol: 0.17, at: 0.04 }]),
      open: () => many([{ f: 520, f2: 780, dur: 0.11, vol: 0.2 }, { f: 1040, dur: 0.09, vol: 0.12, at: 0.06 }]),
      back: () => tone({ f: 780, f2: 500, dur: 0.11, vol: 0.18 }),
      play: () => many([523, 659, 784, 1047].map((f, k) => ({ f, type: 'triangle', dur: k === 3 ? 0.24 : 0.1, vol: 0.2, at: k * 0.06 }))),
      toggle: (on) => many(on ? [{ f: 1100, dur: 0.03, vol: 0.14 }, { f: 1480, dur: 0.05, vol: 0.12, at: 0.03 }] : [{ f: 1300, dur: 0.03, vol: 0.13 }, { f: 950, dur: 0.05, vol: 0.12, at: 0.03 }]),
      fav: (on) => many(on ? [{ f: 1320, dur: 0.07, vol: 0.16, bell: 0.3 }, { f: 1760, dur: 0.14, vol: 0.16, bell: 0.3, at: 0.05 }] : [{ f: 1100, f2: 800, dur: 0.12, vol: 0.14 }]),
      modalOpen: () => tone({ f: 420, f2: 640, dur: 0.09, vol: 0.16 }),
      modalClose: () => tone({ f: 640, f2: 420, dur: 0.08, vol: 0.14 }),
      notify: () => many([{ f: 880, dur: 0.25, vol: 0.18, bell: 0.25 }, { f: 1320, dur: 0.35, vol: 0.18, bell: 0.25, at: 0.12 }]),
    },
    digital: { // digital: ondas cuadradas filtradas, secas
      hover: () => tone({ f: 1760, type: 'square', lp: 3200, dur: 0.02, vol: 0.06 }),
      click: () => tone({ f: 1000, type: 'square', lp: 2600, dur: 0.035, vol: 0.1 }),
      tab: () => many([{ f: 660, dur: 0.03 }, { f: 990, dur: 0.04, at: 0.035 }].map((n) => ({ type: 'square', lp: 2600, vol: 0.09, ...n }))),
      open: () => many([600, 900, 1350].map((f, k) => ({ f, type: 'square', lp: 3000, dur: k === 2 ? 0.06 : 0.035, vol: 0.09, at: k * 0.035 }))),
      back: () => many([{ f: 1200, dur: 0.035 }, { f: 800, dur: 0.06, at: 0.04 }].map((n) => ({ type: 'square', lp: 2600, vol: 0.09, ...n }))),
      play: () => many([523, 784, 1047, 1568].map((f, k) => ({ f, type: 'square', lp: 3400, dur: k === 3 ? 0.16 : 0.06, vol: 0.09, at: k * 0.06 }))),
      toggle: (on) => tone({ f: on ? 1500 : 1000, type: 'square', lp: 3000, dur: 0.025, vol: 0.08 }),
      fav: (on) => many((on ? [1568, 2093] : [1568, 1047]).map((f, k) => ({ f, type: 'square', lp: 3800, dur: k ? 0.08 : 0.04, vol: 0.08, at: k * 0.045 }))),
      modalOpen: () => many([{ f: 700, dur: 0.03 }, { f: 1050, dur: 0.05, at: 0.03 }].map((n) => ({ type: 'square', lp: 2600, vol: 0.08, ...n }))),
      modalClose: () => many([{ f: 1050, dur: 0.03 }, { f: 700, dur: 0.05, at: 0.03 }].map((n) => ({ type: 'square', lp: 2600, vol: 0.08, ...n }))),
      notify: () => many([1047, 1319, 1568].map((f, k) => ({ f, type: 'square', lp: 3200, dur: k === 2 ? 0.12 : 0.07, vol: 0.09, at: k * 0.08 }))),
    },
    glass: { // cristal: notas agudas con armónico de campana y cola larga
      hover: () => tone({ f: 2093, dur: 0.08, vol: 0.06, bell: 0.4 }),
      click: () => tone({ f: 1760, dur: 0.12, vol: 0.12, bell: 0.5 }),
      tab: () => many([{ f: 1319, dur: 0.14 }, { f: 1976, dur: 0.18, at: 0.05 }].map((n) => ({ vol: 0.1, bell: 0.45, ...n }))),
      open: () => many([1047, 1568, 2093].map((f, k) => ({ f, dur: 0.2 + k * 0.05, vol: 0.11, bell: 0.45, at: k * 0.06 }))),
      back: () => many([{ f: 1568, dur: 0.16 }, { f: 1047, dur: 0.22, at: 0.06 }].map((n) => ({ vol: 0.11, bell: 0.45, ...n }))),
      play: () => many([1047, 1319, 1568, 2093].map((f, k) => ({ f, dur: k === 3 ? 0.5 : 0.25, vol: 0.12, bell: 0.5, at: k * 0.07 }))),
      toggle: (on) => tone({ f: on ? 2349 : 1760, dur: 0.09, vol: 0.08, bell: 0.5 }),
      fav: (on) => many((on ? [2093, 2637] : [1760]).map((f, k) => ({ f, dur: 0.15 + k * 0.1, vol: 0.1, bell: 0.55, at: k * 0.06 }))),
      modalOpen: () => tone({ f: 1319, dur: 0.18, vol: 0.09, bell: 0.45 }),
      modalClose: () => tone({ f: 988, dur: 0.16, vol: 0.08, bell: 0.45 }),
      notify: () => many([{ f: 1568, dur: 0.4 }, { f: 2093, dur: 0.55, at: 0.15 }].map((n) => ({ vol: 0.12, bell: 0.55, ...n }))),
    },
    retro: { // retro 8 bits: onda cuadrada pura, arpegios rápidos y saltos de tono, como una consola antigua
      hover: () => tone({ f: 988, type: 'square', dur: 0.03, vol: 0.05, attack: 0.001 }),
      click: () => many([{ f: 1319, dur: 0.025 }, { f: 1760, dur: 0.03, at: 0.025 }].map((n) => ({ type: 'square', vol: 0.08, attack: 0.001, ...n }))),
      tab: () => tone({ f: 659, f2: 1319, type: 'square', dur: 0.06, vol: 0.08, attack: 0.001 }),
      open: () => many([523, 659, 784, 1047, 1319].map((f, k) => ({ f, type: 'square', dur: 0.035, vol: 0.08, attack: 0.001, at: k * 0.03 }))),
      back: () => many([1047, 784, 523].map((f, k) => ({ f, type: 'square', dur: 0.04, vol: 0.08, attack: 0.001, at: k * 0.035 }))),
      play: () => many([[523, 0], [659, 0.07], [784, 0.14], [1047, 0.21], [784, 0.3], [1047, 0.36]].map(([f, at], k) => ({ f, at, type: 'square', dur: k === 5 ? 0.22 : 0.06, vol: 0.08, attack: 0.001 }))),
      toggle: (on) => tone({ f: on ? 880 : 1320, f2: on ? 1760 : 660, type: 'square', dur: 0.05, vol: 0.07, attack: 0.001 }), // «moneda» hacia arriba o abajo
      fav: (on) => many((on ? [{ f: 988, dur: 0.05 }, { f: 1319, dur: 0.16, at: 0.05 }] : [{ f: 659, f2: 330, dur: 0.12 }]).map((n) => ({ type: 'square', vol: 0.08, attack: 0.001, ...n }))),
      modalOpen: () => tone({ f: 330, f2: 990, type: 'square', dur: 0.08, vol: 0.07, attack: 0.001 }),
      modalClose: () => tone({ f: 990, f2: 330, type: 'square', dur: 0.08, vol: 0.07, attack: 0.001 }),
      notify: () => many([[784, 0], [1047, 0.08], [1319, 0.16], [1568, 0.24]].map(([f, at], k) => ({ f, at, type: 'square', dur: k === 3 ? 0.2 : 0.07, vol: 0.08, attack: 0.001 }))),
    },
    wood: { // madera: marimba (golpe con armónico que se apaga muy rápido), registro grave y cálido
      hover: () => tone({ f: 523, dur: 0.09, vol: 0.12, harm: 0.5, attack: 0.002 }),
      click: () => tone({ f: 392, dur: 0.12, vol: 0.2, harm: 0.6, attack: 0.002 }),
      tab: () => many([{ f: 392, dur: 0.14 }, { f: 587, dur: 0.16, at: 0.06 }].map((n) => ({ vol: 0.17, harm: 0.5, attack: 0.002, ...n }))),
      open: () => many([392, 494, 587, 784].map((f, k) => ({ f, dur: 0.16, vol: 0.16, harm: 0.5, attack: 0.002, at: k * 0.05 }))),
      back: () => many([587, 392].map((f, k) => ({ f, dur: 0.16, vol: 0.17, harm: 0.5, attack: 0.002, at: k * 0.06 }))),
      play: () => many([[262, 0], [392, 0.08], [523, 0.16], [659, 0.24], [784, 0.32]].map(([f, at], k) => ({ f, at, dur: k === 4 ? 0.4 : 0.18, vol: 0.18, harm: 0.5, attack: 0.002 }))),
      toggle: (on) => tone({ f: on ? 784 : 523, dur: 0.1, vol: 0.14, harm: 0.6, attack: 0.002 }),
      fav: (on) => many((on ? [659, 988] : [494]).map((f, k) => ({ f, dur: 0.18, vol: 0.16, harm: 0.5, attack: 0.002, at: k * 0.07 }))),
      modalOpen: () => many([294, 440].map((f, k) => ({ f, dur: 0.14, vol: 0.15, harm: 0.5, attack: 0.002, at: k * 0.05 }))),
      modalClose: () => many([440, 294].map((f, k) => ({ f, dur: 0.14, vol: 0.14, harm: 0.5, attack: 0.002, at: k * 0.05 }))),
      notify: () => many([[523, 0], [659, 0.1], [784, 0.2], [1047, 0.3]].map(([f, at]) => ({ f, at, dur: 0.3, vol: 0.16, harm: 0.5, attack: 0.002 }))),
    },
    mech: { // mecánico: clics de tecla e interruptor (ruido filtrado) con un golpe grave; casi sin notas
      hover: () => noise({ dur: 0.014, vol: 0.32, bp: 5000, q: 3 }),
      click: () => many([{ noise: 1, dur: 0.012, vol: 0.4, bp: 3500, q: 2 }, { f: 160, f2: 90, dur: 0.04, vol: 0.18, at: 0.002 }, { noise: 1, dur: 0.01, vol: 0.2, bp: 2500, q: 2, at: 0.045 }]),
      tab: () => many([{ noise: 1, dur: 0.014, vol: 0.35, bp: 3200, q: 2 }, { f: 220, f2: 140, dur: 0.05, vol: 0.14 }]),
      open: () => many([{ noise: 1, dur: 0.15, vol: 0.22, bp: 900, bpTo: 4000, q: 0.9 }, { noise: 1, dur: 0.015, vol: 0.55, bp: 3200, q: 2, at: 0.13 }]),
      back: () => many([{ noise: 1, dur: 0.13, vol: 0.12, bp: 4000, bpTo: 900, q: 0.9 }, { f: 140, f2: 80, dur: 0.06, vol: 0.16, at: 0.1 }]),
      play: () => many([{ f: 110, f2: 55, dur: 0.18, vol: 0.18 }, { noise: 1, dur: 0.02, vol: 0.4, bp: 2500, q: 1.5 }, { noise: 1, dur: 0.35, vol: 0.1, bp: 600, bpTo: 5000, q: 0.8, at: 0.05 }]),
      toggle: (on) => many([{ noise: 1, dur: 0.01, vol: 0.4, bp: on ? 4200 : 2600, q: 3 }, { f: on ? 260 : 180, dur: 0.03, vol: 0.12 }]),
      fav: (on) => many(on ? [{ noise: 1, dur: 0.012, vol: 0.6, bp: 4500, q: 3 }, { f: 1568, dur: 0.14, vol: 0.14, bell: 0.4, at: 0.01 }] : [{ noise: 1, dur: 0.014, vol: 0.6, bp: 2000, q: 2 }, { f: 200, f2: 120, dur: 0.05, vol: 0.12 }]),
      modalOpen: () => noise({ dur: 0.1, vol: 0.5, bp: 700, bpTo: 2600, q: 1 }),
      modalClose: () => noise({ dur: 0.09, vol: 0.25, bp: 2600, bpTo: 700, q: 1 }),
      notify: () => many([{ noise: 1, dur: 0.012, vol: 0.35, bp: 3500, q: 3 }, { f: 1319, dur: 0.25, vol: 0.09, bell: 0.4, at: 0.02 }, { f: 1760, dur: 0.3, vol: 0.08, bell: 0.4, at: 0.14 }]),
    },
    space: { // espacial: sierras desafinadas con el filtro barriendo, y soplidos; más largos y amplios
      hover: () => tone({ f: 880, type: 'sawtooth', det: 8, lp: 1400, lpTo: 600, dur: 0.07, vol: 0.16 }),
      click: () => tone({ f: 660, type: 'sawtooth', det: 10, lp: 2400, lpTo: 500, dur: 0.08, vol: 0.12 }),
      tab: () => tone({ f: 330, f2: 660, type: 'sawtooth', det: 12, lp: 900, lpTo: 3200, q: 4, dur: 0.14, vol: 0.12 }),
      open: () => many([{ noise: 1, dur: 0.3, vol: 0.08, bp: 400, bpTo: 5000, q: 1.5 }, { f: 220, f2: 440, type: 'sawtooth', det: 14, lp: 600, lpTo: 4000, q: 5, dur: 0.3, vol: 0.12 }]),
      back: () => many([{ noise: 1, dur: 0.26, vol: 0.08, bp: 5000, bpTo: 400, q: 1.5 }, { f: 440, f2: 220, type: 'sawtooth', det: 14, lp: 4000, lpTo: 500, q: 5, dur: 0.26, vol: 0.12 }]),
      play: () => many([{ noise: 1, dur: 0.6, vol: 0.08, bp: 300, bpTo: 6000, q: 1.2 }, ...[220, 330, 440, 660].map((f, k) => ({ f, type: 'sawtooth', det: 12, lp: 800, lpTo: 5000, q: 3, dur: 0.6 - k * 0.08, vol: 0.13, at: k * 0.08 }))]),
      toggle: (on) => tone({ f: on ? 880 : 660, f2: on ? 1320 : 440, type: 'sawtooth', det: 8, lp: 2400, lpTo: 900, dur: 0.08, vol: 0.16 }),
      fav: (on) => many(on ? [{ f: 1320, type: 'sine', dur: 0.4, vol: 0.1, bell: 0.4 }, { f: 1760, dur: 0.5, vol: 0.08, bell: 0.4, at: 0.08 }] : [{ f: 880, f2: 440, type: 'sawtooth', det: 8, lp: 2000, lpTo: 400, dur: 0.2, vol: 0.17 }]),
      modalOpen: () => noise({ dur: 0.2, vol: 0.6, bp: 500, bpTo: 3000, q: 1.5 }),
      modalClose: () => noise({ dur: 0.18, vol: 0.3, bp: 3000, bpTo: 500, q: 1.5 }),
      notify: () => many([440, 554, 659, 880].map((f, k) => ({ f, type: 'sawtooth', det: 10, lp: 1200, lpTo: 4000, q: 2, dur: 0.5, vol: 0.12, at: k * 0.07 }))),
    },
    bubble: { // burbujas: «blop» que sube de tono muy deprisa
      hover: () => tone({ f: 500, f2: 1000, dur: 0.045, vol: 0.1 }),
      click: () => tone({ f: 300, f2: 900, dur: 0.06, vol: 0.2 }),
      tab: () => many([{ f: 350, f2: 900, dur: 0.06 }, { f: 500, f2: 1300, dur: 0.07, at: 0.05 }].map((n) => ({ vol: 0.16, ...n }))),
      open: () => many([[300, 800, 0], [400, 1100, 0.05], [550, 1500, 0.1]].map(([f, f2, at]) => ({ f, f2, at, dur: 0.07, vol: 0.16 }))),
      back: () => many([[900, 350, 0], [700, 250, 0.06]].map(([f, f2, at]) => ({ f, f2, at, dur: 0.08, vol: 0.16 }))),
      play: () => many([[250, 700], [330, 900], [420, 1150], [520, 1500], [650, 1900]].map(([f, f2], k) => ({ f, f2, dur: 0.07, vol: 0.15, at: k * 0.055 }))),
      toggle: (on) => tone({ f: on ? 450 : 1100, f2: on ? 1200 : 450, dur: 0.05, vol: 0.14 }),
      fav: (on) => many(on ? [{ f: 600, f2: 1600, dur: 0.06, vol: 0.15 }, { f: 900, f2: 2200, dur: 0.07, vol: 0.12, at: 0.06 }] : [{ f: 1000, f2: 300, dur: 0.1, vol: 0.14 }]),
      modalOpen: () => tone({ f: 250, f2: 750, dur: 0.08, vol: 0.15 }),
      modalClose: () => tone({ f: 750, f2: 250, dur: 0.08, vol: 0.14 }),
      notify: () => many([[400, 1000, 0], [500, 1300, 0.09], [650, 1700, 0.18]].map(([f, f2, at]) => ({ f, f2, at, dur: 0.08, vol: 0.15 }))),
    },
  };
  const lastAt = {};
  function play(name, force, ...args) {
    if (cfg.pack === 'off' || !PACKS[cfg.pack]) return;
    if (!force && (document.hidden || !document.hasFocus() || document.body.classList.contains('couch-on'))) return;
    const now = performance.now(); if (now - (lastAt[name] || 0) < (name === 'hover' ? 45 : 25)) return; // sin ráfagas
    lastAt[name] = now;
    try { const fn = PACKS[cfg.pack][name]; if (fn) fn(...args); } catch { /* sin audio */ }
  }

  // ---------- enganches con la interfaz ----------
  const HOVER = '.card, .top-item, .filter, .gitem, .coll-card, .nw-card';
  let hoverEl = null;
  document.addEventListener('mouseover', (e) => {
    if (!cfg.hover) return;
    const t = e.target.closest && e.target.closest(HOVER);
    if (t === hoverEl) return;
    hoverEl = t;
    if (t) play('hover');
  }, true);
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    const cb = t.closest('input[type=checkbox]');
    if (cb) return play('toggle', false, cb.checked); // al llegar aquí ya cambió: marcado (sube) o desmarcado (baja)
    const fav = t.closest('.fav');
    if (fav) return play('fav', false, !fav.querySelector('.f')); // estrella vacía = se va a añadir
    const btn = t.closest('button');
    if (t.closest('button.play, .gplay') || (btn && /^\s*Jugar\s*$/.test(btn.textContent))) return play('play'); // los botones «Jugar» (portada, lista, ficha, menús)
    if (t.closest('.back')) return play('back');
    const tab = t.closest('.top-item, .filter, .settings-nav button');
    if (tab) return play('tab');
    const card = t.closest('.card, .gitem, .coll-card');
    if (card && !t.closest('button')) return play('open');
    if (t.closest('button, select, a, .preset')) return play('click');
  }, true);
  // Esc: suena «volver» si de verdad cerró algo (ficha, lector, menú, visor, filtros, búsqueda, selección…). Se compara lo que
  // había abierto antes y después; las ventanas internas ya tienen su propio sonido al cerrarse, así que no se repite
  const OPEN_SEL = ['#newsReader', '.ctx-menu', '.lightbox', '.modal:not(.hidden)', '#filterSide.open', '.search-box.open', '#detail:not(.hidden)', '.grid.selecting', '.nr-back'];
  const openSig = () => OPEN_SEL.map((s) => document.querySelectorAll(s).length).join(',');
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || e.repeat) return;
    const before = openSig(), modalBefore = document.querySelectorAll('.modal:not(.hidden)').length;
    setTimeout(() => {
      if (openSig() === before) return; // no se cerró nada
      if (document.querySelectorAll('.modal:not(.hidden)').length < modalBefore) return; // ya sonó el cierre de la ventana
      play('back');
    }, 30);
  }, true);
  // ventanas internas (Configuración, editar juego…): suenan al abrirse y cerrarse
  const watchModals = () => {
    for (const m of document.querySelectorAll('.modal')) {
      if (m.__snd) continue; m.__snd = true;
      let open = !m.classList.contains('hidden');
      new MutationObserver(() => { const o = !m.classList.contains('hidden'); if (o !== open) { open = o; play(o ? 'modalOpen' : 'modalClose'); } }).observe(m, { attributes: true, attributeFilter: ['class'] });
    }
  };
  // avisos nuevos: el número de la campana aparece o sube
  let lastBadge = null;
  const watchBell = () => {
    const b = document.querySelector('#bellBtn .fbadge');
    if (!b || b.__snd) return; b.__snd = true;
    const read = () => (b.classList.contains('hidden') ? 0 : parseInt(b.textContent, 10) || 1);
    lastBadge = read();
    new MutationObserver(() => { const n = read(); if (n > lastBadge) play('notify'); lastBadge = n; }).observe(b, { attributes: true, childList: true, characterData: true, subtree: true });
  };
  const hook = () => { watchModals(); watchBell(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(hook, 500)); else setTimeout(hook, 500);
  setTimeout(hook, 4000); // la campana se monta un poco después

  // Obturador de cámara (al tomar una captura): dos golpes secos de cortinilla con un poco de cuerpo grave. Suena aunque
  // Comptus no tenga el foco (estás jugando) y sea cual sea el estilo; solo lo para «Sin sonido» del estilo o su propia casilla
  function shutter() {
    if (cfg.pack === 'off' || cfg.shot === false) return;
    try {
      // como una réflex de carrete: «clic» (sube el espejo) · «clac» (cierra la cortinilla) · arrastre de la película (trinquete)
      const k = (at, bp, ring, thump) => [
        { noise: 1, dur: 0.016, vol: 0.3, bp, q: 0.8, at, attack: 0.0005 },               // el golpe seco
        { noise: 1, dur: 0.045, vol: 0.14, bp: bp * 1.8, q: 4, at, attack: 0.001 },         // brillo metálico del mecanismo
        { f: ring, dur: 0.06, vol: 0.1, at, attack: 0.0008, bell: 0.5 },                   // resonancia corta de la carcasa
        { f: thump, f2: thump * 0.55, dur: 0.075, vol: 0.2, at, attack: 0.001 },            // cuerpo grave
      ];
      const wind = [];
      for (let n = 0; n < 8; n++) wind.push({ noise: 1, dur: 0.01, vol: 0.22 - n * 0.01, bp: 2600 + (n % 2) * 500, q: 2.5, at: 0.2 + n * 0.022, attack: 0.0005 });
      const all = [...k(0, 3800, 2300, 190), ...k(0.09, 3000, 1900, 150), { noise: 1, dur: 0.05, vol: 0.05, bp: 1400, q: 0.6, at: 0.1 }, ...wind];
      many(all.map((n) => ({ ...n, vol: n.vol * 0.75 }))); // volumen del conjunto: las partes de cada golpe suenan a la vez y sus picos se suman
    } catch { /* sin audio */ }
  }
  window.UISound = {
    configure(c) { Object.assign(cfg, c || {}); },
    shutter,
    play: (name, force, ...args) => play(name, force, ...args),
    packs: () => Object.keys(PACKS),
    // muestra al elegir estilo: unas cuantas acciones seguidas para oír su carácter
    demo() { [['hover', 0], ['click', 220], ['open', 480], ['back', 820]].forEach(([n, ms]) => setTimeout(() => play(n, true), ms)); },
  };
})();
