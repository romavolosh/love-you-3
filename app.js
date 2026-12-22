(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt = n => Math.round(n).toLocaleString("uk-UA").replace(/\s/g, "\u00a0");

/* ---------- data (counted from the chat export, 1 Jan – 22 Dec 2026) ---------- */
const MONTHS = [7323,2447,3399,2706,2916,3402,4088,3756,2152,3743,3628,3621];
const HOURS = [4281,1025,197,35,210,43,91,149,480,1084,1768,2190,2135,1786,1885,1708,1985,2122,2005,1675,2405,2958,4696,6268];
const CAL = [6,20,202,341,695,419,465,441,232,1579,142,21,180,26,40,56,21,9,25,30,0,16,24,9,6,78,234,565,246,532,663,221,145,0,0,8,1,3,22,1,15,1,2,5,7,2,1,0,5,1,105,360,211,331,435,235,287,15,28,64,174,79,86,64,174,409,85,86,62,62,61,7,253,216,159,77,64,38,173,336,103,49,83,64,95,63,46,93,56,18,17,21,4,7,18,131,69,43,36,199,185,85,88,108,50,47,139,269,77,83,62,49,11,139,489,65,76,65,53,21,31,27,39,56,108,92,60,148,189,114,108,42,19,114,90,29,54,139,91,43,26,73,110,80,36,52,291,284,89,176,106,84,127,54,102,59,55,116,151,141,151,308,225,28,46,134,178,95,89,80,41,16,23,68,65,412,245,104,95,64,46,265,102,286,160,87,132,82,70,81,64,14,21,6,12,58,49,83,147,95,209,167,352,674,214,187,124,60,39,92,102,54,59,73,261,576,257,149,136,166,133,157,125,145,67,38,26,120,41,100,95,75,96,2,51,192,110,103,135,56,115,59,38,55,90,97,129,55,9,37,39,5,24,29,17,2,98,144,41,7,146,140,77,257,151,107,2,9,9,56,68,108,144,131,137,63,256,44,155,208,174,66,97,54,3,14,2,4,17,209,109,133,241,70,196,57,126,88,149,231,164,104,332,109,144,110,237,79,118,4,0,0,4,2,8,1,80,133,232,113,104,268,85,125,197,134,116,130,205,461,76,115,266,81,125,184,154,136,152,215,228,163,255,282,149,186,192,91,130,191,173,209,143,103,135,25];
const PHOTOS = [["01","10 січня"],["02","28 січня"],["03","20 лютого"],["04","8 травня"],["05","1 липня, море"],["06","15 вересня, Франківськ"],["07","15 вересня, обкладинка"],["08","15 вересня, вечір"],["09","2 листопада"],["10","11 листопада"],["11","17 грудня"]];

/* ---------- build slides ---------- */
const face = i => { const f = document.createElement("i"); f.className = "face"; f.style.backgroundPosition = `${(i % 10) / 9 * 100}% ${Math.floor(i / 10) / 7 * 100}%`; return f; };
for (let r = 0; r < 5; r++) {
  const row = document.createElement("div"); row.className = "frow";
  for (let k = 0; k < 2; k++) for (let i = 0; i < 16; i++) row.append(face((r * 16 + i) % 80));
  $("#coverRows").append(row);
}
const shade = n => n > 300 ? "#7a1f00" : n > 180 ? "#c93a00" : n > 90 ? "#ff6a2b" : n > 30 ? "#ffa274" : "#ffcfae";
$("#cal").innerHTML = CAL.map((n, i) => `<i style="--i:${i};--c:${shade(n)}"${n ? "" : ' class="no"'}></i>`).join("");
const MN = ["січень","лютий","берез.","квіт.","травень","червень","липень","серп.","верес.","жовт.","лист.","груд."];
$("#months").innerHTML = MONTHS.map((n, i) => `<div${i ? "" : ' class="max"'}><b>${MN[i]}</b><span style="--i:${i};--w:${n / 7323}">${fmt(n)}</span></div>`).join("");
$("#clock").innerHTML = HOURS.map((n, h) => {
  const a = h / 24 * Math.PI * 2 - Math.PI / 2, r1 = 48, len = 3 + n / 6268 * 46, x = Math.cos(a), y = Math.sin(a);
  return `<line class="${h >= 21 || h < 1 ? "hot" : ""}" style="--i:${h};--l:${len}" x1="${x * r1}" y1="${y * r1}" x2="${x * (r1 + len)}" y2="${y * (r1 + len)}"/>`;
}).join("") + [[0,"00"],[6,"06"],[12,"12"],[18,"18"]].map(([h, t]) => { const a = h / 24 * Math.PI * 2 - Math.PI / 2; return `<text x="${Math.cos(a) * 36}" y="${Math.sin(a) * 36}">${t}</text>`; }).join("");

/* heart: exactly 280 points, one per "люблю тебе" */
(() => {
  const inside = (x, y) => { const a = x * x + y * y - 1; return a * a * a - x * x * y * y * y <= 0; };
  let pts = [], step = .2;
  while (pts.length < 280) { step *= .99; pts = []; let row = 0; for (let y = 1.25; y > -1.05; y -= step * .9, row++) for (let x = -1.2 + (row % 2) * step / 2; x < 1.2; x += step) if (inside(x, y)) pts.push([x, y]); }
  while (pts.length > 280) pts.splice(Math.floor(pts.length * .37), 1);
  const order = pts.map((_, i) => i).sort((a, b) => Math.sin(a * 99.7) - Math.sin(b * 99.7)), hers = new Set(order.slice(0, 102));
  $("#heart").innerHTML = '<defs><path id="h" d="M0 3.900C-6-.2-4.600-4.200-2.200-4.200-.9-4.200 0-3 0-2.300 0-3 .9-4.200 2.200-4.200 4.600-4.200 6-.2 0 3.900z"/></defs>' +
    pts.map(([x, y], i) => `<use href="#h" x="${(100 + x * 82).toFixed(1)}" y="${(102 - y * 80).toFixed(1)}" fill="${hers.has(i) ? "#ff5fae" : "#2f3cff"}" style="--d:${(.3 + Math.hypot(x, y) * .9 + (i % 7) * .04).toFixed(2)}s"/>`).join("");
})();

/* circles above and below the text block */
function layCloud() {
  const box = $("#cloud"); box.innerHTML = "";
  const W = innerWidth, H = innerHeight, u = Math.min(W / 100, H * .0052), size = u * 19, cols = Math.ceil(W / size) + 1, gap = u * 34;
  let k = 0;
  for (let y = -size * .3, r = 0; y < H; y += size * .92, r++) {
    if (y + size > H / 2 - gap && y < H / 2 + gap) continue;
    for (let c = 0; c < cols; c++) {
      const f = face((k * 7 + 3) % 80), s = size * (.82 + (k * 37 % 10) / 50);
      f.style.cssText += `;width:${s}px;height:${s}px;left:${c * size - (r % 2) * size / 2}px;top:${y}px;--d:${(k * 53 % 40) / 40}s;--t:${2 + k % 5 * .4}s`;
      box.append(f); k++;
    }
  }
}
$("#wave").innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="--h:${(.25 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * .43)) * .75).toFixed(2)};--t:${(.4 + i * 29 % 11 / 18).toFixed(2)}s"></i>`).join("");
$("#invaders").innerHTML = Array.from({ length: 28 }, (_, i) => `<i style="left:${i % 4 * 25 + 3}%;top:${Math.floor(i / 4) * 14 + 3}%">👾</i>`).join("");
$$(".laugh").forEach(el => el.innerHTML = [...el.textContent].map((c, i) => `<i style="--i:${i}">${c}</i>`).join(""));
$("#deck").innerHTML = PHOTOS.map(([n, t], i) => `<figure style="--r:${[-4, 3, -2, 5, -3, 2, -5, 4, -2, 3, 0][i]}deg"><img src="assets/p${n}.jpg" alt=""><figcaption>${t}</figcaption></figure>`).join("");
function layFlood() {
  for (const [id, n] of [["#floodV", 360], ["#floodK", 1080]]) {
    const el = $(id); el.textContent = "сильно ".repeat(n);
    /* binary search the size at which all n words exactly fill the screen */
    let lo = 2, hi = 60;
    for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; el.style.fontSize = m + "px"; el.scrollHeight > innerHeight + 1 ? hi = m : lo = m; }
    el.style.fontSize = lo + "px";
  }
}
const relayout = () => { layCloud(); layFlood(); };
let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(relayout, 200); });
relayout(); document.fonts?.ready.then(layFlood);

/* ---------- animated stickers ---------- */
const lots = $$("[data-anim]").map(el => ({ el, slide: el.closest(".slide"), a: window.lottie?.loadAnimation({ container: el, renderer: "svg", loop: true, autoplay: false, animationData: ANIM[el.dataset.anim] }) }));

/* ---------- music: a small synth loop, no audio files ---------- */
const music = (() => {
  let ctx, out, timer, next = 0, step = 0, muted = false;
  const chords = [[53,57,60,64],[57,60,64,67],[50,53,57,60],[55,59,62,65]], hz = m => 440 * 2 ** ((m - 69) / 12), S = 60 / 96 / 4;
  function tone(f, t, len, type, vol, cut) {
    const o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createBiquadFilter();
    o.type = type; o.frequency.value = f; l.type = "lowpass"; l.frequency.value = cut;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(l).connect(g).connect(out); o.start(t); o.stop(t + len + .05);
  }
  function kick(t) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .13); g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .28); o.connect(g).connect(out); o.start(t); o.stop(t + .3); }
  let noise;
  function hat(t, v, len) { const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(); s.buffer = noise; f.type = "highpass"; f.frequency.value = 7000; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + len); }
  function tick() {
    while (next < ctx.currentTime + .15) {
      const b = step % 16, c = chords[Math.floor(step / 16) % 4];
      if (b === 0) { c.forEach(n => tone(hz(n), next, S * 15, "sawtooth", .028, 900)); }
      if (b === 0 || b === 6 || b === 10) tone(hz(c[0] - 12), next, S * 3.5, "triangle", .2, 500);
      if (b % 8 === 0 || b === 10) kick(next);
      if (b % 8 === 4) hat(next, .13, .14);
      if (b % 2 === 0) hat(next, .035, .04);
      if ([0, 3, 6, 8, 11, 14].includes(b)) tone(hz(c[(step * 5 + (step >> 4)) % 4] + 12), next, .35, "square", .022, 2200);
      next += S; step++;
    }
  }
  return {
    start() {
      if (ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC(); out = ctx.createGain(); out.gain.value = muted ? 0 : .8; out.connect(ctx.destination);
      noise = ctx.createBuffer(1, ctx.sampleRate * .3, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      next = ctx.currentTime + .05; timer = setInterval(tick, 40);
    },
    mute(m) { muted = m; if (ctx) out.gain.setTargetAtTime(m ? 0 : .8, ctx.currentTime, .05); },
    hold(h) { if (!ctx) return; h ? ctx.suspend() : ctx.resume(); }
  };
})();

/* ---------- story engine ---------- */
const slides = $$(".slide"), hud = $("#hud"), root = document.documentElement;
const prog = $("#prog"); prog.innerHTML = slides.slice(1).map(() => "<i></i>").join("");
const bars = $$("i", prog);
let cur = -1, t = 0, held = false, userPaused = false, hooks = [], last = performance.now();
const paused = () => held || userPaused || document.hidden;
/* slide timers run on the story clock, so pausing freezes them too */
const at = (ms, fn) => hooks.push({ ms, fn });

function count(el, len = 1700) {
  const to = +el.dataset.count; if (calm) { el.textContent = fmt(to); return; }
  el.textContent = "0";
  const from = 350; el._c = { to, from, len };
}
const enter = {
  "s-photos": () => $$("#deck figure").forEach((f, i) => { f.classList.remove("here"); at(500 + i * 1250, () => f.classList.add("here")); }),
  "s-year": () => {
    const f = $("#flip"), end = $("#yearEnd"), lead = $(".s-year .lead");
    f.textContent = "23:59"; f.classList.remove("hit"); end.classList.remove("show"); lead.textContent = "17 листопада"; fx.clear();
    $$("#yearChat .msg").forEach(m => { m.classList.remove("show"); at(+m.dataset.at, () => m.classList.add("show")); });
    at(1900, () => { f.textContent = "00:00"; f.classList.add("hit"); lead.textContent = "18 листопада"; });
    [6800, 7500, 8300, 10200, 11200, 12400].forEach(ms => at(ms, () => fx.burst()));
    at(10000, () => end.classList.add("show"));
  },
  "s-quiz": () => $("#quiz").classList.remove("done")
};

function go(n) {
  n = Math.max(0, Math.min(slides.length - 1, n)); if (n === cur) return;
  const old = slides[cur], now = slides[n];
  slides.forEach(s => s.classList.remove("off"));
  if (old) { old.classList.remove("on"); old.classList.add("off"); old.inert = true; setTimeout(() => old.classList.remove("off"), 700); }
  cur = n; t = 0; hooks = []; now.inert = false; void now.offsetWidth; now.classList.add("on");
  hud.hidden = n === 0; hud.className = now.dataset.bar === "dark" ? "dark" : "";
  bars.forEach((b, i) => b.style.setProperty("--p", i < n - 1 ? 1 : 0));
  $$("[data-count]", now).forEach(e => count(e));
  for (const k in enter) if (now.classList.contains(k)) enter[k]();
  lots.forEach(l => l.a && (l.slide === now ? l.a.goToAndPlay(0) : l.a.stop()));
}

function frame(ts) {
  const dt = Math.min(100, ts - last); last = ts;
  if (!paused() && cur >= 0) {
    t += dt;
    const s = slides[cur], T = +s.dataset.t;
    hooks = hooks.filter(h => h.ms > t || (h.fn(), false));
    $$("[data-count]", s).forEach(e => { if (!e._c) return; const p = Math.min(1, Math.max(0, (t - e._c.from) / e._c.len)); e.textContent = fmt(e._c.to * (1 - (1 - p) ** 4)); if (p === 1) e._c = null; });
    fx.draw(dt);
    if (cur > 0) bars[cur - 1].style.setProperty("--p", T ? Math.min(1, t / T) : 1);
    if (T && t >= T && !calm) go(cur + 1);
  }
  requestAnimationFrame(frame);
}
const sync = () => { const p = paused(); root.classList.toggle("paused", p); music.hold(p); lots.forEach(l => { if (l.a && l.slide === slides[cur]) p ? l.a.pause() : l.a.play(); }); };
document.addEventListener("visibilitychange", sync);

/* ---------- confetti ---------- */
const fx = (() => {
  const c = $("#fx"), g = c.getContext("2d"), col = ["#c6ff3d", "#ff5fae", "#2f3cff", "#ff6a2b", "#fff0dc"]; let P = [];
  return {
    clear() { P = []; g.clearRect(0, 0, c.width, c.height); },
    burst() {
      if (calm) return;
      const d = Math.min(2, devicePixelRatio); if (c.width !== innerWidth * d) { c.width = innerWidth * d; c.height = innerHeight * d; }
      const x = c.width * (.2 + Math.random() * .6), y = c.height * (.15 + Math.random() * .35);
      for (let i = 0; i < 90; i++) { const a = Math.random() * 6.283, v = (.15 + Math.random() * .75) * d; P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .3 * d, r: Math.random() * 6, s: (4 + Math.random() * 6) * d, c: col[i % 5], l: 2600, h: i % 4 === 0 }); }
    },
    draw(dt) {
      if (!P.length) return; g.clearRect(0, 0, c.width, c.height);
      P = P.filter(p => (p.l -= dt) > 0);
      for (const p of P) {
        p.vy += .0009 * dt * (c.width / innerWidth); p.vx *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.r += .006 * dt;
        g.save(); g.globalAlpha = Math.min(1, p.l / 500); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c;
        if (p.h) { g.font = p.s * 2.4 + "px sans-serif"; g.fillText("♥", 0, 0); } else g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        g.restore();
      }
    }
  };
})();

/* ---------- input ---------- */
const stage = $("#stage"); let down = null;
stage.addEventListener("pointerdown", e => { if (e.target.closest("button") || cur === 0) return; down = { x: e.clientX, y: e.clientY, t: performance.now(), hold: setTimeout(() => { held = true; sync(); }, 200) }; });
const up = e => {
  if (!down) return; const d = down; down = null; clearTimeout(d.hold); if (held) { held = false; sync(); }
  if (e.type === "pointercancel") return;
  const dx = e.clientX - d.x, dy = e.clientY - d.y;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) return go(dx < 0 ? cur + 1 : Math.max(1, cur - 1));
  if (performance.now() - d.t > 300 || Math.hypot(dx, dy) > 14) return;
  if (e.clientX < innerWidth * .32) go(Math.max(1, cur - 1));
  else go(cur + 1);
};
addEventListener("pointerup", up); addEventListener("pointercancel", up);
addEventListener("contextmenu", e => e.preventDefault());
const togglePause = () => { userPaused = !userPaused; $("#pause").setAttribute("aria-label", userPaused ? "Продовжити" : "Пауза"); sync(); };
addEventListener("keydown", e => {
  if (e.key === "ArrowRight") cur ? go(cur + 1) : begin();
  else if (e.key === "ArrowLeft" && cur > 1) go(cur - 1);
  else if (e.key === " " && cur > 0 && !e.target.closest?.("button")) { e.preventDefault(); togglePause(); }
});
function begin() { music.start(); go(1); }
$("#start").onclick = begin;
$("#again").onclick = () => go(1);
$("#pause").onclick = togglePause;
$("#sound").onclick = () => { const m = root.classList.toggle("muted"); music.mute(m); $("#sound").setAttribute("aria-label", m ? "Увімкнути звук" : "Вимкнути звук"); };
$$(".answers button").forEach(b => b.onclick = () => { $("#quizMsg").textContent = b.dataset.a === "V" ? "Так! Рома рання пташка" : "А от і ні, це Рома!"; $("#quiz").classList.add("done"); });

/* ---------- shareable card ---------- */
async function card(withPhoto) {
  await Promise.all(["900 100px Unbounded", "600 40px Onest"].map(f => document.fonts.load(f, "Рома 123")));
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920; const g = c.getContext("2d");
  g.fillStyle = "#ff5fae"; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = "#c6ff3d"; g.beginPath(); g.ellipse(900, 260, 620, 460, .4, 0, 7); g.fill();
  g.fillStyle = "#2f3cff"; g.beginPath(); g.ellipse(120, 1750, 560, 420, -.4, 0, 7); g.fill();
  g.save(); g.beginPath(); g.roundRect(80, 150, 920, 1500, 60); g.clip(); g.fillStyle = "#0d0d0d"; g.fillRect(80, 150, 920, 1500);
  if (withPhoto) { const im = $(".sum img"); await im.decode?.().catch(() => {}); const k = Math.max(920 / im.naturalWidth, 640 / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k; g.save(); g.beginPath(); g.rect(80, 150, 920, 640); g.clip(); g.drawImage(im, 80 + (920 - w) / 2, 150 + (640 - h) / 2, w, h); g.restore(); }
  else { g.fillStyle = "#ff5fae"; g.fillRect(80, 150, 920, 640); g.fillStyle = "#0d0d0d"; g.font = "400px sans-serif"; g.textAlign = "center"; g.fillText("♥", 540, 620); g.textAlign = "left"; }
  g.restore();
  g.fillStyle = "#c6ff3d"; g.font = "900 100px Unbounded"; g.fillText("Рома і Віка", 140, 930, 800);
  [["повідомлень", "43 181"], ["днів підряд", "262"], ["кружечків", "1 947"], ["«люблю тебе»", "280"], ["разом у голосі", "24 год 55 хв"], ["слово року", "сильно"]].forEach(([a, b], i) => {
    const x = 140 + i % 2 * 410, y = 1050 + Math.floor(i / 2) * 190;
    g.fillStyle = "#c9c9c9"; g.font = "500 38px Onest"; g.fillText(a, x, y); g.fillStyle = "#fff"; g.font = "800 54px Unbounded"; g.fillText(b, x, y + 68, 385);
  });
  g.fillStyle = "#0d0d0d"; g.font = "800 54px Unbounded"; g.textAlign = "center"; g.fillText("Wrapped 2026", 540, 1790);
  return new Promise((ok, no) => { try { c.toBlob(b => b ? ok(b) : no(), "image/png"); } catch (e) { no(e); } });
}
$("#save").onclick = async () => {
  const b = $("#save"); b.disabled = true;
  try {
    /* opened as a local file, browsers forbid exporting the photo, so fall back to a card without it */
    const blob = await card(true).catch(() => card(false)), file = new File([blob], "wrapped-2026.png", { type: "image/png" });
    if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file] }).catch(() => {});
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  } finally { b.disabled = false; }
};

slides.forEach(s => s.inert = true);
go(0); requestAnimationFrame(frame);
/* #7 in the address opens a slide directly */
const h = +location.hash.slice(1); if (h > 0) go(h);
})();
