/* =====================================================================
   Happy New Year Eva, my sunflower · 2027 (Made by Fardin)
   Mobile-first editorial logic: countdown lock, swipe carousel,
   flip notes, open-when envelopes, pick-a-petal deck, checklist,
   stamped wish slips & downloadable 1080x1350 keepsake card.
   ===================================================================== */

(() => {
  "use strict";

  const C = window.SITE_CONFIG || {};
  const OPENED_ENVS_KEY = "eva_2027_envs_v3";
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => Array.from(p.querySelectorAll(s));

  const esc = (str) =>
    String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");

  const safeGet = (key, fallback) => {
    try {
      const val = JSON.parse(localStorage.getItem(key) || "null");
      return val ?? fallback;
    } catch {
      return fallback;
    }
  };

  const safeSet = (key, val) => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  };

  const params = new URLSearchParams(window.location.search);
  const isPreview =
    Boolean(C.previewKey) && params.get("preview") === C.previewKey;

  // ---------- Fine-Line Botanical Sunflower SVGs ----------
  let uid = 0;

  function botanicalSunflower({ size = 220, inkMode = false } = {}) {
    const id = `bs-${++uid}`;
    const stroke = inkMode ? "#2b2117" : "#f2ebdc";
    const stemColor = inkMode ? "#4c6244" : "#6a825f";
    const cx = 100;
    const cy = 84;

    const backPetals = [];
    const frontPetals = [];
    for (let i = 0; i < 14; i++) {
      const a1 = (360 / 14) * i;
      backPetals.push(
        `<path d="M ${cx} ${cy - 22} C ${cx - 8.5} ${cy - 42}, ${cx - 7} ${
          cy - 64
        }, ${cx} ${cy - 74} C ${cx + 7} ${cy - 64}, ${cx + 8.5} ${
          cy - 42
        }, ${cx} ${cy - 22} Z" fill="url(#${id}-p1)" stroke="${stroke}" stroke-opacity="0.22" stroke-width="0.7" transform="rotate(${a1} ${cx} ${cy})" />`
      );
      const a2 = a1 + 360 / 28;
      frontPetals.push(
        `<path d="M ${cx} ${cy - 22} C ${cx - 7} ${cy - 38}, ${cx - 5.5} ${
          cy - 56
        }, ${cx} ${cy - 65} C ${cx + 5.5} ${cy - 56}, ${cx + 7} ${
          cy - 38
        }, ${cx} ${cy - 22} Z" fill="url(#${id}-p2)" stroke="${stroke}" stroke-opacity="0.18" stroke-width="0.6" transform="rotate(${a2} ${cx} ${cy})" />`
      );
    }

    const seeds = [];
    const ga = Math.PI * (3 - Math.sqrt(5));
    const seedCount = 92;
    for (let i = 0; i < seedCount; i++) {
      const r = 21 * Math.sqrt(i / seedCount);
      const th = i * ga;
      const x = cx + r * Math.cos(th);
      const y = cy + r * Math.sin(th);
      const fill = i % 3 === 0 ? "#8a5a1c" : i % 2 === 0 ? "#3c2312" : "#c68a27";
      seeds.push(
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.45" fill="${fill}" opacity="0.82" />`
      );
    }

    return `
      <svg viewBox="0 0 200 220" width="${size}" height="${Math.round(
      size * 1.1
    )}" aria-hidden="true">
        <defs>
          <linearGradient id="${id}-p1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e5b33d" />
            <stop offset="100%" stop-color="#b57415" />
          </linearGradient>
          <linearGradient id="${id}-p2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f2cd69" />
            <stop offset="100%" stop-color="#cf8d1c" />
          </linearGradient>
          <radialGradient id="${id}-c" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stop-color="#4e2e16" />
            <stop offset="100%" stop-color="#22140b" />
          </radialGradient>
        </defs>
        <path d="M ${cx} ${cy + 22} Q ${cx - 4} 164, ${cx + 3} 214"
              stroke="${stemColor}" stroke-width="3.6" stroke-linecap="round" fill="none" />
        <path d="M ${cx - 1} 148 C ${cx - 26} 138, ${cx - 42} 154, ${
      cx - 32
    } 170 C ${cx - 16} 168, ${cx - 6} 159, ${cx - 1} 148 Z"
              fill="${stemColor}" opacity="0.9" />
        <path d="M ${cx + 1} 166 C ${cx + 24} 156, ${cx + 40} 172, ${
      cx + 29
    } 188 C ${cx + 14} 185, ${cx + 5} 176, ${cx + 1} 166 Z"
              fill="${stemColor}" opacity="0.82" />
        ${backPetals.join("")}
        ${frontPetals.join("")}
        <circle cx="${cx}" cy="${cy}" r="24" fill="url(#${id}-c)" />
        ${seeds.join("")}
      </svg>
    `;
  }

  function sketchArt(kind) {
    if (kind === "sunflower") {
      return botanicalSunflower({ size: 118 });
    }
    if (kind === "sprig") {
      return `
        <svg viewBox="0 0 180 130" width="160" height="115" aria-hidden="true">
          <path d="M 30 112 Q 86 72 146 28" stroke="#6a825f" stroke-width="2" fill="none" />
          <path d="M 62 90 C 46 72 52 54 70 58 C 72 72 68 82 62 90 Z" fill="#6a825f" opacity="0.85" />
          <path d="M 96 66 C 110 74 128 70 128 54 C 112 52 102 58 96 66 Z" fill="#596f50" opacity="0.85" />
          <circle cx="144" cy="30" r="14" fill="none" stroke="#e5b33d" stroke-width="1.5" stroke-dasharray="3 3" />
          <circle cx="144" cy="30" r="5" fill="#dda328" />
        </svg>
      `;
    }
    if (kind === "moon") {
      return `
        <svg viewBox="0 0 180 130" width="160" height="115" aria-hidden="true">
          <path d="M 98 28 A 34 34 0 1 0 112 94 A 27 27 0 1 1 98 28 Z" fill="none" stroke="#e8c361" stroke-width="1.8" />
          <circle cx="52" cy="40" r="1.6" fill="#f2ebdc" />
          <circle cx="132" cy="44" r="1.8" fill="#e8c361" />
          <circle cx="142" cy="88" r="1.3" fill="#f2ebdc" opacity="0.7" />
          <circle cx="48" cy="92" r="1.3" fill="#f2ebdc" opacity="0.6" />
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 180 130" width="160" height="115" aria-hidden="true">
        <line x1="28" y1="88" x2="152" y2="88" stroke="#f2ebdc" stroke-opacity="0.3" stroke-width="1.2" />
        <path d="M 60 88 A 30 30 0 0 1 120 88" fill="none" stroke="#e5b33d" stroke-width="1.8" />
        <line x1="90" y1="42" x2="90" y2="52" stroke="#e5b33d" stroke-width="1.4" />
        <line x1="56" y1="54" x2="64" y2="62" stroke="#e5b33d" stroke-width="1.4" />
        <line x1="124" y1="54" x2="116" y2="62" stroke="#e5b33d" stroke-width="1.4" />
        <line x1="42" y1="74" x2="52" y2="77" stroke="#e5b33d" stroke-width="1.4" />
        <line x1="138" y1="74" x2="128" y2="77" stroke="#e5b33d" stroke-width="1.4" />
      </svg>
    `;
  }

  // ---------- Pre-baked Paper Grain (0ms per frame) ----------
  function initPaperGrain() {
    const el = $(".paper-grain");
    if (!el || reducedMotion) return;
    const size = 96;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const g = c.getContext("2d");
    const img = g.createImageData(size, size);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = (Math.random() * 255) | 0;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    el.style.backgroundImage = `url(${c.toDataURL("image/png")})`;
  }

  // ---------- Event-Driven Sky Stars & Sparks Canvas ----------
  const canvas = $("#sky-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const starLayer = document.createElement("canvas");
  const starCtx = starLayer.getContext("2d");
  let w = 0;
  let h = 0;
  let dpr = 1;
  let sparks = [];
  let skyRafId = 0;
  let maxScroll = 1;
  let filmCenters = [];

  function drawStaticStars() {
    if (!ctx || !starCtx) return;
    starLayer.width = canvas.width;
    starLayer.height = canvas.height;
    starCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    starCtx.clearRect(0, 0, w, h);

    const n = Math.min(58, Math.floor((w * h) / 18000));
    starCtx.fillStyle = "#f2ebdc";
    for (let i = 0; i < n; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = Math.random() * 1.1 + 0.35;
      starCtx.globalAlpha = Math.random() * 0.45 + 0.16;
      starCtx.beginPath();
      starCtx.arc(x, y, r, 0, Math.PI * 2);
      starCtx.fill();
    }
    starCtx.globalAlpha = 1;
    blitStarLayer();
  }

  function blitStarLayer() {
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(starLayer, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function cacheLayoutMetrics() {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const filmGrid = $("#film-grid");
    if (filmGrid) {
      filmCenters = $$(".film-card", filmGrid).map(
        (card) => card.offsetLeft + card.clientWidth / 2
      );
    }
  }

  function resize(force = false) {
    if (!canvas || !ctx) return;
    const nw = window.innerWidth;
    const nh = window.innerHeight;
    // Ignore minor mobile URL-bar height jitter during scrolling
    if (!force && nw === w && Math.abs(nh - h) < 120) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = nw;
    h = nh;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    drawStaticStars();
    cacheLayoutMetrics();
  }

  function ensureSkyLoop() {
    if (skyRafId || reducedMotion) return;
    skyRafId = requestAnimationFrame(drawSky);
  }

  function burstSparks(x, y, count = 26) {
    if (reducedMotion) return;
    const palette = ["#f2ebdc", "#ebc052", "#dda328", "#e3a668"];
    // Keep active spark pool bounded for low-end phones
    if (sparks.length > 140) sparks.splice(0, sparks.length - 100);
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const spd = Math.random() * 3 + 1;
      sparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        decay: Math.random() * 0.018 + 0.016,
        r: Math.random() * 1.8 + 0.8,
        color: palette[i % palette.length],
      });
    }
    ensureSkyLoop();
  }

  function sparkSalvo(rounds = 3) {
    if (reducedMotion) return;
    for (let i = 0; i < rounds; i++) {
      setTimeout(() => {
        burstSparks(
          w * (0.2 + Math.random() * 0.6),
          h * (0.16 + Math.random() * 0.28),
          28
        );
      }, i * 320);
    }
  }

  function drawSky() {
    skyRafId = 0;
    if (!ctx) return;

    blitStarLayer();

    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.97;
      p.vy = p.vy * 0.97 + 0.045;
      p.life -= p.decay;
      if (p.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    // Stop RAF loop completely when idle (0% CPU/GPU while scrolling!)
    if (sparks.length > 0) {
      skyRafId = requestAnimationFrame(drawSky);
    }
  }

  function burstPetals(x, y, n = 10) {
    if (reducedMotion) return;
    const frag = document.createDocumentFragment();
    const els = [];
    for (let i = 0; i < n; i++) {
      const el = document.createElement("div");
      el.className = "petal-speck";
      const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.3;
      const dist = 46 + Math.random() * 82;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--dx", `${(Math.cos(ang) * dist).toFixed(1)}px`);
      el.style.setProperty("--dy", `${(Math.sin(ang) * dist - 18).toFixed(1)}px`);
      el.style.setProperty("--rot", `${(Math.random() * 320 - 160).toFixed(0)}deg`);
      frag.appendChild(el);
      els.push(el);
    }
    document.body.appendChild(frag);
    setTimeout(() => {
      for (const el of els) el.remove();
    }, 1100);
  }

  // ---------- Built-in Warm Piano Audio (Default ON, louder & clear on phones) ----------
  const musicBtn = $("#music-btn");
  const musicLabel = $("#music-label");
  const customAudio = $("#custom-audio");
  let playing = false;
  let userMuted = false;
  let audioCtx = null;
  let masterGain = null;
  let compressor = null;
  let loopId = null;
  let stepIdx = 0;

  const notes = [
    220.0, 261.63, 329.63, 493.88, 329.63, 261.63,
    174.61, 220.0, 261.63, 329.63, 261.63, 220.0,
    261.63, 329.63, 392.0, 493.88, 392.0, 329.63,
    196.0, 246.94, 293.66, 329.63, 293.66, 246.94,
  ];

  function playNote(freq) {
    if (!audioCtx || audioCtx.state !== "running" || !masterGain) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const shimmer = audioCtx.createOscillator();
    const shimmerGain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    // Richer piano/music-box timbre that carries clearly on phone speakers
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    shimmer.type = "sine";
    shimmer.frequency.setValueAtTime(freq * 2, now);
    shimmerGain.gain.setValueAtTime(0.22, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.58, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.55);

    osc.connect(filter);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    shimmer.start(now);
    osc.stop(now + 2.65);
    shimmer.stop(now + 2.65);
  }

  function setMusicUI(on) {
    if (musicBtn) musicBtn.setAttribute("aria-pressed", String(on));
    if (musicLabel) musicLabel.textContent = on ? "sound on" : "sound off";
  }

  function removeGestureUnlock() {
    window.removeEventListener("pointerdown", onFirstGesture);
    window.removeEventListener("touchstart", onFirstGesture);
    window.removeEventListener("click", onFirstGesture);
    window.removeEventListener("keydown", onFirstGesture);
  }

  function onFirstGesture(e) {
    if (e.target && e.target.closest && e.target.closest("#music-btn")) return;
    if (userMuted) {
      removeGestureUnlock();
      return;
    }
    startAudio();
  }

  function bindGestureUnlock() {
    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
    window.addEventListener("touchstart", onFirstGesture, { passive: true });
    window.addEventListener("click", onFirstGesture, { passive: true });
    window.addEventListener("keydown", onFirstGesture, { passive: true });
  }

  function startNoteLoop() {
    if (loopId) return;
    playNote(notes[stepIdx % notes.length]);
    stepIdx++;
    loopId = setInterval(() => {
      playNote(notes[stepIdx % notes.length]);
      stepIdx++;
    }, 680);
  }

  async function startAudio({ fromUser = false } = {}) {
    if (userMuted && !fromUser) return;
    if (fromUser) userMuted = false;

    if (C.musicUrl && customAudio) {
      try {
        if (!customAudio.src) customAudio.src = C.musicUrl;
        customAudio.volume = 0.95;
        await customAudio.play();
        playing = true;
        setMusicUI(true);
        removeGestureUnlock();
      } catch {
        setMusicUI(true);
      }
      return;
    }

    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;

    if (!audioCtx) {
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, audioCtx.currentTime);
      compressor.knee.setValueAtTime(18, audioCtx.currentTime);
      compressor.ratio.setValueAtTime(4, audioCtx.currentTime);
      compressor.attack.setValueAtTime(0.01, audioCtx.currentTime);
      compressor.release.setValueAtTime(0.18, audioCtx.currentTime);

      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      masterGain.connect(compressor);
      compressor.connect(audioCtx.destination);
    }

    if (audioCtx.state === "suspended") {
      await audioCtx.resume().catch(() => {});
    }

    if (audioCtx.state !== "running") {
      // Browser blocked autoplay until first tap — stay visibly ON & arm unlock listener
      setMusicUI(true);
      return;
    }

    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setValueAtTime(Math.max(0.001, masterGain.gain.value), audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.95, audioCtx.currentTime + 0.35);

    playing = true;
    startNoteLoop();
    setMusicUI(true);
    removeGestureUnlock();
  }

  function stopAudio() {
    userMuted = true;
    removeGestureUnlock();
    if (customAudio && !customAudio.paused) customAudio.pause();
    if (loopId) {
      clearInterval(loopId);
      loopId = null;
    }
    if (masterGain && audioCtx) {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.08);
    }
    playing = false;
    setMusicUI(false);
  }

  // ---------- Populate Content ----------
  function populate() {
    const rec = C.recipientName || "Eva";
    const nick = C.recipientNickname || "my sunflower";
    const sender = C.senderName || "Fardin";
    const year = C.targetYear || 2027;

    document.title = `Happy New Year ${rec}, ${nick} · ${year}`;
    $("#header-label").textContent = C.headerLabel || `${sender} → ${rec} · ${nick}`;
    $("#gate-stamp").textContent = C.dateStamp || "31 · 12 · 2026";
    $("#gate-name").textContent = rec;
    $("#gate-nick").textContent = nick;
    $("#from-line").textContent = `from ${sender}`;

    $("#hero-title-1").textContent = C.heroTitleLine1 || `Happy New Year ${rec},`;
    $("#hero-title-2").textContent = C.heroTitleLine2 || `${nick}.`;
    $("#hero-line").textContent = C.heroLine || "";

    $("#letter-greeting").textContent = C.letterGreeting || `${rec}, ${nick},`;
    $("#letter-signoff").textContent = C.letterSignoff || "Always around,";
    $("#letter-sender").textContent = sender;
    $("#env-modal-sender").textContent = sender;
    $("#closing-kicker").textContent = C.closingKicker || "one last thing";
    $("#closing-line").textContent =
      C.closingLine || "Hope 2027 is genuinely kind to you.";
    $("#closing-sender").textContent = sender;
    $("#footer-text").textContent = C.footerText || `Made by ${sender} for ${rec} · ${nick} · ${year}`;

    $("#gate-flower").innerHTML = botanicalSunflower({ size: 120, inkMode: true });
    $("#hero-flower").innerHTML = botanicalSunflower({ size: 240 });
    $("#mini-sunflower").innerHTML = botanicalSunflower({ size: 58 });
    $("#letter-sprig").innerHTML = botanicalSunflower({ size: 60, inkMode: true });
    $("#closing-flower").innerHTML = botanicalSunflower({ size: 128 });

    $("#letter-body").innerHTML = (C.letterParagraphs || [])
      .map((p) => `<p>${esc(p)}</p>`)
      .join("");

    // 01 / Film snapshots + mobile swipe dots
    const filmGrid = $("#film-grid");
    const dotsWrap = $("#film-dots");
    filmGrid.innerHTML = "";
    dotsWrap.innerHTML = "";
    (C.snapshots || []).forEach((s, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "film-card reveal";
      btn.setAttribute("aria-label", `Open snapshot: ${s.title}`);
      const media = s.photo
        ? `<img src="${esc(s.photo)}" alt="${esc(s.title)}" loading="lazy" />`
        : sketchArt(s.sketch);
      btn.innerHTML = `
        <div class="film-media">${media}</div>
        <div class="film-meta">
          <span class="mono-meta">frame ${esc(s.frame || "")}</span>
          <span class="mono-meta">${esc(s.tag || "")}</span>
        </div>
        <h3 class="film-title">${esc(s.title || "")}</h3>
        <p class="film-note">${esc(s.note || "")}</p>
      `;
      btn.addEventListener("click", () => openSnapModal(s));
      filmGrid.appendChild(btn);

      const dot = document.createElement("span");
      dot.className = `carousel-dot${i === 0 ? " is-active" : ""}`;
      dotsWrap.appendChild(dot);
    });

    let filmRaf = 0;
    let lastActiveDot = 0;
    filmGrid.addEventListener(
      "scroll",
      () => {
        if (filmRaf) return;
        filmRaf = requestAnimationFrame(() => {
          filmRaf = 0;
          if (!filmCenters.length) cacheLayoutMetrics();
          if (!filmCenters.length) return;
          const center = filmGrid.scrollLeft + filmGrid.clientWidth / 2;
          let bestIdx = 0;
          let bestDist = Infinity;
          for (let idx = 0; idx < filmCenters.length; idx++) {
            const dist = Math.abs(center - filmCenters[idx]);
            if (dist < bestDist) {
              bestDist = dist;
              bestIdx = idx;
            }
          }
          if (bestIdx !== lastActiveDot) {
            lastActiveDot = bestIdx;
            $$(".carousel-dot", dotsWrap).forEach((d, idx) =>
              d.classList.toggle("is-active", idx === bestIdx)
            );
          }
        });
      },
      { passive: true }
    );

    // 02 / Folded note flip cards
    const notesGrid = $("#notes-grid");
    notesGrid.innerHTML = "";
    (C.notes || []).forEach((n) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "note-card reveal";
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", `Flip note: ${n.front}`);
      btn.innerHTML = `
        <div class="note-inner">
          <div class="note-face note-front">
            <span class="note-num">${esc(n.num || "")}</span>
            <h3 class="note-front-title">${esc(n.front || "")}</h3>
            <span class="note-tap">tap to flip</span>
          </div>
          <div class="note-face note-back">
            <p>${esc(n.back || "")}</p>
          </div>
        </div>
      `;
      btn.addEventListener("click", () => {
        const flipped = btn.classList.toggle("is-flipped");
        btn.setAttribute("aria-pressed", String(flipped));
      });
      notesGrid.appendChild(btn);
    });

    // 03 / Open When Envelopes
    renderOpenWhen();
    // 04 / Pick a petal deck
    initPetals();
  }

  // ---------- Open When Envelopes ----------
  function renderOpenWhen() {
    const opened = safeGet(OPENED_ENVS_KEY, {});
    const grid = $("#envelopes-grid");
    grid.innerHTML = "";
    (C.openWhen || []).forEach((item) => {
      const isRead = Boolean(opened[item.id]);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mini-env reveal${isRead ? " is-opened" : ""}`;
      btn.innerHTML = `
        <div class="mini-env__top">
          <span class="mini-env__label">${esc(item.label || "open when")}</span>
          <span class="mini-env__dot" aria-hidden="true"></span>
        </div>
        <h3 class="mini-env__title">${esc(item.title || "")}</h3>
        <span class="mini-env__status">${isRead ? "opened · tap to reread" : "sealed · tap to open"}</span>
      `;
      btn.addEventListener("click", () => {
        const next = safeGet(OPENED_ENVS_KEY, {});
        next[item.id] = true;
        safeSet(OPENED_ENVS_KEY, next);
        btn.classList.add("is-opened");
        $(".mini-env__status", btn).textContent = "opened · tap to reread";
        openEnvModal(item);
      });
      grid.appendChild(btn);
    });
  }

  // ---------- Pick a Petal Deck ----------
  let petalDeck = [];
  let petalPos = 0;

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function initPetals() {
    const items = C.petals || [];
    petalDeck = shuffle(items);
    petalPos = 0;
    $("#petal-counter").textContent = `tap to pull · 0 / ${petalDeck.length}`;
    $("#reset-petals-btn").hidden = true;
  }

  function pickPetal(triggerEl) {
    if (!petalDeck.length) return;
    if (petalPos >= petalDeck.length) {
      petalDeck = shuffle(C.petals || []);
      petalPos = 0;
    }

    const quoteEl = $("#petal-quote");
    const nextText = petalDeck[petalPos++];

    quoteEl.classList.add("is-swapping");
    setTimeout(() => {
      quoteEl.textContent = `“${nextText}”`;
      quoteEl.classList.remove("is-swapping");
    }, 180);

    $("#petal-counter").textContent = `note ${petalPos} / ${petalDeck.length}`;
    $("#reset-petals-btn").hidden = petalPos < petalDeck.length;

    const sf = $("#mini-sunflower");
    sf.classList.remove("is-tapped");
    void sf.offsetWidth;
    sf.classList.add("is-tapped");

    const rect = (triggerEl || sf).getBoundingClientRect();
    burstPetals(rect.left + rect.width / 2, rect.top + rect.height / 2, 7);
  }

  // ---------- Modals ----------
  function showModal(id) {
    const m = $(`#${id}`);
    if (!m) return;
    m.hidden = false;
    const x = $(".modal-x", m);
    if (x) x.focus();
  }

  function closeModal(id) {
    const m = $(`#${id}`);
    if (m) m.hidden = true;
  }

  function openSnapModal(s) {
    $("#modal-media").innerHTML = s.photo
      ? `<img src="${esc(s.photo)}" alt="${esc(s.title)}" />`
      : sketchArt(s.sketch);
    $("#modal-frame").textContent = `frame ${s.frame || ""} · ${s.tag || ""}`;
    $("#modal-title").textContent = s.title || "";
    $("#modal-note").textContent = s.note || "";
    showModal("snap-modal");
  }

  function openEnvModal(item) {
    $("#env-modal-stamp").textContent = item.stamp || "NOTE";
    $("#env-modal-title").textContent = item.title || "";
    $("#env-modal-body").innerHTML = (item.body || [])
      .map((p) => `<p>${esc(p)}</p>`)
      .join("");
    showModal("env-modal");
  }

  // ---------- Downloadable Keepsake Card (1080x1350 PNG) ----------
  function wrapCanvasText(context, text, x, y, maxWidth, lineHeight) {
    const words = String(text).split(" ");
    let line = "";
    let cy = y;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (context.measureText(test).width > maxWidth && line) {
        context.fillText(line, x, cy);
        line = words[i];
        cy += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) context.fillText(line, x, cy);
    return cy + lineHeight;
  }

  async function generateKeepsakeCard() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready.catch(() => {});
    }
    const c = document.createElement("canvas");
    c.width = 1080;
    c.height = 1350;
    const g = c.getContext("2d");

    // Warm matte paper background
    g.fillStyle = "#101210";
    g.fillRect(0, 0, c.width, c.height);

    // Cream stationery card inset
    g.fillStyle = "#f2ead8";
    g.fillRect(68, 76, 944, 1198);

    // Hairline border inside card
    g.strokeStyle = "rgba(27, 23, 19, 0.16)";
    g.lineWidth = 2;
    g.strokeRect(98, 106, 884, 1138);

    // Top stamps
    g.fillStyle = "#7b6f5f";
    g.font = '500 22px "IBM Plex Mono", monospace';
    g.textAlign = "left";
    g.fillText("01 · 01 · 2027", 142, 168);

    g.textAlign = "right";
    g.fillStyle = "#8f4726";
    g.fillText("NEW YEAR KEEPSAKE", 938, 168);

    // Draw botanical sunflower centered
    const cx = 540;
    const cy = 440;
    // Stem + leaves
    g.strokeStyle = "#4c6244";
    g.lineWidth = 9;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(cx, cy + 56);
    g.quadraticCurveTo(cx - 10, cy + 165, cx + 6, cy + 250);
    g.stroke();

    g.fillStyle = "#5b7251";
    g.beginPath();
    g.ellipse(cx - 56, cy + 152, 46, 20, -0.42, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.ellipse(cx + 56, cy + 188, 44, 18, 0.44, 0, Math.PI * 2);
    g.fill();

    // Two rings of petals
    for (let ring = 0; ring < 2; ring++) {
      const count = 14;
      const offset = ring === 0 ? 0 : Math.PI / count;
      const len = ring === 0 ? 156 : 132;
      const wP = ring === 0 ? 22 : 18;
      for (let i = 0; i < count; i++) {
        g.save();
        g.translate(cx, cy);
        g.rotate((Math.PI * 2 * i) / count + offset);
        g.fillStyle = ring === 0 ? "#d99b24" : "#f1cb66";
        g.beginPath();
        g.ellipse(0, -len * 0.62, wP, len * 0.42, 0, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = "rgba(43, 33, 23, 0.16)";
        g.lineWidth = 1.5;
        g.stroke();
        g.restore();
      }
    }

    // Center seed disk (golden angle)
    g.fillStyle = "#2b1a0e";
    g.beginPath();
    g.arc(cx, cy, 56, 0, Math.PI * 2);
    g.fill();
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < 120; i++) {
      const r = 49 * Math.sqrt(i / 120);
      const th = i * ga;
      g.fillStyle = i % 3 === 0 ? "#9c6821" : i % 2 === 0 ? "#4e2e16" : "#d0922a";
      g.beginPath();
      g.arc(cx + r * Math.cos(th), cy + r * Math.sin(th), 3.1, 0, Math.PI * 2);
      g.fill();
    }

    // Headline (no "my sunflower" on the keepsake card)
    g.textAlign = "center";
    g.fillStyle = "#1b1713";
    g.font = 'italic 58px "Fraunces", Georgia, serif';
    g.fillText("Happy New Year,", cx, 780);
    g.fillStyle = "#9e6b10";
    g.font = 'italic 72px "Fraunces", Georgia, serif';
    g.fillText(`${C.recipientName || "Eva"}.`, cx, 860);

    // Subtle divider
    g.strokeStyle = "rgba(27, 23, 19, 0.16)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(410, 906);
    g.lineTo(670, 906);
    g.stroke();

    // Keepsake message
    const quote =
      C.keepsakeQuote ||
      "Thank you for making 2026 easier just by being around. Hope 2027 brings you calmer days, real laughs, and everything you've been quietly hoping for.";

    g.fillStyle = "#4c4237";
    g.font = '400 29px "Fraunces", Georgia, serif';
    wrapCanvasText(g, quote, cx, 948, 740, 44);

    // Signature
    g.fillStyle = "#8f4726";
    g.font = '600 58px "Caveat", cursive';
    g.fillText(`— ${C.senderName || "Fardin"}`, cx, 1162);

    g.fillStyle = "#7b6f5f";
    g.font = '500 18px "IBM Plex Mono", monospace';
    g.fillText((C.keepsakeSubline || "always around · 2027").toUpperCase(), cx, 1206);

    const dataUrl = c.toDataURL("image/png");
    $("#keepsake-img").src = dataUrl;
    $("#keepsake-download").href = dataUrl;
    showModal("keepsake-modal");
  }

  // ---------- Midnight Timer & Live Status ----------
  const targetMs = new Date(
    C.countdownTarget || "2027-01-01T00:00:00+06:00"
  ).getTime();
  const cdH = $("#cd-hours");
  const cdM = $("#cd-mins");
  const cdS = $("#cd-secs");
  const daysNote = $("#days-note");
  const gateNote = $("#gate-note");
  const openBtn = $("#open-btn");
  const openBtnText = $("#open-btn-text");
  const liveStatus = $("#live-status-line");
  let unlockedAtMidnight = false;

  const pad = (n) => String(n).padStart(2, "0");

  let lastLiveText = "";
  let lastGateText = "";

  function tickCountdown() {
    if (document.hidden) return;
    const diff = targetMs - Date.now();

    if (diff <= 0) {
      const elapsed = Math.floor(Math.abs(diff) / 1000);
      const ed = Math.floor(elapsed / 86400);
      const eh = Math.floor((elapsed % 86400) / 3600);
      const em = Math.floor((elapsed % 3600) / 60);
      const es = elapsed % 60;

      const gText = `It's ${C.targetYear || 2027}. Happy New Year, ${C.recipientName || "Eva"}.`;
      if (gateNote && gText !== lastGateText) {
        lastGateText = gText;
        gateNote.textContent = gText;
      }

      if (liveStatus) {
        const lText =
          ed > 0
            ? `${C.targetYear || 2027} started ${ed}d ${pad(eh)}h ${pad(em)}m ago`
            : `${C.targetYear || 2027} started ${pad(eh)}h ${pad(em)}m ${pad(es)}s ago`;
        if (lText !== lastLiveText) {
          lastLiveText = lText;
          liveStatus.textContent = lText;
        }
      }

      if (!unlockedAtMidnight) {
        unlockedAtMidnight = true;
        sparkSalvo(3);
      }
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hrs = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    if (liveStatus) {
      const lText =
        days > 0
          ? `${C.targetYear || 2027} arrives in ${days}d ${pad(hrs)}h ${pad(mins)}m`
          : `${C.targetYear || 2027} arrives in ${pad(hrs)}h ${pad(mins)}m ${pad(secs)}s`;
      if (lText !== lastLiveText) {
        lastLiveText = lText;
        liveStatus.textContent = lText;
      }
    }

    const gText = "A small page for you, whenever you’re ready to open it.";
    if (gateNote && gText !== lastGateText) {
      lastGateText = gText;
      gateNote.textContent = gText;
    }
  }

  // ---------- GPU-Only Reading Progress Line ----------
  function setupScrollUI() {
    const bar = $("#read-progress-fill");
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!bar) return;
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
  }

  // ---------- Open Envelope & Scroll Reveals ----------
  function setupReveals() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reducedMotion) {
      els.forEach((e) => e.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );
    els.forEach((e) => io.observe(e));
  }

  function openEnvelope() {
    if (openBtn.disabled) return;
    startAudio();

    const exp = $("#experience");
    const gate = $("#gate-screen");
    exp.classList.remove("is-hidden");
    exp.setAttribute("aria-hidden", "false");
    document.body.classList.remove("is-locked");

    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      cacheLayoutMetrics();
      setupReveals();
      setupScrollUI();
      gate.classList.add("is-opened");
    });

    setTimeout(() => {
      sparkSalvo(2);
      burstPetals(w / 2, h * 0.42, 10);
    }, 180);

    setTimeout(() => {
      gate.style.display = "none";
    }, 900);
  }

  // ---------- Bind Events ----------
  function bindEvents() {
    window.addEventListener("resize", () => resize(false), { passive: true });
    window.addEventListener("load", cacheLayoutMetrics, { passive: true });
    openBtn.addEventListener("click", openEnvelope);

    if (musicBtn) {
      musicBtn.addEventListener("click", () => {
        const isActivelyAudible =
          playing &&
          ((C.musicUrl && customAudio && !customAudio.paused) ||
            (audioCtx && audioCtx.state === "running"));
        if (isActivelyAudible) stopAudio();
        else startAudio({ fromUser: true });
      });
    }

    const heroFlower = $("#hero-flower");
    const tapHeroFlower = () => {
      heroFlower.classList.remove("is-tapped");
      void heroFlower.offsetWidth;
      heroFlower.classList.add("is-tapped");
      const r = heroFlower.getBoundingClientRect();
      burstPetals(r.left + r.width / 2, r.top + r.height * 0.4, 12);
      burstSparks(r.left + r.width / 2, Math.max(80, r.top + 30), 26);
    };
    heroFlower.addEventListener("click", tapHeroFlower);
    heroFlower.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        tapHeroFlower();
      }
    });

    // Pick a petal interactions
    const pickBtn = $("#pick-petal-btn");
    pickBtn.addEventListener("click", () => pickPetal(pickBtn));
    const miniSf = $("#mini-sunflower");
    miniSf.addEventListener("click", () => pickPetal(miniSf));
    miniSf.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pickPetal(miniSf);
      }
    });
    $("#reset-petals-btn").addEventListener("click", () => {
      initPetals();
      $("#petal-quote").textContent = "“Fresh stem. Tap again whenever you want.”";
    });

    // Generic modal close
    document.addEventListener("click", (e) => {
      const targetId = e.target.dataset?.close;
      if (targetId) closeModal(targetId);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["snap-modal", "env-modal", "keepsake-modal"].forEach(closeModal);
      }
    });

    const closingFlower = $("#closing-flower");
    const tapClosingFlower = () => {
      closingFlower.classList.remove("is-tapped");
      void closingFlower.offsetWidth;
      closingFlower.classList.add("is-tapped");
      const r = closingFlower.getBoundingClientRect();
      burstPetals(r.left + r.width / 2, r.top + r.height * 0.4, 14);
      burstSparks(r.left + r.width / 2, Math.max(90, r.top + 10), 28);
    };
    closingFlower.addEventListener("click", tapClosingFlower);
    closingFlower.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        tapClosingFlower();
      }
    });

    // Keepsake PNG generator
    $("#keepsake-btn").addEventListener("click", generateKeepsakeCard);

    // Footer actions
    $("#spark-btn").addEventListener("click", () => {
      sparkSalvo(3);
      burstPetals(w / 2, h * 0.45, 12);
    });

    $("#reply-btn").addEventListener("click", async () => {
      const msg = C.replyText || "Saw the page, Fardin. Happy New Year 2027!";
      const toast = $("#reply-toast");
      try {
        await navigator.clipboard.writeText(msg);
        toast.textContent = `Copied: "${msg}"`;
      } catch {
        toast.textContent = `Copy: "${msg}"`;
      }
      setTimeout(() => {
        toast.textContent = "";
      }, 4000);
    });
  }

  // ---------- Init ----------
  document.body.classList.add("is-locked");
  initPaperGrain();
  populate();
  resize(true);
  tickCountdown();
  setInterval(tickCountdown, 1000);
  bindEvents();
  bindGestureUnlock();
  startAudio();
})();
