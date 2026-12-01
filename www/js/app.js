"use strict";
"use strict";

/* ---------- Recolored Whale Mascot Data URI ---------- */
const WHALE_URI = "data:image/webp;base64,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";
const whale = (cls, sz) => `<span class="whale-mascot ${cls || ''}" style="width:${sz || 52}px;height:${sz || 52}px"><img src="${WHALE_URI}" alt="حوت الألماني"></span>`;

/* ---------- Built-in 5 Units of Pimsleur German 1 (10ms PCM Audited Sync) ---------- */
const SPEEDS = [0.75, 0.9, 1, 1.1, 1.25, 1.5];
const KEY = 'whale_pimsleur_de_v18';

function defaultUnitMeta() {
  const m = {};
  for (const k of Object.keys(BUILTIN_UNITS)) {
    m[k] = { pos: 0, maxPos: 0, dur: BUILTIN_UNITS[k].dur, flags: {}, offset: 0 };
  }
  return m;
}

let S = Object.assign({
  name: '',
  unit: '1',
  stars: 0,
  streak: 1,
  lastDay: '',
  speed: 1,
  theme: 'light',
  langs: { de: true, en: true, ar: true, blur: false },
  sciCfg: {
    sfx: true,
    recallBar: true,
    backChain: true,
    phonetics: true,
    errorLoop: true
  },
  listFilter: 'all',
  readTab: 'phrases',
  speakTab: 'drill',
  today: { d: '', sec: 0 },
  srs: {},
  unitMeta: defaultUnitMeta(),
  customUnits: {}
}, load());

if (!S.unitMeta) S.unitMeta = defaultUnitMeta();
if (!S.sciCfg) S.sciCfg = { sfx: true, recallBar: true, backChain: true, phonetics: true, errorLoop: true };
// Ensure built-in units 1..5 are never overwritten by stale customUnits
if (S.customUnits) {
  for (const k of ['1', '2', '3', '4', '5']) {
    delete S.customUnits[k];
  }
}
for (const k of Object.keys(BUILTIN_UNITS)) {
  if (!S.unitMeta[k]) S.unitMeta[k] = { pos: 0, maxPos: 0, dur: BUILTIN_UNITS[k].dur, flags: {}, offset: 0 };
  if (S.unitMeta[k].offset == null) S.unitMeta[k].offset = 0;
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', S.theme || 'light');
}
applyTheme();

function load() {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; }
}
async function haptic(style = 'Light') {
  try {
    const plugin = window.Capacitor?.Plugins?.Haptics;
    if (plugin?.impact) await plugin.impact({ style });
  } catch (e) {}
}
async function syncNativeChrome() {
  try {
    const status = window.Capacitor?.Plugins?.StatusBar;
    if (status?.setOverlaysWebView) await status.setOverlaysWebView({ overlay: true });
    if (status?.setStyle) await status.setStyle({ style: S.theme === 'dark' ? 'DARK' : 'LIGHT' });
  } catch (e) {}
}
function save() {
  try {
    const serialized = JSON.stringify(S);
    localStorage.setItem(KEY, serialized);
    if (window.Capacitor?.Plugins?.Preferences?.set) {
      window.Capacitor.Plugins.Preferences.set({ key: KEY, value: serialized }).catch(() => {});
    }
    if (typeof idbPut === 'function') idbPut('app_state', S);
  } catch (e) {}
}

/* ---------- Synthesized Web Audio API Sound Effects ---------- */
let sfxCtx = null;
function playSFX(type) {
  haptic(type === 'wrong' ? 'Heavy' : 'Light');
  if (S.sciCfg && S.sciCfg.sfx === false) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!sfxCtx || sfxCtx.state === 'closed') sfxCtx = new Ctx();
    if (sfxCtx.state === 'suspended') sfxCtx.resume();
    const now = sfxCtx.currentTime;

    if (type === 'correct') {
      [587.33, 880.0].forEach((freq, idx) => {
        const osc = sfxCtx.createOscillator();
        const gain = sfxCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        gain.gain.setValueAtTime(0.001, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.22, now + idx * 0.09 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.26);
        osc.connect(gain);
        gain.connect(sfxCtx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.28);
      });
    } else if (type === 'wrong') {
      [220.0, 174.61].forEach((freq, idx) => {
        const osc = sfxCtx.createOscillator();
        const gain = sfxCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.13);
        gain.gain.setValueAtTime(0.001, now + idx * 0.13);
        gain.gain.exponentialRampToValueAtTime(0.15, now + idx * 0.13 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.13 + 0.21);
        osc.connect(gain);
        gain.connect(sfxCtx.destination);
        osc.start(now + idx * 0.13);
        osc.stop(now + idx * 0.13 + 0.23);
      });
    } else if (type === 'tap') {
      const osc = sfxCtx.createOscillator();
      const gain = sfxCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(sfxCtx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'complete') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = sfxCtx.createOscillator();
        const gain = sfxCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.085);
        gain.gain.setValueAtTime(0.001, now + idx * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.2, now + idx * 0.085 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.085 + 0.32);
        osc.connect(gain);
        gain.connect(sfxCtx.destination);
        osc.start(now + idx * 0.085);
        osc.stop(now + idx * 0.085 + 0.34);
      });
    }
  } catch (e) {}
}

/* ---------- Active Unit Getters ---------- */
function allUnits() {
  return Object.assign({}, S.customUnits || {}, BUILTIN_UNITS);
}
function curUnitObj() {
  const all = allUnits();
  return all[S.unit] || BUILTIN_UNITS['1'];
}
function curMeta() {
  if (!S.unitMeta[S.unit]) {
    const u = curUnitObj();
    S.unitMeta[S.unit] = { pos: 0, maxPos: 0, dur: u.dur || 1500, flags: {}, offset: 0 };
  }
  return S.unitMeta[S.unit];
}
function curLines() {
  return curUnitObj().lines || [];
}

/* ---------- IndexedDB Audio & Custom Lessons Persistence ---------- */
const loadedBlobs = {};
let pendingUploadUnit = null;

function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('whale_pimsleur_audio_v7', 1);
    r.onupgradeneeded = () => {
      const db = r.result;
      if (!db.objectStoreNames.contains('files')) db.createObjectStore('files');
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function idbPut(k, v) {
  try {
    const d = await idb();
    await new Promise((res, rej) => {
      const t = d.transaction('files', 'readwrite');
      t.objectStore('files').put(v, k);
      t.oncomplete = res;
      t.onerror = rej;
    });
  } catch (e) {}
}
async function idbGet(k) {
  try {
    const d = await idb();
    return await new Promise((res, rej) => {
      const q = d.transaction('files').objectStore('files').get(k);
      q.onsuccess = () => res(q.result);
      q.onerror = rej;
    });
  } catch (e) { return null; }
}

/* ---------- Real 10ms Web Audio PCM Waveform Aligner for Newly Added Lessons ---------- */

/* ---------- Zero-Drift CBR WAV Converter & Automatic Delay Detector (Onset Cross-Correlation) ---------- */
const unitOnsetEnv = {};
const wavBlobCache = {};
let autoDriftOffset = 0;

function audioBufferToWavBlob(audioBuf) {
  const srcSr = audioBuf.sampleRate;
  const ch0 = audioBuf.getChannelData(0);
  // Downsample by 2x if sampleRate >= 22050 (e.g. 24000 -> 12000Hz mono 16-bit PCM) for fast, lightweight CBR WAV
  const step = srcSr >= 22050 ? 2 : 1;
  const dstSr = Math.round(srcSr / step);
  const numSamples = Math.floor(ch0.length / step);
  const dataBytes = numSamples * 2;
  const buf = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buf);
  const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, dstSr, true);
  view.setUint32(28, dstSr * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataBytes, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    let s = ch0[i * step];
    if (s > 1) s = 1;
    else if (s < -1) s = -1;
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    offset += 2;
  }
  return new Blob([buf], { type: 'audio/wav' });
}

function computeLocalOnsetShift(lines, onset, centerTime, windowSec) {
  if (!onset || !lines || !lines.length) return 0;
  const nFrames = onset.length;
  const subset = centerTime != null
    ? lines.filter(l => l.t != null && Math.abs(l.t - centerTime) <= (windowSec || 45))
    : lines.filter(l => l.t != null);
  const activeLines = subset.length >= 4 ? subset : lines.filter(l => l.t != null);
  if (!activeLines.length) return 0;

  let bestShift = 0;
  let bestScore = -1;
  // Search shift from -3.5s to +3.5s in 0.04s steps
  for (let sh = -3.5; sh <= 3.501; sh += 0.04) {
    let sc = 0;
    for (let i = 0; i < activeLines.length; i++) {
      const f = Math.round((activeLines[i].t - sh) * 100);
      if (f >= 0 && f < nFrames) sc += onset[f];
    }
    // Slight prior favoring small shifts if tied
    sc -= Math.abs(sh) * 0.002;
    if (sc > bestScore) {
      bestScore = sc;
      bestShift = sh;
    }
  }
  return +bestShift.toFixed(2);
}

async function processAudioForZeroDelay(uid, fileOrBlob) {
  uid = String(uid);
  if (!fileOrBlob || unitOnsetEnv[uid]) return;
  try {
    const ab = await fileOrBlob.arrayBuffer();
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const audioBuf = await ctx.decodeAudioData(ab);
    try { ctx.close(); } catch (e) {}

    const sr = audioBuf.sampleRate;
    const ch = audioBuf.getChannelData(0);
    const step = Math.max(1, Math.floor(sr * 0.01));
    const nFrames = Math.floor(ch.length / step);
    const rms = new Float32Array(nFrames);
    for (let f = 0; f < nFrames; f++) {
      let sum = 0, count = 0;
      const base = f * step;
      const stride = Math.max(1, Math.floor(step / 16));
      for (let k = 0; k < step; k += stride) {
        const v = ch[base + k];
        sum += v * v;
        count++;
      }
      rms[f] = Math.sqrt(sum / Math.max(1, count));
    }
    const rmsSm = new Float32Array(nFrames);
    for (let f = 0; f < nFrames; f++) {
      let s = 0, c = 0;
      for (let d = -2; d <= 2; d++) {
        if (f + d >= 0 && f + d < nFrames) { s += rms[f + d]; c++; }
      }
      rmsSm[f] = s / c;
    }
    // Compute speech onset impulse envelope (spikes when voice starts after silence)
    const onset = new Float32Array(nFrames);
    for (let f = 20; f < nFrames - 20; f++) {
      let postE = 0, preE = 0;
      for (let k = 0; k < 18; k++) {
        postE += rmsSm[f + k];
        preE += rmsSm[f - 1 - k];
      }
      const diff = (postE / 18) - (preE / 18) * 1.45;
      onset[f] = diff > 0 ? diff : 0;
    }
    unitOnsetEnv[uid] = onset;

    // Convert VBR MP3 to uncompressed CBR WAV Blob so Android <audio> has 0.00s VBR clock drift!
    const wavBlob = audioBufferToWavBlob(audioBuf);
    wavBlobCache[uid] = wavBlob;

    if (uid === String(S.unit)) {
      const wasPlaying = !au.paused;
      const savedTime = au.currentTime || 0;
      if (au.src) try { URL.revokeObjectURL(au.src); } catch (e) {}
      au.src = URL.createObjectURL(wavBlob);
      au.playbackRate = S.speed;
      au.currentTime = savedTime;
      if (wasPlaying) au.play().catch(() => {});

      autoDriftOffset = 0;
      pLast = -2;
      updPlayer();
    }
  } catch (e) {}
}

function runAutoSyncNow() {
  const uid = String(S.unit);
  const m = curMeta();
  m.offset = 0;
  const onset = unitOnsetEnv[uid];
  if (onset) {
    const shift = computeLocalOnsetShift(curLines(), onset, au.currentTime || 0, 50);
    autoDriftOffset = shift;
    save();
    pLast = -2;
    updPlayer();
    toast(`⚡ تم الضبط التلقائي مع الموجة الصوتية بنجاح (${shift >= 0 ? '+' : ''}${shift}s) ✓`);
  } else if (loadedBlobs[uid]) {
    processAudioForZeroDelay(uid, loadedBlobs[uid]).then(() => {
      toast('⚡ تم فحص الموجة الصوتية وضبط التزامن تلقائياً ✓');
    });
  } else {
    toast('ارفع ملف الصوت أولاً ليقوم المحرك بضبطه تلقائياً');
  }
}

let scannedMp3Hints = "";
let stagedBlueprintSegs = null;
let stagedBlueprintDur = 0;

async function extractAcousticBlueprint(fileOrBlob) {
  if (!fileOrBlob) return null;
  try {
    toast('⏳ جاري فحص الموجة الصوتية بدقة 10ms واستخراج كل المقاطع...');
    const ab = await fileOrBlob.arrayBuffer();
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const audioBuf = await ctx.decodeAudioData(ab);
    try { ctx.close(); } catch (e) {}

    const sr = audioBuf.sampleRate;
    const ch = audioBuf.getChannelData(0);
    const totalDur = audioBuf.duration;
    const step = Math.max(1, Math.floor(sr * 0.01));
    const nFrames = Math.floor(ch.length / step);
    const rms = new Float32Array(nFrames);
    for (let f = 0; f < nFrames; f++) {
      let sum = 0, count = 0;
      const base = f * step;
      const stride = Math.max(1, Math.floor(step / 16));
      for (let k = 0; k < step; k += stride) {
        const v = ch[base + k];
        sum += v * v;
        count++;
      }
      rms[f] = Math.sqrt(sum / Math.max(1, count));
    }
    const rmsSm = new Float32Array(nFrames);
    for (let f = 0; f < nFrames; f++) {
      let s = 0, c = 0;
      for (let d = -2; d <= 2; d++) {
        if (f + d >= 0 && f + d < nFrames) { s += rms[f + d]; c++; }
      }
      rmsSm[f] = s / c;
    }

    const sorted = Array.from(rmsSm).filter((_, idx) => idx % 5 === 0).sort((a, b) => a - b);
    const noiseFloor = sorted[Math.floor(sorted.length * 0.25)] || 0.002;
    const thr = Math.max(0.0075, Math.min(0.025, noiseFloor * 2.7));

    // Extract speech islands (minSil = 0.26s = 26 frames, minSpeech = 0.14s = 14 frames)
    const rawSegs = [];
    let inSp = false, spStart = 0, silCount = 0;
    for (let f = 0; f < nFrames; f++) {
      if (rmsSm[f] >= thr) {
        if (!inSp) { inSp = true; spStart = f; }
        silCount = 0;
      } else if (inSp) {
        silCount++;
        if (silCount >= 26) {
          const spEnd = f - silCount + 1;
          if (spEnd - spStart >= 14) {
            rawSegs.push([+(spStart / 100).toFixed(2), +(spEnd / 100).toFixed(2)]);
          }
          inSp = false;
          silCount = 0;
        }
      }
    }
    if (inSp && (nFrames - spStart) >= 14) {
      rawSegs.push([+(spStart / 100).toFixed(2), +(nFrames / 100).toFixed(2)]);
    }

    // Subdivide rapid opening dialogue (>3.2s in first 50s) at 10ms RMS dips
    const segs = [];
    for (const sg of rawSegs) {
      const sgS = sg[0], sgE = sg[1], sgDur = sgE - sgS;
      if (sgS < 50 && sgDur > 3.2) {
        const nSub = Math.min(8, Math.max(2, Math.round(sgDur / 1.9)));
        const bounds = [sgS];
        for (let k = 1; k < nSub; k++) {
          const expT = sgS + (sgDur * k) / nSub;
          const wS = Math.max(Math.floor((bounds[bounds.length - 1] + 0.45) * 100), Math.floor((expT - 0.85) * 100));
          const wE = Math.min(Math.floor((sgE - 0.45 * (nSub - k)) * 100), Math.floor((expT + 0.85) * 100));
          if (wE > wS && wE < nFrames) {
            let bestF = wS, bestSc = 1e9;
            for (let f = wS; f < wE; f++) {
              const sc = rmsSm[f] + 0.006 * Math.abs(f / 100 - expT);
              if (sc < bestSc) { bestSc = sc; bestF = f; }
            }
            bounds.push(+(bestF / 100).toFixed(2));
          } else {
            bounds.push(+expT.toFixed(2));
          }
        }
        bounds.push(sgE);
        for (let k = 0; k < bounds.length - 1; k++) {
          segs.push([bounds[k], +(bounds[k + 1] - 0.04).toFixed(2)]);
        }
      } else {
        segs.push(sg);
      }
    }

    const blueprint = segs.map((sg, idx) => ({
      id: idx + 1,
      s: sg[0],
      e: sg[1],
      dur: +(sg[1] - sg[0]).toFixed(1)
    }));
    stagedBlueprintSegs = blueprint;
    stagedBlueprintDur = +totalDur.toFixed(2);
    idbPut('staged_blueprint', { segs: blueprint, dur: stagedBlueprintDur });
    scannedMp3Hints = `مدة الملف الصوتي: ${fmt(totalDur)} — عدد المقاطع الصوتية الحقيقية: ${blueprint.length} مقطعاً بالمللي ثانية.`;
    return { segs: blueprint, dur: stagedBlueprintDur };
  } catch (e) {
    return null;
  }
}

async function alignCustomUnitWithPCM(uid, fileOrBlob) {
  uid = String(uid);
  if (BUILTIN_UNITS[uid]) return false;
  const u = S.customUnits && S.customUnits[uid];
  if (!u || !fileOrBlob) return false;

  try {
    toast('⏳ جاري تحليل الموجة الصوتية وبناء التزامن الكامل للحصة...');
    const ab = await fileOrBlob.arrayBuffer();
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const audioBuf = await ctx.decodeAudioData(ab);
    try { ctx.close(); } catch (e) {}

    const sr = audioBuf.sampleRate;
    const ch = audioBuf.getChannelData(0);
    const totalDur = audioBuf.duration;
    u.dur = Math.round(totalDur * 100) / 100;
    if (S.unitMeta[uid]) S.unitMeta[uid].dur = u.dur;

    // Compute 10ms RMS envelope (100 frames/sec)
    const step = Math.max(1, Math.floor(sr * 0.01));
    const nFrames = Math.floor(ch.length / step);
    const rms = new Float32Array(nFrames);
    for (let f = 0; f < nFrames; f++) {
      let sum = 0, count = 0;
      const base = f * step;
      const stride = Math.max(1, Math.floor(step / 16));
      for (let k = 0; k < step; k += stride) {
        const v = ch[base + k];
        sum += v * v;
        count++;
      }
      rms[f] = Math.sqrt(sum / Math.max(1, count));
    }

    // 50ms moving average smoothing
    const rmsSm = new Float32Array(nFrames);
    for (let f = 0; f < nFrames; f++) {
      let s = 0, c = 0;
      for (let d = -2; d <= 2; d++) {
        if (f + d >= 0 && f + d < nFrames) { s += rms[f + d]; c++; }
      }
      rmsSm[f] = s / c;
    }

    // Adaptive speech threshold
    const sorted = Array.from(rmsSm).filter((_, idx) => idx % 5 === 0).sort((a, b) => a - b);
    const noiseFloor = sorted[Math.floor(sorted.length * 0.25)] || 0.002;
    const thr = Math.max(0.0075, Math.min(0.025, noiseFloor * 2.7));

    // Extract speech islands (minSil = 0.22s = 22 frames, minSpeech = 0.14s = 14 frames)
    const rawSegs = [];
    let inSp = false, spStart = 0, silCount = 0;
    for (let f = 0; f < nFrames; f++) {
      if (rmsSm[f] >= thr) {
        if (!inSp) { inSp = true; spStart = f; }
        silCount = 0;
      } else if (inSp) {
        silCount++;
        if (silCount >= 22) {
          const spEnd = f - silCount + 1;
          if (spEnd - spStart >= 14) {
            rawSegs.push([+(spStart / 100).toFixed(2), +(spEnd / 100).toFixed(2)]);
          }
          inSp = false;
          silCount = 0;
        }
      }
    }
    if (inSp && (nFrames - spStart) >= 14) {
      rawSegs.push([+(spStart / 100).toFixed(2), +(nFrames / 100).toFixed(2)]);
    }
    if (!rawSegs.length) return false;

    // Subdivide any long rapid-dialogue island in the first 50 seconds (> 3.0s) at 10ms local RMS dips
    // so rapid opening conversations have 1 island per speaker turn!
    const segs = [];
    for (const sg of rawSegs) {
      const sgS = sg[0], sgE = sg[1], sgDur = sgE - sgS;
      if (sgS < 50 && sgDur > 3.2) {
        const nSub = Math.min(8, Math.max(2, Math.round(sgDur / 1.9)));
        const bounds = [sgS];
        for (let k = 1; k < nSub; k++) {
          const expT = sgS + (sgDur * k) / nSub;
          const wS = Math.max(Math.floor((bounds[bounds.length - 1] + 0.45) * 100), Math.floor((expT - 0.85) * 100));
          const wE = Math.min(Math.floor((sgE - 0.45 * (nSub - k)) * 100), Math.floor((expT + 0.85) * 100));
          if (wE > wS && wE < nFrames) {
            let bestF = wS, bestSc = 1e9;
            for (let f = wS; f < wE; f++) {
              const sc = rmsSm[f] + 0.006 * Math.abs(f / 100 - expT);
              if (sc < bestSc) { bestSc = sc; bestF = f; }
            }
            bounds.push(+(bestF / 100).toFixed(2));
          } else {
            bounds.push(+expT.toFixed(2));
          }
        }
        bounds.push(sgE);
        for (let k = 0; k < bounds.length - 1; k++) {
          segs.push([bounds[k], +(bounds[k + 1] - 0.04).toFixed(2)]);
        }
      } else {
        segs.push(sg);
      }
    }

    // If lines were already locked to exact 10ms Acoustic Blueprint slots (#001..#N) or exact .SRT timestamps, keep them locked!
    const lockedCount = (u.lines || []).filter(l => l.exactLock && l.t != null).length;
    if (lockedCount >= 20) {
      u.dur = Math.round(totalDur * 100) / 100;
      if (S.unitMeta[uid]) S.unitMeta[uid].dur = u.dur;
      const finalL = u.lines;
      for (let i = 0; i < finalL.length; i++) {
        if (i + 1 < finalL.length) finalL[i].nextS = finalL[i + 1].t;
        else finalL[i].nextS = +(finalL[i].e + 2.0).toFixed(2);
      }
      await idbPut('custom_units_db', S.customUnits);
      save();
      rebuild();
      pLast = -2;
      if (view === 'player') { renderPlayerList(); updPlayer(); }
      toast(`✅ التزامن مقفول بدقة 10ms على ${finalL.length} مقطعاً صوتياً!`);
      return true;
    }

    // Preserve original AI core lines before any expansion
    if (!u.coreLines || !u.coreLines.length) {
      u.coreLines = (u.lines || []).map(l => Object.assign({}, l));
    }
    const coreLines = u.coreLines;
    const nCore = coreLines.length;
    const nS = segs.length;

    if (nCore >= nS * 0.55) {
      // CASE 1: Full or near-full transcript (140+ lines) -> Align monotonically to segs
      const lines = coreLines.map(l => Object.assign({}, l));
      const nL = lines.length;
      const hasFullSpanT = lines.every(l => l.t != null && isFinite(l.t)) && (lines[nL - 1].t >= totalDur * 0.65);
      const segToLines = {};

      if (hasFullSpanT) {
        const tMin = lines[0].t, tMax = lines[nL - 1].t;
        const sMin = segs[0][0], sMax = segs[nS - 1][0];
        const scale = (tMax > tMin + 10) ? ((sMax - sMin) / (tMax - tMin)) : 1.0;
        let lastSi = 0;
        for (let i = 0; i < nL; i++) {
          const tScaled = sMin + (lines[i].t - tMin) * scale;
          let bestSi = lastSi, bestDist = 1e9;
          for (let si = lastSi; si < nS; si++) {
            const mid = (segs[si][0] + segs[si][1]) * 0.5;
            const d = (tScaled >= segs[si][0] - 0.3 && tScaled <= segs[si][1] + 0.3) ? 0 : Math.min(Math.abs(segs[si][0] - tScaled), Math.abs(mid - tScaled));
            if (d < bestDist) { bestDist = d; bestSi = si; }
            if (segs[si][0] > tScaled + 15) break;
          }
          lastSi = bestSi;
          if (!segToLines[bestSi]) segToLines[bestSi] = [];
          segToLines[bestSi].push(i);
        }
      } else {
        const segCap = segs.map(sg => Math.max(1, Math.round((sg[1] - sg[0]) / 2.5)));
        const totCap = segCap.reduce((a, b) => a + b, 0);
        for (let i = 0; i < nL; i++) {
          const target = ((i + 0.5) / nL) * totCap;
          let curC = 0, chosenSi = nS - 1;
          for (let si = 0; si < nS; si++) {
            curC += segCap[si];
            if (curC >= target) { chosenSi = si; break; }
          }
          if (!segToLines[chosenSi]) segToLines[chosenSi] = [];
          segToLines[chosenSi].push(i);
        }
      }

      for (const [siStr, idxs] of Object.entries(segToLines)) {
        const si = +siStr;
        const sgS = segs[si][0], sgE = segs[si][1];
        if (idxs.length === 1) {
          lines[idxs[0]].t = Math.max(0, +(sgS - 0.05).toFixed(2));
          lines[idxs[0]].e = Math.max(+(lines[idxs[0]].t + 0.35).toFixed(2), sgE);
        } else {
          const stepDur = (sgE - sgS) / idxs.length;
          for (let k = 0; k < idxs.length; k++) {
            lines[idxs[k]].t = +(sgS + k * stepDur).toFixed(2);
            lines[idxs[k]].e = +(sgS + (k + 1) * stepDur - 0.04).toFixed(2);
          }
        }
      }
      u.lines = lines;
    } else {
      // CASE 2: Sparse AI Output (e.g. 15-80 sentences like the 23 sentences in Unit 6)
      // Reconstruct a 100% complete acoustic timeline where EVERY speech island [segS, segE] in the 25-min MP3 has an active card!
      const dePool = coreLines.filter(l => l.de || l.ar);
      if (!dePool.length && u.phrases && u.phrases.length) {
        for (const p of u.phrases) dePool.push({ de: p.de, ar: p.ar, en: p.en, ph: p.ph });
      }
      const openCount = Math.min(dePool.length, 8);
      const openLines = dePool.slice(0, openCount);
      const drillPool = dePool.length > openCount ? dePool.slice(openCount) : dePool;

      const fullLines = [];
      let openIdx = 0;

      for (let si = 0; si < nS; si++) {
        const sgS = segs[si][0];
        const sgE = segs[si][1];
        const sgDur = +(sgE - sgS).toFixed(2);
        const nextSgS = (si + 1 < nS) ? segs[si + 1][0] : +(sgE + 2.0).toFixed(2);
        const gapAfter = +(nextSgS - sgE).toFixed(2);

        if (sgS < 42 && openLines.length) {
          // Opening conversation region (0:00 .. 0:42)
          if (si === 0 && sgDur >= 3.2) {
            fullLines.push({
              t: sgS,
              e: sgE,
              nextS: nextSgS,
              de: '',
              en: 'Listen to this German conversation.',
              ar: 'استمع إلى هذه المحادثة الألمانية بتركيز.',
              ph: '',
              nextDe: openLines[0] ? openLines[0].de : ''
            });
          } else {
            const item = openLines[openIdx % openLines.length];
            openIdx++;
            fullLines.push({
              t: sgS,
              e: sgE,
              nextS: nextSgS,
              de: item.de || '',
              en: item.en || '',
              ar: item.ar || '',
              ph: item.ph || '',
              nextDe: ''
            });
          }
        } else {
          // Main Pimsleur Drill & Practice Body (0:42 .. 25:21)
          const prog = Math.max(0, Math.min(0.999, (sgS - 42) / Math.max(1, totalDur - 42)));
          const baseIdx = Math.floor(prog * drillPool.length);
          // Pimsleur alternates between the current new phrase and spaced review of earlier phrases
          const item = ((si % 5 === 4) && baseIdx > 0)
            ? drillPool[(baseIdx - 1 - (si % baseIdx)) % drillPool.length]
            : (drillPool[baseIdx] || dePool[si % dePool.length]);

          const words = (item.de || '').trim().split(/\s+/).filter(Boolean);
          const shortPart = words.length > 2 ? words.slice(-2).join(' ') : (item.de || '');

          if (gapAfter >= 1.75 && sgDur >= 1.1) {
            // Narrator Recall Prompt followed by student speaking pause!
            fullLines.push({
              t: sgS,
              e: sgE,
              nextS: nextSgS,
              de: '',
              en: item.en ? `Say in German: "${item.en}"` : '',
              ar: `قل بالألمانية: «${item.ar || item.de}»`,
              ph: '',
              nextDe: item.de || ''
            });
          } else if (sgDur >= 3.4 && gapAfter < 1.75) {
            // Narrator explanation / instruction
            fullLines.push({
              t: sgS,
              e: sgE,
              nextS: nextSgS,
              de: '',
              en: item.en || '',
              ar: `تدرّب على العبارة: «${item.ar || item.de}» — استمع وكرر`,
              ph: '',
              nextDe: item.de || ''
            });
          } else if (sgDur <= 1.05 && words.length >= 2) {
            // Short backward-chaining word/syllable repetition
            fullLines.push({
              t: sgS,
              e: sgE,
              nextS: nextSgS,
              de: shortPart,
              en: item.en || '',
              ar: item.ar || '',
              ph: item.ph || '',
              nextDe: ''
            });
          } else {
            // Full German sentence pronunciation / model answer
            fullLines.push({
              t: sgS,
              e: sgE,
              nextS: nextSgS,
              de: item.de || '',
              en: item.en || '',
              ar: item.ar || '',
              ph: item.ph || '',
              nextDe: ''
            });
          }
        }
      }
      u.lines = fullLines;
    }

    // Link every phrase in u.phrases to its first matching German line timestamp [t, e] so all phrases have real audio!
    if (u.phrases && u.phrases.length) {
      for (const p of u.phrases) {
        const nk = String(p.de || '').toLowerCase().replace(/[^a-zäöüß ]/g, '').trim();
        const found = u.lines.find(l => l.de && String(l.de).toLowerCase().replace(/[^a-zäöüß ]/g, '').trim() === nk)
          || u.lines.find(l => l.de && nk.length >= 4 && String(l.de).toLowerCase().includes(nk));
        if (found) {
          p.s = found.t;
          p.e = found.e;
        }
      }
    }

    // Ensure monotonic nextS on u.lines
    const finalL = u.lines;
    for (let i = 0; i < finalL.length; i++) {
      if (i + 1 < finalL.length) {
        if (finalL[i + 1].t <= finalL[i].t + 0.2) finalL[i + 1].t = +(finalL[i].t + 0.3).toFixed(2);
        finalL[i].nextS = finalL[i + 1].t;
      } else {
        finalL[i].nextS = +(finalL[i].e + 2.0).toFixed(2);
      }
      if (finalL[i].e > finalL[i].nextS - 0.04) {
        finalL[i].e = Math.max(+(finalL[i].t + 0.25).toFixed(2), +(finalL[i].nextS - 0.04).toFixed(2));
      }
    }

    await idbPut('custom_units_db', S.customUnits);
    save();
    rebuild();
    pLast = -2;
    if (view === 'player') {
      renderPlayerList();
      updPlayer();
    } else {
      refresh();
    }
    toast(`✅ تم بناء ومزامنة ${finalL.length} مقطعاً صوتياً للحصة ${uid} بالمللي ثانية!`);
    return true;
  } catch (err) {
    return false;
  }
}

const au = new Audio();
au.preload = 'auto';
let hasAudio = false, seg = null, seeking = false, view = '', viewArg = null, lastTick = 0, lastSave = 0, loopLine = false;

let lastMismatchMsg = "";

const PHONE_FILE_HINTS = {
  "1": "الملف رقم 1 في تليفونك (5.65 MB)",
  "2": "الملف رقم 5 في تليفونك (4.68 MB)",
  "3": "الملف رقم 4 في تليفونك (4.96 MB)",
  "4": "الملف رقم 3 في تليفونك (4.89 MB)",
  "5": "الملف رقم 2 في تليفونك (5.08 MB)"
};

function detectUnitBySizeOrName(file) {
  if (!file) return null;
  // 1. Check filename first (Unit 01..05)
  const byName = matchFileToUnitByName(file);
  if (byName) return byName;
  // 2. Fallback to exact byte size of the 5 Pimsleur German 1 MP3 files
  const sz = file.size || 0;
  const sizeMap = {
    "1": 5652576,
    "2": 4680720,
    "3": 4961544,
    "4": 4888968,
    "5": 5082048
  };
  for (const [uk, exactSz] of Object.entries(sizeMap)) {
    if (Math.abs(sz - exactSz) <= 512) return uk;
  }
  return null;
}

au.addEventListener('loadedmetadata', () => {
  if (isFinite(au.duration) && au.duration > 10) {
    const m = curMeta();
    // Keep exact audited duration for built-in units 1..5
    if (!BUILTIN_UNITS[S.unit]) {
      m.dur = au.duration;
      save();
    }
  }
  au.playbackRate = S.speed;
  refresh();
});

au.addEventListener('ended', () => {
  const m = curMeta();
  m.pos = 0;
  m.maxPos = m.dur;
  m.flags.listen = true;
  seg = null;
  bump(5);
  save();
  refresh();
});
au.addEventListener('play', refresh);
au.addEventListener('pause', refresh);

function bindAudioToUnit(uid, fileOrBlob, persist) {
  if (!fileOrBlob) return;
  uid = String(uid);
  loadedBlobs[uid] = fileOrBlob;
  if (persist) idbPut('unit_' + uid, fileOrBlob);
  if (uid === String(S.unit)) {
    if (au.src) try { URL.revokeObjectURL(au.src); } catch (e) {}
    const playBlob = wavBlobCache[uid] || fileOrBlob;
    au.src = URL.createObjectURL(playBlob);
    hasAudio = true;
    au.playbackRate = S.speed;
    pLast = -2;
    refresh();
  }
  if (!BUILTIN_UNITS[uid] && S.customUnits && S.customUnits[uid]) {
    alignCustomUnitWithPCM(uid, fileOrBlob).then(() => processAudioForZeroDelay(uid, fileOrBlob));
  } else {
    processAudioForZeroDelay(uid, fileOrBlob);
  }
}

function switchUnit(uid) {
  uid = String(uid);
  au.pause();
  seg = null;
  S.unit = uid;
  pLast = -2;
  QZ = null;
  spI = 0;
  wI = 0;
  srsIdx = 0;
  rebuild();
  save();
  if (loadedBlobs[uid]) {
    if (au.src) try { URL.revokeObjectURL(au.src); } catch (e) {}
    const playBlob = wavBlobCache[uid] || loadedBlobs[uid];
    au.src = URL.createObjectURL(playBlob);
    hasAudio = true;
    au.currentTime = 0;
    au.playbackRate = S.speed;
    if (!unitOnsetEnv[uid]) processAudioForZeroDelay(uid, loadedBlobs[uid]);
  } else {
    hasAudio = false;
    au.removeAttribute('src');
    idbGet('unit_' + uid).then(b => {
      if (b) {
        bindAudioToUnit(uid, b, false);
        render();
      }
    });
  }
}

function matchFileToUnitByName(file) {
  const nm = (file.name || '').toLowerCase();
  for (const u of Object.keys(allUnits())) {
    if (
      nm.includes('unit 0' + u) ||
      nm.includes('unit ' + u) ||
      nm.includes('unit_' + u) ||
      nm.includes('unit' + u) ||
      nm.includes('lesson ' + u) ||
      nm.includes('lesson 0' + u) ||
      nm.includes('حصة ' + u) ||
      nm.includes('الدرس ' + u)
    ) {
      return u;
    }
  }
  return null;
}

function readFileDuration(file) {
  return new Promise(resolve => {
    const tempAu = new Audio();
    const url = URL.createObjectURL(file);
    const cleanup = (d) => {
      try { URL.revokeObjectURL(url); } catch (e) {}
      resolve(d);
    };
    tempAu.addEventListener('loadedmetadata', () => cleanup(tempAu.duration || 0), { once: true });
    tempAu.addEventListener('error', () => cleanup(0), { once: true });
    tempAu.src = url;
  });
}

function $(id) { return document.getElementById(id); }
function pickFileForUnit(uid) {
  pendingUploadUnit = uid ? String(uid) : null;
  $('mp3').click();
}

$('mp3').addEventListener('change', async (e) => {
  const files = Array.from(e.target.files || []);
  e.target.value = '';
  if (!files.length) return;

  const requestedU = String(pendingUploadUnit || S.unit || '1');
  pendingUploadUnit = null;

  if (files.length === 1) {
    const f = files[0];
    const detectedU = detectUnitBySizeOrName(f);

    if (detectedU && detectedU !== requestedU && BUILTIN_UNITS[requestedU]) {
      // Save the picked file to its true unit so the user doesn't lose it, BUT DO NOT hijack S.unit!
      bindAudioToUnit(detectedU, f, true);
      lastMismatchMsg = `⚠️ انتبه: الملف الذي اخترته من تليفونك هو (${f.name || ("Unit " + detectedU)}) الخاص بـ «الحصة ${detectedU}» وتم حفظه لها تلقائياً! لرفع صوت الحصة ${requestedU}: اختر (${PHONE_FILE_HINTS[requestedU] || ("Unit " + requestedU)}) أو اضغط «ارفع الـ 5 ملفات معاً».`;
      toast(`تنبيه: الملف المختار هو الحصة ${detectedU} وليس الحصة ${requestedU}!`);
      render();
      return;
    }

    lastMismatchMsg = "";
    const finalU = detectedU || requestedU;
    switchUnit(finalU);
    bindAudioToUnit(finalU, f, true);
    toast('✅ تم تفعيل صوت الحصة ' + finalU + ' بنجاح!');
    if (view === 'add' || view === 'lessons') go('player');
    else render();
  } else {
    lastMismatchMsg = "";
    let count = 0;
    const unmatched = [];
    for (const f of files) {
      const u = detectUnitBySizeOrName(f);
      if (u) {
        bindAudioToUnit(u, f, true);
        count++;
      } else {
        unmatched.push(f);
      }
    }
    for (const f of unmatched) {
      for (const uk of ['1', '2', '3', '4', '5']) {
        if (!loadedBlobs[uk]) {
          bindAudioToUnit(uk, f, true);
          count++;
          break;
        }
      }
    }
    // Keep the user on their requested unit and refresh its audio if now loaded!
    switchUnit(requestedU);
    toast('✅ تم ترتيب وربط الـ ' + count + ' ملفات بحصصها الصحيحة تلقائياً!');
    if (view === 'add' || view === 'lessons') go('player');
    else render();
  }
});

(async function restoreAllAudio() {
  const savedCustom = await idbGet('custom_units_db');
  if (savedCustom && typeof savedCustom === 'object') {
    for (const k of ['1', '2', '3', '4', '5']) delete savedCustom[k];
    S.customUnits = Object.assign({}, S.customUnits || {}, savedCustom);
  }
  for (const u of Object.keys(allUnits())) {
    const b = await idbGet('unit_' + u);
    if (b) {
      loadedBlobs[u] = b;
      if (!BUILTIN_UNITS[u] && S.customUnits && S.customUnits[u] && (S.customUnits[u].lines || []).length < 90) {
        alignCustomUnitWithPCM(u, b);
      }
      if (u === String(S.unit)) {
        bindAudioToUnit(u, b, false);
      }
    }
  }
  render();
})();

/* ---------- Helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = t => { t = Math.floor(Math.max(0, t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

function bump(stars) {
  const t = today();
  if (S.lastDay !== t) {
    const y = new Date(); y.setDate(y.getDate() - 1);
    const ys = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
    S.streak = (S.lastDay === ys) ? S.streak + 1 : Math.max(1, S.streak);
    S.lastDay = t;
  }
  S.stars += stars || 0;
  save();
}

function toast(m) {
  const old = document.querySelector('.toast');
  if (old) old.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = m;
  $('app').appendChild(t);
  setTimeout(() => t.remove(), 2400);
}

const ttsAudio = new Audio();
function findClipForGermanText(text) {
  if (!hasAudio || !text) return null;
  const nk = String(text).toLowerCase().replace(/[^a-zäöüß ]/g, '').trim();
  if (!nk) return null;
  const lines = curLines();
  // 1. Exact match in current unit's MP3 lines
  let hit = lines.find(l => l.de && l.t != null && String(l.de).toLowerCase().replace(/[^a-zäöüß ]/g, '').trim() === nk);
  if (hit) return { s: hit.t, e: hit.e };
  // 2. Partial match if expression >= 4 chars
  if (nk.length >= 4) {
    hit = lines.find(l => l.de && l.t != null && String(l.de).toLowerCase().replace(/[^a-zäöüß ]/g, '').includes(nk));
    if (hit) return { s: hit.t, e: hit.e };
  }
  return null;
}

async function speakTTS(text, rate) {
  if (!text) return;
  const normalizedRate = Number(rate || S.speed || 1);
  const nativeTTS = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech;
  if (nativeTTS && nativeTTS.speak) {
    try {
      await nativeTTS.speak({ text: String(text), lang: 'de-DE', rate: normalizedRate, pitch: 1.0, volume: 1.0 });
      haptic('Light');
      return;
    } catch (e) {}
  }
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = 'de-DE';
      u.rate = normalizedRate;
      window.speechSynthesis.speak(u);
      haptic('Light');
    } catch (e) {}
  }
}

const ICON = {
  play: 'M8 5v14l11-7z',
  pause: 'M6 5h4v14H6zM14 5h4v14h-4z',
  prev: 'M6 6h2v12H6zm3.5 6l8.5 6V6z',
  next: 'M16 6h2v12h-2zM6 18l8.5-6L6 6z',
  rew: 'M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z',
  rep: 'M7 7h10v3l4-4-4-4v3H5v6h2zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2z',
  mic: 'M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z',
  head: 'M12 3a9 9 0 00-9 9v7a3 3 0 003 3h1a1 1 0 001-1v-6a1 1 0 00-1-1H5v-2a7 7 0 0114 0v2h-2a1 1 0 00-1 1v6a1 1 0 001 1h1a3 3 0 003-3v-7a9 9 0 00-9-9z',
  book: 'M4 4h6a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-6a3 3 0 00-3 3v13a2 2 0 012-2h7z',
  pen: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75z',
  home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  bars: 'M5 9h3v11H5zM10.5 4h3v16h-3zM16 13h3v7h-3z',
  dots: 'M6 10a2 2 0 100 4 2 2 0 000-4zm6 0a2 2 0 100 4 2 2 0 000-4zm6 0a2 2 0 100 4 2 2 0 000-4z',
  back: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  file: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm-1 7V3.5L18.5 9z'
};
const ic = (n, s) => `<svg viewBox="0 0 24 24" fill="currentColor"${s ? ` style="width:${s}px;height:${s}px"` : ''}><path d="${ICON[n]}"/></svg>`;

/* ---------- Script & Anticipatory Acoustic Timing ---------- */
let TL = [];
function rebuild() {
  const lines = curLines();
  // Positive m.offset = ADVANCE text (make writing appear EARLIER by subtracting leadSec from timestamps!)
  const leadSec = (curMeta().offset || 0) + (autoDriftOffset || 0);
  TL = lines.map((l, i) => {
    const rawT = l.t != null ? Math.max(0, +(l.t - leadSec).toFixed(2)) : null;
    const rawE = l.e != null ? Math.max(rawT + 0.32, +(l.e - leadSec).toFixed(2)) : (rawT != null ? +(rawT + Math.max(1.0, ((l.de || l.en || '').length * 0.062))).toFixed(2) : null);
    return {
      t: rawT,
      e: rawE,
      nextS: l.nextS != null ? Math.max(rawE, +(l.nextS - leadSec).toFixed(2)) : null,
      i
    };
  }).filter(x => x.t != null).sort((a, b) => a.t - b.t);
  for (let k = 0; k < TL.length; k++) {
    const nx = TL[k + 1];
    if (TL[k].nextS == null || (nx && TL[k].nextS > nx.t)) {
      TL[k].nextS = nx ? nx.t : (TL[k].e + 2.0);
    }
    if (TL[k].e > TL[k].nextS - 0.03) {
      TL[k].e = Math.max(TL[k].t + 0.30, +(TL[k].nextS - 0.04).toFixed(2));
    }
  }
}

/* 0.35s Anticipatory Reading Lead so the full sentence appears right before the speaker speaks */
function activeK(cur) {
  let lo = 0, hi = TL.length - 1, ans = -1;
  const lead = 0.08;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const prevEnd = mid > 0 ? TL[mid - 1].e : 0;
    const triggerT = Math.max(prevEnd + 0.02, TL[mid].t - lead);
    if (triggerT <= cur) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
}

function playPhraseAudio(deText, startSec, endSec) {
  if (hasAudio && startSec != null) {
    const leadSec = (curMeta().offset || 0) + (autoDriftOffset || 0);
    au.currentTime = Math.max(0, startSec - leadSec);
    seg = { end: (endSec != null && endSec > startSec) ? (endSec - leadSec + 0.25) : (startSec - leadSec + 3.0) };
    au.play().catch(() => {});
  } else {
    speakTTS(deText, 0.92);
  }
}

function adjustSyncOffset(delta) {
  const m = curMeta();
  if (delta === 0) m.offset = 0;
  else m.offset = +((m.offset || 0) + delta).toFixed(1);
  save();
  rebuild();
  pLast = -2;
  if (view === 'player') render();
  toast(m.offset === 0 ? 'تم ضبط التوقيت على الوضع التلقائي (0s)' : (m.offset > 0 ? `تم تقديم ظهور الكتابة: +${m.offset} ثانية` : `تم تأخير ظهور الكتابة: ${m.offset} ثانية`));
}

/* ---------- Router ---------- */
const NAVVIEWS = ['home', 'lessons', 'add', 'progress', 'more'];
function go(v, arg) { view = v; viewArg = arg; render(); }
function refresh() {
  if (view === 'player') updPlayer();
  if (view === 'home') updHomeBits();
}

function render() {
  const app = $('app');
  rebuild();
  if (!S.name && view !== 'welcome') view = 'welcome';
  if (!view) view = 'home';
  const R = {
    welcome: vWelcome,
    home: vHome,
    lessons: vLessons,
    add: vAddLesson,
    progress: vProgress,
    more: vMore,
    player: vPlayer,
    read: vRead,
    speak: vSpeak,
    write: vWrite,
    quiz: vQuiz
  }[view] || vHome;
  app.innerHTML = R();
  if (NAVVIEWS.includes(view)) app.insertAdjacentHTML('beforeend', navHTML());
  const after = {
    player: afterPlayer,
    add: afterAddLesson,
    speak: afterSpeak,
    write: afterWrite,
    quiz: afterQuiz,
    welcome: afterWelcome,
    more: afterMore,
    read: afterRead
  }[view];
  if (after) after();
  const sc = app.querySelector('.scr');
  if (sc) sc.scrollTop = 0;
}

function navHTML() {
  const it = (v, i, l) => `<button class="nb ${view === v ? 'on' : ''}" onclick="go('${v}')" aria-label="${l}">${ic(i)}<span>${l}</span></button>`;
  return `<nav class="nav">
    ${it('home', 'home', 'الرئيسية')}
    ${it('lessons', 'book', 'الحصص')}
    <button class="nb mid ${view === 'add' ? 'on' : ''}" onclick="go('add')" aria-label="إضافة ملف">
      <span class="ring">${whale('', 38)}</span>
      <span>إضافة ملف</span>
    </button>
    ${it('progress', 'bars', 'التقدّم')}
    ${it('more', 'dots', 'الإعدادات')}
  </nav>`;
}

const backBar = (title, to, extra) => `<div class="bar-top"><button class="back" onclick="goBack('${to || 'home'}')" aria-label="رجوع">${ic('back')}</button><h1>${title}</h1>${extra || ''}</div>`;

function lessonPillarBar(activeView) {
  return `<div class="pillar-bar">
    <button class="pillar-btn ${activeView === 'player' ? 'on' : ''}" onclick="go('player')">🎧 المحاضرة</button>
    <button class="pillar-btn ${activeView === 'read' ? 'on' : ''}" onclick="go('read')">📚 الجمل والبطاقات</button>
    <button class="pillar-btn ${activeView === 'quiz' ? 'on' : ''}" onclick="go('quiz')">🏆 الامتحان</button>
  </div>`;
}

function goBack(to) {
  seg = null;
  if (view === 'player' || view === 'speak') au.pause();
  go(to);
}

/* ---------- Compact Standard Top Strip ---------- */
function lessonPct(uid) {
  const id = uid || S.unit;
  const m = S.unitMeta[id] || { maxPos: 0, dur: 1500 };
  return Math.min(100, Math.round((m.maxPos || 0) / Math.max(1, m.dur || 1500) * 100));
}
function topStrip() {
  return `<div class="top">
    <button class="pill lvl" onclick="go('lessons')" title="اختر الحصة">🇩🇪 الحصة ${S.unit} ▾</button>
    <div class="brand"><b>حوت الألماني</b></div>
    <div class="pill"><span id="h-streak">${S.streak}</span>🔥 · <span id="h-star">${S.stars}</span>⭐</div>
  </div>`;
}

function steps() {
  const m = curMeta();
  const f = m.flags || {};
  return [
    { k: 'listen', l: 'المحاضرة', done: m.maxPos >= m.dur * 0.85 || !!f.listen, go: () => go('player') },
    { k: 'read', l: 'الجمل والبطاقات', done: !!f.read, go: () => go('read') },
    { k: 'quiz', l: 'الامتحان', done: !!f.quiz, go: () => go('quiz') }
  ];
}
function nextStep() {
  const s = steps();
  return s.find(x => !x.done) || s[0];
}


/* ---------- Gizmo-Style Animated Whale Splash Screen ---------- */
function showWhaleSplash(onDone) {
  const existing = document.getElementById('whale-splash');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.id = 'whale-splash';
  el.className = 'splash-overlay';
  el.innerHTML = `
    <div class="splash-mascot-wrap">
      <div class="splash-ring"></div>
      <img src="${WHALE_URI}" alt="حوت الألماني">
    </div>
    <div class="splash-title">حوت الألماني</div>
    <div class="splash-sub">WhaleGerman</div>
  `;
  document.body.appendChild(el);
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    el.classList.add('fade-out');
    setTimeout(() => {
      el.remove();
      if (onDone) onDone();
    }, 420);
  };
  el.onclick = finish;
  setTimeout(finish, 2000);
}

/* ---------- 1. WELCOME SCREEN ---------- */
function vWelcome() {
  return `<div class="welcome scr" style="display:flex">
    ${whale('whale-float', 132)}
    <h1>أهلاً بيك في حوت الألماني!</h1>
    <p>اكتب اسمك للبدء:</p>
    <input id="nm" class="inp" maxlength="24" placeholder="اسمك (مثلاً: عمر)" autocomplete="off" value="${esc(S.name)}">
    <div class="row" style="justify-content:center">
      <button type="button" class="chip" onclick="$('nm').value='عمر'">عمر ✨</button>
    </div>
    <button class="btn or" id="nm-go" style="font-size:19px;margin-top:4px">ابدأ ←</button>
  </div>`;
}
function afterWelcome() {
  const go2 = () => {
    const v = $('nm').value.trim();
    if (!v) { $('nm').focus(); toast('اكتب اسمك الأول 👋'); return; }
    S.name = v;
    save();
    playSFX('complete');
    bump(0);
    view = 'home';
    render();
    showWhaleSplash();
  };
  $('nm-go').onclick = go2;
  $('nm').addEventListener('keydown', e => { if (e.key === 'Enter') go2(); });
}

/* ---------- 2. HOME SCREEN ---------- */
function vHome() {
  const u = curUnitObj();
  const pct = lessonPct();
  const st = steps();
  const nx = nextStep();
  const mins = Math.round((S.today.d === today() ? S.today.sec : 0) / 60);
  const xs = [18, 50, 82], ys = [12, 40, 12];
  const nodes = st.map((s, i) => {
    const cls = s.done ? 'done' : (s === nx ? 'cur' : '');
    const sz = cls === 'cur' ? 25 : 22;
    return `<button class="node ${cls}" style="right:calc(${xs[i]}% - ${sz}px);top:${ys[i] + 20 - sz}px" onclick="stepGo('${s.k}')">${s.done ? ic('check', 16) : ''}<span>${s.l}</span></button>`;
  }).join('');
  const pts = xs.map((x, i) => (100 - x) + ',' + (ys[i] + 20));
  const audioLoaded = !!loadedBlobs[S.unit];
  const pCount = (u.phrases || []).length;
  const qCount = (u.quiz || []).length;

  return `${topStrip()}<div class="scr">
    <div class="hello">
      <div>
        <h2>أهلاً <span style="direction:ltr;unicode-bidi:isolate">${esc(S.name)}</span>!</h2>
        <span class="sub-hello">${esc(u.title)} · ${audioLoaded ? '🔊 الصوت جاهز' : 'ارفع الصوت من إضافة ملف'}</span>
      </div>
      ${whale('whale-float', 64)}
    </div>

    <section class="hero">
      <div class="hero-h">
        <h3>${esc(u.title)}</h3>
        <span class="pct-badge" id="h-pct">${pct}%</span>
      </div>
      <button class="go" onclick="stepGo('${nx.k}')">ابدأ: ${nx.l} ←</button>
      <div class="path">
        <svg class="ln" viewBox="0 0 100 82" preserveAspectRatio="none">
          <polyline points="${pts.join(' ')}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>
        </svg>
        ${nodes}
      </div>
      <div class="hero-f">
        <span id="h-today">اليوم: ${mins} د</span>
        <button onclick="go('lessons')">كل الحصص (${Object.keys(allUnits()).length}) ‹</button>
      </div>
    </section>

    <div class="grid" style="grid-template-columns: 1fr 1fr 1fr; gap: 8px">
      ${skill('player', 'head', 'c1', 'المحاضرة', 'القراءة مع الصوت')}
      ${skill('read', 'book', 'c2', 'الجمل والبطاقات', `${pCount} جملة صوتية`)}
      ${skill('quiz', 'check', 'c3', 'الامتحان', `${qCount} سؤال تفاعلي`)}
    </div>
  </div>`;
}

const skill = (v, i, c, t, s) => `<button class="skill" onclick="go('${v}')"><span class="ic ${c}">${ic(i, 24)}</span><b>${t}</b><small>${s}</small></button>`;
function stepGo(k) { steps().find(s => s.k === k).go(); }
function updHomeBits() { const a = $('h-pct'); if (a) a.textContent = lessonPct() + '%'; }

/* ---------- 3. LESSONS SCREEN ---------- */
function vLessons() {
  const all = allUnits();
  const keys = Object.keys(all).sort((a, b) => (+a) - (+b));
  return `${topStrip()}<div class="scr">
    <div class="row" style="justify-content:space-between;margin:6px 4px 8px">
      <h4 class="sec" style="margin:0">الحصص (${keys.length})</h4>
      <button class="chip or" onclick="pickFileForUnit(null)">${ic('file', 14)} ارفع الـ 5 ملفات معاً</button>
    </div>
    ${keys.map(k => {
      const u = all[k];
      const pct = lessonPct(k);
      const hasMp3 = !!loadedBlobs[k];
      const isCur = String(k) === String(S.unit);
      return `<div class="lesson ${isCur ? 'cur-unit' : ''}">
        <button class="no" onclick="selectAndOpenUnit('${k}')">${k}</button>
        <div style="flex:1;cursor:pointer" onclick="selectAndOpenUnit('${k}')">
          <b>${esc(u.title)}</b>
          <small style="color:${hasMp3 ? 'var(--good)' : 'var(--orange-d)'}">
            ${hasMp3 ? `🔊 الصوت جاهز (${pct}%)` : `📤 ${PHONE_FILE_HINTS[k] || "اضغط ارفع MP3"}`}
          </small>
        </div>
        <div style="display:flex;gap:5px;align-items:center">
          <button class="chip ${hasMp3 ? '' : 'or'}" onclick="pickFileForUnit('${k}')">${hasMp3 ? 'تغيير الصوت' : '📤 ارفع MP3'}</button>
          <button class="chip on" onclick="selectAndOpenUnit('${k}')">فتح ←</button>
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

function selectAndOpenUnit(k) {
  switchUnit(k);
  go('player');
}

/* ---------- 4. ADD FILE / LESSON SCREEN (1-Click Built-In AI: Pick MP3 Only -> Auto Whisper + Arabic + Exam!) ---------- */
let aiJobRunning = false;
let aiJobStatus = "";
let aiJobPct = 0;

function setAiJobUI(msg, pct) {
  aiJobStatus = msg;
  aiJobPct = pct;
  const st = $('ai-job-status');
  const bar = $('ai-job-bar');
  if (st) st.textContent = msg;
  if (bar) bar.style.width = Math.max(5, Math.min(100, pct)) + '%';
}

function sleepMs(ms) { return new Promise(r => setTimeout(r, ms)); }

function parseTimeToken(tok) {
  tok = String(tok || '').trim().replace(',', '.');
  const m = tok.match(/^(?:(\d+):)?(\d+):(\d+(?:\.\d+)?)$/);
  if (m) return (m[1] ? +m[1] * 3600 : 0) + (+m[2] * 60) + (+m[3]);
  const m2 = tok.match(/^(\d+(?:\.\d+)?)$/);
  if (m2) return +m2[1];
  return null;
}

function isLikelyEnglishNarrator(txt) {
  const t = String(txt || '').toLowerCase();
  if (!t) return true;
  const enWords = ['listen', 'repeat', 'say ', 'ask ', 'answer', 'how do you', 'how would you', 'try to', 'this is unit', 'the woman', 'the man', 'german', 'english', 'remember', 'word for', 'now ', 'imagine', 'means', 'conversation', 'end of', 'reading', 'booklet', 'pronounce', 'speaker', 'aloud', 'tell her', 'tell him', 'literally', 'you heard', 'notice that'];
  return enWords.some(w => t.includes(w));
}

function autoBuildPhrasesAndQuiz(lines) {
  const phrases = [];
  const seen = new Set();
  for (const l of lines) {
    if (l.de && l.de.length > 2) {
      const k = l.de.toLowerCase().replace(/[^a-zäöüß ]/g, '').trim();
      if (k && !seen.has(k) && phrases.length < 20) {
        seen.add(k);
        phrases.push({ de: l.de, ar: l.ar || '', en: l.en || '', ph: l.ph || '', cat: 'جملة صوتية', s: l.t, e: l.e });
      }
    }
  }
  const quiz = [];
  if (phrases.length >= 4) {
    const withMeaning = phrases.filter(p => p.ar || p.en);
    const pool = withMeaning.length >= 4 ? withMeaning : phrases;
    if (withMeaning.length >= 4) {
      quiz.push({
        type: 'match',
        q: 'وصّل كل جملة ألمانية بمعناها الصحيح:',
        pairs: withMeaning.slice(0, 4).map(x => ({ de: x.de, ar: x.ar || x.en })),
        rule: 'ربط الجملة الصوتية بمعناها المباشر.'
      });
    }
    pool.slice(0, 12).forEach((p, idx) => {
      const wds = p.de.trim().split(/\s+/).filter(Boolean);
      const meaning = p.ar || p.en;
      if (meaning && idx % 3 === 0) {
        const others = pool.filter((_, j) => j !== idx).map(x => x.ar || x.en).filter(Boolean);
        while (others.length < 3) others.push('لا أفهم الإنجليزية', 'نهارك سعيد', 'أين الميدان؟');
        quiz.push({
          type: 'auditory',
          q: 'استمع إلى الجملة وحدد معناها:',
          audioDe: p.de,
          options: [meaning, others[0], others[1], others[2]],
          ans: 0,
          rule: `${p.de} = ${meaning}`
        });
      } else if (wds.length >= 3) {
        quiz.push({
          type: 'order',
          q: meaning ? `رتّب الكلمات لتكوين: «${meaning}»` : 'استمع ورتّب كلمات الجملة الألمانية:',
          audioDe: p.de,
          words: wds,
          distractors: ['nicht'],
          rule: meaning ? `${p.de} = ${meaning}` : p.de
        });
      } else {
        quiz.push({
          type: 'dictation',
          q: 'استمع واكتب الجملة بالألماني:',
          promptAr: meaning || 'استمع للصوت واكتب ما سمعته بالألمانية',
          audioDe: p.de,
          targetDe: p.de.replace(/[.!?]+$/, ''),
          hint: `${wds.length} كلمات`,
          rule: meaning ? `${p.de} = ${meaning}` : p.de
        });
      }
    });
  }
  return { phrases, quiz };
}

/* ---------- Offline custom lesson support ----------
   AI transcription/translation is intentionally not used in the APK. Custom lessons are
   imported from a local JSON backup so the entire app remains usable in Airplane Mode. */
async function autoProcessNewMp3WithGroq(file) {
  toast('الوضع غير المتصل: استورد حصة JSON من زر النسخ الاحتياطي. ملفات الصوت المخصصة تُربط بالحصة بعد الاستيراد.');
}
function vAddLesson() {
  return `${topStrip()}<div class="scr">
    <div class="card" style="display:flex;flex-direction:column;gap:12px;margin-top:8px;text-align:center;padding:18px 14px">
      <b style="font-size:18px;color:var(--blue)">إضافة حصة محفوظة محلياً</b>
      <div class="note">للحفاظ على الخصوصية والعمل دون إنترنت، لا تُرسل ملفات الصوت أو الدروس إلى أي خدمة خارجية. استورد ملف JSON من نسخة احتياطية سابقة، ثم اربط ملف MP3 محلياً من شاشة الحصة.</div>
      <button class="btn or" style="font-size:17px;padding:14px" onclick="document.getElementById('json-import').click()">📥 استيراد حصة / نسخة احتياطية JSON</button>
      <button class="btn ghost" style="font-size:15px;padding:12px" onclick="pickFileForUnit(null)">📦 ربط ملفات الصوت المحلية للحصص 1–5</button>
    </div>
  </div>`;
}
function afterAddLesson() {}
/* ---------- 5. PROGRESS SCREEN ---------- */
function vProgress() {
  const sec = Math.round(S.today.d === today() ? S.today.sec : 0);
  const srsCount = Object.values(S.srs || {}).filter(v => v >= 2).length;
  const all = allUnits();
  const keys = Object.keys(all).sort((a, b) => (+a) - (+b));
  return `${topStrip()}<div class="scr">
    <div class="stat" style="margin-top:6px">
      <div class="card"><b>${lessonPct()}%</b><span>الحصة ${S.unit}</span></div>
      <div class="card"><b>${S.streak} 🔥</b><span>أيام متتالية</span></div>
      <div class="card"><b>${S.stars} ⭐</b><span>النقاط</span></div>
      <div class="card"><b>${Math.round(sec / 60)} د</b><span>استماع اليوم</span></div>
    </div>
    <div class="card" style="margin-top:10px">
      <b style="font-size:15.5px">خطوات ${esc(curUnitObj().title)}</b>
      ${steps().map(s => `<div class="row" style="margin-top:8px">
        <span class="node ${s.done ? 'done' : ''}" style="position:static;width:26px;height:26px;background:${s.done ? 'var(--good)' : 'var(--blue-soft)'};color:${s.done ? '#fff' : 'var(--muted)'}">${s.done ? ic('check', 15) : ''}</span>
        <b style="flex:1">${s.l}</b>
        <button class="chip" onclick="stepGo('${s.k}')">${s.done ? 'مراجعة' : 'ابدأ'}</button>
      </div>`).join('')}
    </div>
    <div class="card" style="margin-top:10px">
      <b style="font-size:15.5px">كل الحصص · (${srsCount} بطاقة متقنة)</b>
      ${keys.map(k => `<div style="margin-top:8px">
        <div class="row" style="justify-content:space-between;font-size:13px;font-weight:800;margin-bottom:3px">
          <span>${esc(all[k].title)}</span>
          <span>${lessonPct(k)}%</span>
        </div>
        <div class="prog"><i style="width:${lessonPct(k)}%"></i></div>
      </div>`).join('')}
    </div>
  </div>`;
}

/* ---------- 6. SETTINGS SCREEN ---------- */

/* ---------- Offline JSON backup / restore ---------- */
function exportBackup() {
  try {
    const payload = { format: 'whale-german-offline-backup', version: 1, exportedAt: new Date().toISOString(), state: S };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'whale-german-backup.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('تم تصدير النسخة الاحتياطية ✓');
  } catch (e) { toast('تعذر تصدير النسخة الاحتياطية'); }
}
async function importBackupFile(file) {
  try {
    const parsed = JSON.parse(await file.text());
    const incoming = parsed && parsed.state ? parsed.state : parsed;
    if (!incoming || typeof incoming !== 'object' || (!incoming.unitMeta && !incoming.srs && !incoming.name)) throw new Error('invalid');
    S = Object.assign(S, incoming);
    if (!S.unitMeta) S.unitMeta = defaultUnitMeta();
    if (!S.sciCfg) S.sciCfg = { sfx: true, recallBar: true, backChain: true, phonetics: true, errorLoop: true };
    save();
    applyTheme();
    await idbPut('app_state', S);
    toast('تم استيراد النسخة الاحتياطية ✓');
    render();
  } catch (e) { toast('ملف النسخة الاحتياطية غير صالح'); }
}

function vMore() {
  const cfg = S.sciCfg || {};
  return `${topStrip()}<div class="scr">
    <div class="card" style="display:flex;flex-direction:column;gap:8px;margin-top:6px">
      <div class="row" style="justify-content:space-between">
        <b>الاسم: ${esc(S.name)}</b>
        <button class="chip or" onclick="S.name='';save();go('welcome')">تغيير الاسم</button>
      </div>
      <button class="btn ghost" id="theme-btn" style="font-size:14.5px;padding:9px" onclick="toggleTheme()">
        ${S.theme === 'dark' ? '☀️ الوضع النهاري' : '🌙 الوضع الليلي'}
      </button>
    </div>

    <div class="card" style="margin-top:10px">
      <b style="font-size:15.5px;display:block;margin-bottom:4px">خيارات التشغيل والتدريب</b>
      <div class="toggle-row">
        <b>🔔 أصوات الإجابات</b>
        <button class="chip ${cfg.sfx !== false ? 'on' : ''}" onclick="toggleSci('sfx')">${cfg.sfx !== false ? 'مفعّل' : 'مغلق'}</button>
      </div>
      <div class="toggle-row">
        <b>🎙️ تلميح النطق وقت الصمت</b>
        <button class="chip ${cfg.recallBar !== false ? 'on' : ''}" onclick="toggleSci('recallBar')">${cfg.recallBar !== false ? 'مفعّل' : 'مغلق'}</button>
      </div>
      <div class="toggle-row">
        <b>🔗 تقسيم المقاطع في التحدث</b>
        <button class="chip ${cfg.backChain !== false ? 'on' : ''}" onclick="toggleSci('backChain')">${cfg.backChain !== false ? 'مفعّل' : 'مغلق'}</button>
      </div>
      <div class="toggle-row">
        <b>🔤 إظهار النطق بالعربي</b>
        <button class="chip ${cfg.phonetics !== false ? 'on' : ''}" onclick="toggleSci('phonetics')">${cfg.phonetics !== false ? 'مفعّل' : 'مغلق'}</button>
      </div>
      <div class="toggle-row">
        <b>🔄 إعادة الأسئلة الخاطئة</b>
        <button class="chip ${cfg.errorLoop !== false ? 'on' : ''}" onclick="toggleSci('errorLoop')">${cfg.errorLoop !== false ? 'مفعّل' : 'مغلق'}</button>
      </div>
    </div>

    <div class="card" style="margin-top:10px"><b style="display:block;margin-bottom:8px">نسخة احتياطية دون إنترنت</b><div class="row" style="gap:8px"><button class="btn ghost" onclick="exportBackup()">📤 تصدير JSON</button><button class="btn ghost" onclick="document.getElementById('json-import').click()">📥 استيراد JSON</button></div><div class="note" style="margin-top:8px">تشمل التقدم، السلسلة، جدول المراجعة، الإعدادات، والحصص المخصصة.</div></div>
    <button class="btn ghost" id="rst" style="color:var(--bad);margin-top:10px;font-size:14.5px;padding:9px">إعادة ضبط التقدّم</button>
  </div>`;
}

function toggleSci(k) {
  if (!S.sciCfg) S.sciCfg = {};
  S.sciCfg[k] = S.sciCfg[k] === false ? true : false;
  save();
  playSFX('tap');
  render();
}
function toggleTheme() {
  S.theme = S.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  save();
  render();
}
function afterMore() {
  const backupInput = $('json-import');
  if (backupInput) backupInput.onchange = async e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) await importBackupFile(f); };
  let armed = false;
  $('rst').onclick = function () {
    if (!armed) { armed = true; this.textContent = 'اضغط مرة ثانية لتأكيد المسح'; return; }
    const nm = S.name;
    S.stars = 0;
    S.streak = 1;
    S.unitMeta = defaultUnitMeta();
    S.srs = {};
    S.name = nm;
    save();
    toast('تم مسح التقدّم ✓');
    go('home');
  };
}

/* ---------- 7. PILLAR 1: CLEAN, COMFORTABLE SYNCHRONIZED PLAYER ---------- */
function vPlayer() {
  const l = S.langs;
  const u = curUnitObj();
  const m = curMeta();
  const off = m.offset || 0;
  const isCustom = !BUILTIN_UNITS[S.unit];
  return `${backBar(u.title, 'home', `<button class="chip ${hasAudio ? 'good' : 'or'}" onclick="pickFileForUnit('${S.unit}')">${hasAudio ? '🔊 الصوت جاهز' : '📤 ارفع MP3'}</button>`)}
  ${lessonPillarBar('player')}
  <div class="sub-card" id="p-card">
    <div class="sub-main" id="p-main"></div>
    <div class="recall-slot" id="p-recall-slot">
      <span id="p-cnt">0 / ${curLines().length}</span>
      <span id="p-recall-txt">اضغط على أي جملة لسماعها</span>
    </div>
  </div>
  <div class="p-bar" style="flex-wrap:wrap;gap:4px">
    <div class="row" style="gap:3px">
      <button class="chip ${S.listFilter === 'all' ? 'on' : ''}" onclick="setListFilter('all')">الكل</button>
      <button class="chip ${l.de ? 'on' : ''}" data-l="de" style="direction:ltr">DE</button>
      <button class="chip ${l.ar ? 'on' : ''}" data-l="ar">عربي</button>
      <button class="chip ${l.en ? 'on' : ''}" data-l="en" style="direction:ltr">EN</button>
      <button class="chip ${l.blur ? 'on' : ''}" data-l="blur">إخفاء</button>
    </div>
    <div class="row" style="gap:3px">
      <button class="chip on" onclick="adjustSyncOffset(2)" title="تقديم الكتابة ثانيتين">+2ث</button>
      <button class="chip on" onclick="adjustSyncOffset(1)" title="تقديم الكتابة ثانية واحدة">+1ث</button>
      <button class="chip or" onclick="runAutoSyncNow()" title="اكتشاف التأخير وضبط التزامن تلقائياً">⚡ تلقائي (${off === 0 ? '0ث' : (off > 0 ? '+' + off + 'ث' : off + 'ث')})</button>
      <button class="chip" onclick="adjustSyncOffset(-1)" title="تأخير الكتابة ثانية واحدة">-1ث</button>
      <button class="chip" onclick="adjustSyncOffset(-2)" title="تأخير الكتابة ثانيتين">-2ث</button>
    </div>
  </div>
  <div class="list" id="p-list"></div>
  <div class="ctl">
    <div class="seek">
      <span id="p-cur">0:00</span>
      <input type="range" id="p-seek" min="0" max="${Math.floor(m.dur || u.dur)}" step="0.1" value="0" aria-label="موضع الصوت">
      <span id="p-dur">${fmt(m.dur || u.dur)}</span>
    </div>
    <div class="btns">
      <button class="sp" id="p-sp">${S.speed}x</button>
      <button type="button" class="rb" id="p-b10" aria-label="رجوع 10 ثواني" style="font-size:11px;font-weight:900">-10</button>
      <button type="button" class="rb" id="p-prev" aria-label="الجملة السابقة">${ic('prev')}</button>
      <button type="button" class="rb big" id="p-play" aria-label="تشغيل">${ic('play')}</button>
      <button type="button" class="rb" id="p-next" aria-label="الجملة التالية">${ic('next')}</button>
      <button type="button" class="rb" id="p-f10" aria-label="تقديم 10 ثواني" style="font-size:11px;font-weight:900">+10</button>
      <button class="rb ${loopLine ? 'on' : ''}" id="p-loop" aria-label="كرر الجملة">${ic('rep')}</button>
    </div>
  </div>`;
}

function setListFilter(f) {
  S.listFilter = f;
  save();
  if (view === 'player') {
    renderPlayerList();
    pLast = -2;
    updPlayer();
  }
}

let pLast = -2;
function renderPlayerList() {
  const list = $('p-list');
  if (!list) return;
  const lines = curLines();
  const filt = S.listFilter || 'all';
  const off = curMeta().offset || 0;
  const html = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (filt === 'de' && !l.de) continue;
    const tDisp = l.t != null ? fmt(Math.max(0, l.t - off)) : '—';
    const isDe = !!l.de;
    html.push(`<button class="li ${isDe ? '' : 'narr'}" data-i="${i}">
      <div class="li-body">
        ${isDe && S.langs.de ? `<div class="d">${esc(l.de)}</div>` : ''}
        ${S.langs.ar && l.ar ? `<div class="a">${esc(l.ar)}</div>` : ''}
        ${(l.en && (!l.ar || S.langs.en || (!isDe && !S.langs.ar))) ? `<div class="e">${esc(l.en)}</div>` : ''}
      </div>
      <span class="t-badge">${tDisp}</span>
    </button>`);
  }
  list.innerHTML = html.join('');
}

function afterPlayer() {
  pLast = -2;
  renderPlayerList();
  const list = $('p-list');
  list.onclick = e => {
    const b = e.target.closest('.li');
    if (!b) return;
    const i = +b.dataset.i;
    const lines = curLines();
    const l = lines[i];
    if (!hasAudio) {
      if (l && l.de) speakTTS(l.de, 0.92);
      toast('ارفع ملف MP3 بالأعلى لتشغيل المحاضرة');
      return;
    }
    if (l.t == null) return;
    seg = null;
    const leadSec = (curMeta().offset || 0) + (autoDriftOffset || 0);
    au.currentTime = Math.max(0, l.t - leadSec);
    au.play().catch(() => {});
  };
  document.querySelectorAll('.p-bar .chip[data-l]').forEach(b => b.onclick = () => {
    const k = b.dataset.l;
    S.langs[k] = !S.langs[k];
    save();
    b.classList.toggle('on', S.langs[k]);
    renderPlayerList();
    pLast = -2;
    updPlayer();
  });
  const sk = $('p-seek');
  sk.addEventListener('input', () => {
    seeking = true;
    $('p-cur').textContent = fmt(+sk.value);
  });
  sk.addEventListener('change', () => {
    seeking = false;
    if (!hasAudio) { pickFileForUnit(S.unit); return; }
    seg = null;
    au.currentTime = +sk.value;
    updPlayer();
  });
  $('p-play').onclick = togglePlay;
  $('p-b10').onclick = () => jump(-10);
  $('p-f10').onclick = () => jump(10);
  $('p-prev').onclick = () => stepLine(-1);
  $('p-next').onclick = () => stepLine(1);
  $('p-loop').onclick = function () {
    loopLine = !loopLine;
    this.classList.toggle('on', loopLine);
    toast(loopLine ? 'تكرار الجملة الحالية 🔁' : 'إيقاف التكرار');
  };
  $('p-sp').onclick = () => {
    const i = SPEEDS.indexOf(S.speed);
    S.speed = SPEEDS[(i + 1) % SPEEDS.length];
    au.playbackRate = S.speed;
    save();
    $('p-sp').textContent = S.speed + 'x';
  };
  updPlayer();
}


function translateMissingArabicInCurrentUnit() { toast('الترجمة المخصصة متاحة عبر استيراد JSON فقط في الوضع غير المتصل.'); }

/* ---------- 8. PILLAR 2: EXTRACTED LESSON CONTENT (Audio Sentences Only, No Words Tab, No Slow Button) ---------- */
let srsIdx = 0, srsFlipped = false;
const PROPER_NAMES_RE = /\b(gordon|meyer|meier|schneider|brigitte|günter|guenter|neumann|neuss|hans|peter|anna|maria|müller|mueller|weber|wagner)\b/i;

function isCleanGermanExpression(deTxt) {
  const s = String(deTxt || '').trim();
  if (s.length < 2 || s.length > 44) return false;
  if (isLikelyEnglishNarrator(s)) return false;
  if (PROPER_NAMES_RE.test(s)) return false;
  // Reject multi-sentence blocks (must be 1 short expression only, max 6 words!)
  const innerPunct = s.slice(0, -1).match(/[.!?]/g);
  if (innerPunct && innerPunct.length >= 1) return false;
  const wordCount = s.split(/\s+/).filter(Boolean).length;
  if (wordCount > 6) return false;
  return true;
}

function getAudioPhrases(u) {
  const raw = (u.phrases && u.phrases.length) ? u.phrases : [];
  const lines = u.lines || [];
  const out = [];
  const seen = new Set();
  for (const p of raw) {
    if (!p.de || !isCleanGermanExpression(p.de)) continue;
    const nk = String(p.de).toLowerCase().replace(/[^a-zäöüß ]/g, '').trim();
    if (seen.has(nk)) continue;
    let s = p.s, e = p.e;
    if (s == null) {
      const mLine = lines.find(l => l.de && String(l.de).toLowerCase().replace(/[^a-zäöüß ]/g, '').trim() === nk)
        || lines.find(l => l.de && nk.length >= 3 && String(l.de).toLowerCase().includes(nk));
      if (mLine && mLine.t != null) { s = mLine.t; e = mLine.e; }
    }
    seen.add(nk);
    out.push(Object.assign({}, p, { s, e }));
  }
  if (!out.length) {
    for (const l of lines) {
      if (l.de && l.t != null && l.de.length > 3 && isCleanGermanExpression(l.de)) {
        const nk = l.de.toLowerCase().replace(/[^a-zäöüß ]/g, '').trim();
        if (!seen.has(nk)) {
          seen.add(nk);
          out.push({ de: l.de, ar: l.ar || '', en: l.en || '', ph: l.ph || '', cat: 'جملة صوتية', s: l.t, e: l.e });
        }
      }
    }
  }
  return out;
}

function vRead() {
  const m = curMeta();
  m.flags.read = true;
  save();
  const u = curUnitObj();
  if (S.readTab !== 'phrases' && S.readTab !== 'srs') S.readTab = 'phrases';
  const tab = S.readTab || 'phrases';
  const showPh = !S.sciCfg || S.sciCfg.phonetics !== false;
  const phrases = getAudioPhrases(u);

  let bodyHtml = '';
  if (tab === 'phrases') {
    bodyHtml = phrases.map((p, idx) => {
      const srsLvl = (S.srs && S.srs[S.unit + '_' + idx]) || 0;
      const badge = srsLvl >= 2 ? '⭐ متقنة' : (srsLvl === 1 ? '🔄 مراجعة' : '#' + (idx + 1));
      return `<div class="rd">
        <div class="row" style="justify-content:space-between;margin-bottom:2px">
          <span class="chip" style="font-size:11px;padding:2px 8px">${esc(p.cat || 'جملة صوتية')}</span>
          <span style="font-size:11.5px;font-weight:800;color:var(--muted)">${badge}</span>
        </div>
        <div class="d">${esc(p.de)}</div>
        ${showPh && p.ph ? `<div class="note" style="direction:ltr;text-align:left">/${esc(p.ph)}/</div>` : ''}
        <div class="a">${esc(p.ar)}</div>
        <div class="row">
          <button class="chip or" onclick="playPhraseAudio('${esc(p.de).replace(/'/g, "\\'")}', ${p.s != null ? p.s : 'null'}, ${p.e != null ? p.e : 'null'})">${ic('play', 14)} 🔊 اسمع الجملة</button>
        </div>
      </div>`;
    }).join('');
  } else {
    srsIdx = Math.min(srsIdx, Math.max(0, phrases.length - 1));
    const p = phrases[srsIdx];
    const srsKey = S.unit + '_' + srsIdx;
    const lvl = (S.srs && S.srs[srsKey]) || 0;
    bodyHtml = p ? `
      <div class="srs-box ${srsFlipped ? 'flipped' : ''}" id="srs-card">
        ${!srsFlipped ? `
          <span class="chip" style="background:rgba(255,255,255,0.2);color:#fff;border:none">${srsIdx + 1} / ${phrases.length}</span>
          <div style="font-size:24px;font-weight:900;direction:ltr;margin-top:4px">${esc(p.de)}</div>
          ${showPh && p.ph ? `<div style="font-size:13px;opacity:0.9;direction:ltr">/${esc(p.ph)}/</div>` : ''}
          <div style="font-size:12px;opacity:0.85;margin-top:6px">👆 اضغط لقلب البطاقة</div>
        ` : `
          <div style="font-size:21px;font-weight:900;color:var(--orange-d)">${esc(p.ar)}</div>
          <div style="font-size:18px;font-weight:900;direction:ltr;margin-top:4px">${esc(p.de)}</div>
          <div style="font-size:12px;color:var(--muted)">${lvl === 0 ? 'جديدة' : (lvl === 1 ? 'مراجعة' : 'متقنة ⭐')}</div>
        `}
      </div>
      <div class="row" style="margin-top:10px;justify-content:center">
        <button class="chip or" onclick="playPhraseAudio('${esc(p.de).replace(/'/g, "\\'")}', ${p.s != null ? p.s : 'null'}, ${p.e != null ? p.e : 'null'})">${ic('play', 14)} 🔊 اسمع الجملة</button>
      </div>
      <div class="row" style="gap:6px;margin-top:10px">
        <button class="btn ghost" style="flex:1;color:var(--bad);font-size:14px;padding:9px" onclick="gradeSRS(0)">صعبة</button>
        <button class="btn" style="flex:1;font-size:14px;padding:9px" onclick="gradeSRS(1)">جيدة (+1 ⭐)</button>
        <button class="btn or" style="flex:1;font-size:14px;padding:9px" onclick="gradeSRS(2)">سهلة (+2 ⭐)</button>
      </div>
    ` : `<div class="empty">لا توجد بطاقات.</div>`;
  }

  return `${backBar(u.title, 'home')}
  ${lessonPillarBar('read')}
  <div class="row" style="margin-bottom:6px;gap:6px">
    <button class="chip ${tab === 'phrases' ? 'on' : ''}" style="flex:1;justify-content:center;padding:6px" onclick="setReadTab('phrases')">🔊 الجمل الصوتية (${phrases.length})</button>
    <button class="chip ${tab === 'srs' ? 'on' : ''}" style="flex:1;justify-content:center;padding:6px" onclick="setReadTab('srs')">🗂️ البطاقات (${phrases.length})</button>
  </div>
  <div class="scr">${bodyHtml}</div>`;
}

function setReadTab(t) {
  S.readTab = t;
  srsFlipped = false;
  save();
  render();
}
function afterRead() {
  const c = $('srs-card');
  if (c) {
    c.onclick = () => {
      playSFX('tap');
      srsFlipped = !srsFlipped;
      render();
    };
  }
}
function gradeSRS(lvl) {
  const u = curUnitObj();
  const phrases = u.phrases || [];
  if (!phrases.length) return;
  if (!S.srs) S.srs = {};
  S.srs[S.unit + '_' + srsIdx] = lvl;
  if (lvl > 0) { playSFX('correct'); bump(lvl); }
  else playSFX('wrong');
  srsFlipped = false;
  srsIdx = (srsIdx + 1) % phrases.length;
  save();
  render();
}

/* ---------- 9. SPEAK & WRITE DRILL SCREEN ---------- */
let spI = 0, rpI = 0, rec = null, recUrl = null, recAudio = null;
const speakablePhrases = () => {
  const u = curUnitObj();
  if (u.phrases && u.phrases.length) return u.phrases;
  return curLines().filter(l => l.de);
};

function vSpeak() {
  const u = curUnitObj();
  const tab = S.speakTab || 'drill';
  const showBackChain = !S.sciCfg || S.sciCfg.backChain !== false;

  if (tab === 'roleplay') {
    const rp = u.roleplay || [];
    if (!rp.length) return backBar('التحدث', 'home') + `<div class="empty">لا توجد محادثة.</div>`;
    rpI = Math.min(rpI, rp.length - 1);
    const turn = rp[rpI];
    return `${backBar('التحدث · ' + u.title, 'home', `<span class="chip">${rpI + 1} / ${rp.length}</span>`)}
    <div class="row" style="margin-bottom:6px;gap:5px">
      <button class="chip" onclick="setSpeakTab('drill')">تسميع الجمل</button>
      <button class="chip on" onclick="setSpeakTab('roleplay')">المحادثة (${rp.length})</button>
      <button class="chip" onclick="go('write')">الكتابة</button>
    </div>
    <div class="scr">
      <div class="card" style="text-align:center;display:flex;flex-direction:column;gap:8px">
        <div class="q">${esc(turn.de)}</div>
        <div class="note" style="color:var(--orange-d);font-size:15px">${esc(turn.ar)}</div>
        <button class="chip or" style="align-self:center" onclick="speakTTS('${esc(turn.de).replace(/'/g, "\\'")}', 0.92)">${ic('play', 14)} اسمع</button>
        <div id="rp-opts">
          ${(turn.options || []).map((op, idx) => `<button class="opt" data-idx="${idx}" style="direction:ltr">${esc(op)}</button>`).join('')}
        </div>
        <div id="rp-next"></div>
      </div>
    </div>`;
  }

  const L = speakablePhrases();
  if (!L.length) return backBar('التحدث', 'home') + `<div class="empty">لا توجد جمل.</div>`;
  spI = Math.min(spI, L.length - 1);
  const l = L[spI];
  const words = (l.de || '').replace(/[.!?]/g, '').trim().split(/\s+/);
  const chains = (l.syllables && l.syllables.length) ? l.syllables : [];
  if (!chains.length) {
    for (let c = words.length - 1; c >= 0; c--) chains.push(words.slice(c).join(' '));
  }

  return `${backBar('التحدث · ' + u.title, 'home', `<span class="chip">${spI + 1} / ${L.length}</span>`)}
  <div class="row" style="margin-bottom:6px;gap:5px">
    <button class="chip on" onclick="setSpeakTab('drill')">تسميع الجمل</button>
    <button class="chip" onclick="setSpeakTab('roleplay')">المحادثة</button>
    <button class="chip" onclick="go('write')">الكتابة</button>
  </div>
  <div class="scr">
    <div class="card" style="text-align:center;display:flex;flex-direction:column;gap:8px">
      <div class="q ar" style="font-size:20px">${esc(l.ar || l.en)}</div>
      <div id="sp-ans" class="q" style="min-height:32px;color:var(--blue)"></div>
      <div class="note" id="sp-ph" style="direction:ltr"></div>

      ${showBackChain ? `<div style="background:var(--bg);border-radius:14px;padding:7px">
        <div class="row" style="justify-content:center;direction:ltr;gap:5px">
          ${chains.map(ch => `<button class="chip" onclick="speakTTS('${esc(ch).replace(/'/g, "\\'")}', 0.88)">🔊 ${esc(ch)}</button>`).join('')}
        </div>
      </div>` : ''}

      <button class="btn ghost" id="sp-show">إظهار الإجابة</button>
      <button class="btn" id="sp-hear">${ic('play', 18)} اسمعها</button>
      <button class="btn or" id="sp-rec">${ic('mic', 18)} سجّل صوتك</button>
      <button class="btn ghost" id="sp-mine" disabled>اسمع تسجيلك</button>
      <div class="row" style="flex-wrap:nowrap">
        <button class="btn ghost" id="sp-again" style="flex:1">تاني</button>
        <button class="btn" id="sp-ok" style="flex:1">${ic('check', 18)} حفظتها</button>
      </div>
    </div>
  </div>`;
}

function setSpeakTab(t) {
  S.speakTab = t;
  save();
  render();
}

function afterSpeak() {
  const showPh = !S.sciCfg || S.sciCfg.phonetics !== false;
  if ((S.speakTab || 'drill') === 'roleplay') {
    const u = curUnitObj();
    const rp = u.roleplay || [];
    const turn = rp[rpI];
    if (!turn) return;
    let answered = false;
    $('rp-opts').onclick = e => {
      const b = e.target.closest('.opt');
      if (!b || answered) return;
      answered = true;
      const idx = +b.dataset.idx;
      const ok = idx === turn.correct;
      b.classList.add(ok ? 'ok' : 'no');
      if (!ok) {
        playSFX('wrong');
        const rightBtn = $('rp-opts').querySelector(`[data-idx="${turn.correct}"]`);
        if (rightBtn) rightBtn.classList.add('ok');
      } else {
        playSFX('correct');
        bump(2);
      }
      speakTTS(turn.options[turn.correct], 0.92);
      $('rp-next').innerHTML = `<button class="btn" style="margin-top:8px" id="rp-go">${rpI >= rp.length - 1 ? 'إنهاء ✓' : 'التالي ←'}</button>`;
      $('rp-go').onclick = () => {
        if (rpI >= rp.length - 1) {
          curMeta().flags.speak = true;
          save();
          rpI = 0;
          playSFX('complete');
          go('home');
        } else {
          rpI++;
          render();
        }
      };
    };
    return;
  }

  const L = speakablePhrases(), l = L[spI];
  if (!l) return;
  $('sp-show').onclick = () => {
    $('sp-ans').textContent = l.de;
    $('sp-ph').textContent = (showPh && l.ph) ? '/' + l.ph + '/' : '';
  };
  $('sp-hear').onclick = () => {
    playPhraseAudio(l.de, l.s != null ? l.s : l.t, l.e);
  };
  $('sp-rec').onclick = toggleRec;
  $('sp-mine').onclick = () => {
    if (recUrl) {
      if (recAudio) recAudio.pause();
      recAudio = new Audio(recUrl);
      recAudio.play();
    }
  };
  $('sp-again').onclick = nextSpeak;
  $('sp-ok').onclick = () => {
    playSFX('correct');
    bump(1);
    if (spI >= L.length - 1) {
      curMeta().flags.speak = true;
      save();
      playSFX('complete');
      go('home');
      return;
    }
    nextSpeak();
  };
}

function nextSpeak() {
  const L = speakablePhrases();
  spI = (spI + 1) % L.length;
  recUrl = null;
  render();
}

async function toggleRec() {
  const b = $('sp-rec');
  if (rec && rec.state === 'recording') { rec.stop(); return; }
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true }), ch = [];
    rec = new MediaRecorder(st);
    rec.ondataavailable = e => ch.push(e.data);
    rec.onstop = () => {
      st.getTracks().forEach(t => t.stop());
      recUrl = URL.createObjectURL(new Blob(ch, { type: rec.mimeType || 'audio/webm' }));
      const bb = $('sp-rec'), m = $('sp-mine');
      if (bb) bb.innerHTML = ic('mic', 18) + ' سجّل تاني';
      if (m) m.disabled = false;
    };
    au.pause();
    rec.start();
    b.innerHTML = '⏹ إيقاف التسجيل';
  } catch (e) {
    toast('الميكروفون غير متاح');
  }
}

/* ---------- 10. WRITE SCREEN ---------- */
let wI = 0;
function vWrite() {
  const u = curUnitObj();
  const L = speakablePhrases();
  if (!L.length) return backBar('الكتابة', 'home') + `<div class="empty">لا توجد جمل.</div>`;
  wI = Math.min(wI, L.length - 1);
  const l = L[wI];
  return `${backBar('الكتابة · ' + u.title, 'speak', `<span class="chip">${wI + 1} / ${L.length}</span>`)}
  <div class="scr">
    <div class="card" style="display:flex;flex-direction:column;gap:8px;text-align:center">
      <div class="q ar" style="font-size:20px">${esc(l.ar || l.en)}</div>
      <div class="umlaut-bar">
        <button type="button" class="umlaut-btn" data-ch="ä">ä</button>
        <button type="button" class="umlaut-btn" data-ch="ö">ö</button>
        <button type="button" class="umlaut-btn" data-ch="ü">ü</button>
        <button type="button" class="umlaut-btn" data-ch="ß">ß</button>
      </div>
      <input id="w-in" class="inp" style="direction:ltr;font-size:18px" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="اكتب بالألماني…">
      <div id="w-res" style="min-height:40px;font-weight:800"></div>
      <button class="btn" id="w-chk">تحقق</button>
      <button class="btn ghost" id="w-hear">${ic('play', 18)} اسمع الجملة</button>
    </div>
  </div>`;
}

const norm = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();

function afterWrite() {
  const L = speakablePhrases(), l = L[wI];
  if (!l) return;
  let done = false;
  document.querySelectorAll('.umlaut-btn').forEach(btn => {
    btn.onclick = () => {
      playSFX('tap');
      const inp = $('w-in');
      if (!inp) return;
      const start = inp.selectionStart ?? inp.value.length;
      const end = inp.selectionEnd ?? inp.value.length;
      const ch = btn.dataset.ch;
      inp.value = inp.value.slice(0, start) + ch + inp.value.slice(end);
      inp.focus();
      inp.setSelectionRange(start + ch.length, start + ch.length);
    };
  });
  $('w-hear').onclick = () => playPhraseAudio(l.de, l.s != null ? l.s : l.t, l.e);
  const chk = () => {
    if (done) {
      if (wI >= L.length - 1) { playSFX('complete'); curMeta().flags.write = true; save(); go('home'); return; }
      wI++;
      render();
      return;
    }
    const ok = norm($('w-in').value) === norm(l.de);
    const r = $('w-res');
    if (ok) {
      playSFX('correct');
      bump(2);
      r.innerHTML = `<span style="color:var(--good)">✅ إجابة صحيحة!</span><div style="direction:ltr;font-size:17px">${esc(l.de)}</div>`;
    } else {
      playSFX('wrong');
      r.innerHTML = `<span style="color:var(--bad)">❌ الصواب:</span><div style="direction:ltr;font-size:18px;color:var(--blue)">${esc(l.de)}</div>`;
    }
    playPhraseAudio(l.de, l.s != null ? l.s : l.t, l.e);
    done = true;
    $('w-chk').textContent = wI >= L.length - 1 ? 'إنهاء ✓' : 'التالي ←';
  };
  $('w-chk').onclick = chk;
  $('w-in').addEventListener('keydown', e => { if (e.key === 'Enter') chk(); });
}

/* ---------- 11. PILLAR 3: 15-QUESTION INTERACTIVE EXAM ---------- */
let QZ = null;

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function shuffleWithCorrect(options, ansIdx) {
  const tagged = (options || []).map((txt, idx) => ({ txt, isCorrect: idx === (ansIdx || 0) }));
  const sh = shuffleArr(tagged);
  return {
    opts: sh.map((x, idx) => ({ id: idx, txt: x.txt })),
    ansId: Math.max(0, sh.findIndex(x => x.isCorrect))
  };
}

function buildQuiz() {
  const u = curUnitObj();
  const rawQuiz = u.quiz || [];
  const qs = rawQuiz.map((q, idx) => {
    if (q.type === 'match') {
      const pairs = (q.pairs || []).map((p, pi) => ({ id: pi, de: p.de, ar: p.ar }));
      return {
        idx,
        type: 'match',
        q: q.q || 'وصّل كل كلمة بمعناها:',
        pairs,
        deCol: shuffleArr(pairs),
        arCol: shuffleArr(pairs),
        rule: q.rule || ''
      };
    } else if (q.type === 'order') {
      const targetWords = q.words || ['Verstehen', 'Sie', 'Englisch?'];
      const bank = shuffleArr([...targetWords, ...(q.distractors || [])]);
      return {
        idx,
        type: 'order',
        q: q.q || 'رتّب الكلمات لتكوين الجملة:',
        audioDe: q.audioDe || targetWords.join(' '),
        targetWords,
        bank,
        rule: q.rule || ''
      };
    } else if (q.type === 'dictation') {
      return {
        idx,
        type: 'dictation',
        q: q.q || 'اكتب الجملة بالألماني:',
        promptAr: q.promptAr || '',
        audioDe: q.audioDe || q.targetDe || '',
        targetDe: q.targetDe || q.audioDe || '',
        hint: q.hint || '',
        rule: q.rule || ''
      };
    } else {
      const sh = shuffleWithCorrect(q.options || [], q.ans != null ? q.ans : q.correct);
      return {
        idx,
        type: q.type || 'situational',
        speaker: q.speaker || '',
        promptDe: q.promptDe || '',
        promptAr: q.promptAr || '',
        sentence: q.sentence || '',
        q: q.q || q.title || '',
        audioDe: q.audioDe || q.audioText || '',
        opts: sh.opts,
        ansId: sh.ansId,
        rule: q.rule || q.explanation || ''
      };
    }
  });
  return { i: 0, score: 0, firstTryTotal: qs.length, mistakes: 0, done: false, qs };
}

function vQuiz() {
  const u = curUnitObj();
  if (!QZ || QZ.done || QZ.unit !== S.unit) {
    QZ = buildQuiz();
    QZ.unit = S.unit;
  }
  if (!QZ.qs.length) return backBar('الامتحان', 'home') + `<div class="empty">لا توجد أسئلة.</div>`;
  const q = QZ.qs[QZ.i];
  const isRetry = !!q.isRetry;

  let bodyHtml = '';
  if (q.type === 'match') {
    bodyHtml = `
      <div class="q ar" style="margin-bottom:6px">${esc(q.q)}</div>
      <div class="match-grid" id="q-match-grid">
        <div class="match-col" id="m-col-de">
          ${q.deCol.map(p => `<button type="button" class="m-card de-col" data-side="de" data-pid="${p.id}">🔊 ${esc(p.de)}</button>`).join('')}
        </div>
        <div class="match-col" id="m-col-ar">
          ${q.arCol.map(p => `<button type="button" class="m-card" data-side="ar" data-pid="${p.id}">${esc(p.ar)}</button>`).join('')}
        </div>
      </div>
    `;
  } else if (q.type === 'order') {
    bodyHtml = `
      <div class="q ar">${esc(q.q)}</div>
      <div class="row" style="justify-content:center;margin:6px 0">
        <button class="chip or" id="q-hear">${ic('play', 14)} اسمع</button>
        
      </div>
      <div class="order-slots" id="q-slots"><span class="note">اضغط على الكلمات بالأسفل بالترتيب…</span></div>
      <div class="word-bank" id="q-bank">
        ${q.bank.map((w, wi) => `<button type="button" class="w-chip" data-wi="${wi}">${esc(w)}</button>`).join('')}
      </div>
      <button class="btn" id="q-check-order" style="margin-top:6px">تحقق</button>
    `;
  } else if (q.type === 'dictation') {
    bodyHtml = `
      <div class="q ar">${esc(q.q)}</div>
      <div class="card" style="text-align:center;margin:6px 0;padding:10px">
        <div style="font-size:19px;font-weight:900;color:var(--orange-d)">${esc(q.promptAr)}</div>
        ${q.hint ? `<div class="note" style="margin-top:3px">💡 ${esc(q.hint)}</div>` : ''}
        <div class="row" style="justify-content:center;margin-top:6px">
          <button class="chip or" id="q-hear">${ic('play', 14)} اسمع</button>
          
        </div>
      </div>
      <div class="umlaut-bar" style="margin-bottom:6px">
        <button type="button" class="umlaut-btn" data-ch="ä">ä</button>
        <button type="button" class="umlaut-btn" data-ch="ö">ö</button>
        <button type="button" class="umlaut-btn" data-ch="ü">ü</button>
        <button type="button" class="umlaut-btn" data-ch="ß">ß</button>
      </div>
      <input id="q-dict-in" class="inp" style="direction:ltr;font-size:17.5px" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="اكتب الإجابة بالألماني…">
      <button class="btn" id="q-check-dict" style="margin-top:8px">تحقق</button>
    `;
  } else {
    bodyHtml = `
      ${q.type === 'dialogue' && q.promptDe ? `
        <div class="chat-bubble">
          <div class="sp-de">${esc(q.promptDe)}</div>
          ${q.promptAr ? `<div class="sp-ar">${esc(q.promptAr)}</div>` : ''}
        </div>
      ` : ''}
      <div class="q ar" style="margin-bottom:6px">${esc(q.q)}</div>
      ${q.type === 'auditory'
        ? `<div class="row" style="justify-content:center;margin-bottom:8px">
             <button class="btn or" id="q-hear" style="flex:2;font-size:16px">${ic('play', 18)} 🔊 اسمع الجملة</button>
             
           </div>`
        : ''
      }
      ${q.sentence
        ? `<div class="card" style="direction:ltr;text-align:center;font-size:19px;font-weight:900;color:var(--blue);margin-bottom:6px;padding:10px">${esc(q.sentence)}</div>`
        : ''
      }
      <div id="q-opts">${q.opts.map(o => `<button class="opt" data-id="${o.id}">${esc(o.txt)}</button>`).join('')}</div>
    `;
  }

  return `${backBar(u.title, 'home', `<span class="chip ${isRetry ? 'or' : ''}">${isRetry ? '🔄 تصحيح' : `${QZ.i + 1} / ${QZ.qs.length}`}</span>`)}
  ${lessonPillarBar('quiz')}
  <div class="prog" style="margin-bottom:8px;flex:none"><i style="width:${((QZ.i + 1) / QZ.qs.length) * 100}%"></i></div>
  <div class="scr">
    ${bodyHtml}
    <div id="q-feedback"></div>
    <div id="q-nx" style="margin-top:10px"></div>
  </div>`;
}

function afterQuiz() {
  const q = QZ && QZ.qs[QZ.i];
  if (!q) return;
  const useErrorLoop = !S.sciCfg || S.sciCfg.errorLoop !== false;

  const h = $('q-hear');
  if (h && q.audioDe) {
    h.onclick = () => speakTTS(q.audioDe, 0.92);
    if (q.type === 'auditory') setTimeout(() => speakTTS(q.audioDe, 0.92), 240);
  }
  const hs = $('q-hear-slow');
  if (hs && q.audioDe) {
    hs.onclick = () => speakTTS(q.audioDe, 0.70);
  }
  if (q.type === 'dialogue' && q.promptDe) {
    setTimeout(() => speakTTS(q.promptDe, 0.92), 220);
  }

  const showFeedbackAndNext = (ok, correctText) => {
    if (ok) {
      playSFX('correct');
      if (!q.isRetry) QZ.score++;
      bump(3);
    } else {
      playSFX('wrong');
      QZ.mistakes++;
      if (useErrorLoop && !q.requeued) {
        q.requeued = true;
        QZ.qs.push(Object.assign({}, q, { isRetry: true, requeued: false }));
      }
    }
    if (q.audioDe) setTimeout(() => speakTTS(q.audioDe, 0.92), 240);

    $('q-feedback').innerHTML = `<div class="rule-box">
      <div style="font-size:15px;color:${ok ? 'var(--good)' : 'var(--bad)'};margin-bottom:3px">
        ${ok ? '✅ إجابة صحيحة! (+3 ⭐)' : '❌ الصواب: ' + esc(correctText)}
      </div>
      ${q.audioDe ? `<div style="direction:ltr;font-weight:900;color:var(--blue);margin-bottom:3px">🇩🇪 ${esc(q.audioDe)}</div>` : ''}
      ${q.rule ? `<div>💡 ${esc(q.rule)}</div>` : ''}
    </div>`;

    $('q-nx').innerHTML = `<button class="btn ${ok ? '' : 'or'}" id="q-go">${QZ.i >= QZ.qs.length - 1 ? 'عرض النتيجة ←' : 'السؤال التالي ←'}</button>`;
    $('q-go').onclick = () => {
      if (QZ.i >= QZ.qs.length - 1) {
        QZ.done = true;
        finishQuiz();
      } else {
        QZ.i++;
        render();
      }
    };
  };

  if (q.type === 'match') {
    let selDe = null, selAr = null, matchedCount = 0, hadErr = false;
    const grid = $('q-match-grid');
    grid.onclick = e => {
      const btn = e.target.closest('.m-card');
      if (!btn || btn.classList.contains('done')) return;
      const side = btn.dataset.side;
      const pid = +btn.dataset.pid;

      if (side === 'de') {
        const pairObj = q.pairs.find(p => p.id === pid);
        if (pairObj) speakTTS(pairObj.de, 0.92);
        grid.querySelectorAll('.m-card[data-side="de"]').forEach(x => x.classList.remove('sel'));
        btn.classList.add('sel');
        selDe = { pid, el: btn };
      } else {
        playSFX('tap');
        grid.querySelectorAll('.m-card[data-side="ar"]').forEach(x => x.classList.remove('sel'));
        btn.classList.add('sel');
        selAr = { pid, el: btn };
      }

      if (selDe && selAr) {
        if (selDe.pid === selAr.pid) {
          playSFX('correct');
          selDe.el.classList.remove('sel');
          selAr.el.classList.remove('sel');
          selDe.el.classList.add('done');
          selAr.el.classList.add('done');
          matchedCount++;
          selDe = null;
          selAr = null;
          if (matchedCount >= q.pairs.length) {
            showFeedbackAndNext(!hadErr, 'تم التوصيل بنجاح');
          }
        } else {
          hadErr = true;
          playSFX('wrong');
          const dEl = selDe.el, aEl = selAr.el;
          dEl.classList.add('err');
          aEl.classList.add('err');
          selDe = null;
          selAr = null;
          setTimeout(() => {
            dEl.classList.remove('err', 'sel');
            aEl.classList.remove('err', 'sel');
          }, 420);
        }
      }
    };
    return;
  }

  if (q.type === 'order') {
    let pickedIndices = [];
    let locked = false;
    const slotsEl = $('q-slots');
    const bankEl = $('q-bank');
    const chkBtn = $('q-check-order');

    const redrawOrder = () => {
      if (!pickedIndices.length) {
        slotsEl.innerHTML = `<span class="note">اضغط على الكلمات بالأسفل بالترتيب…</span>`;
      } else {
        slotsEl.innerHTML = pickedIndices.map((bi, pos) => `<button type="button" class="w-chip" data-pos="${pos}">${esc(q.bank[bi])}</button>`).join('');
      }
      bankEl.querySelectorAll('.w-chip').forEach(btn => {
        const wi = +btn.dataset.wi;
        btn.classList.toggle('used', pickedIndices.includes(wi));
      });
    };

    bankEl.onclick = e => {
      if (locked) return;
      const b = e.target.closest('.w-chip');
      if (!b) return;
      const wi = +b.dataset.wi;
      if (!pickedIndices.includes(wi)) {
        playSFX('tap');
        speakTTS(q.bank[wi].replace(/[,.!?]/g, ''), 0.95);
        pickedIndices.push(wi);
        redrawOrder();
      }
    };

    slotsEl.onclick = e => {
      if (locked) return;
      const b = e.target.closest('.w-chip');
      if (!b) return;
      const pos = +b.dataset.pos;
      playSFX('tap');
      pickedIndices.splice(pos, 1);
      redrawOrder();
    };

    chkBtn.onclick = () => {
      if (locked) return;
      if (!pickedIndices.length) { toast('اختر الكلمات أولاً'); return; }
      locked = true;
      chkBtn.style.display = 'none';
      const userSent = pickedIndices.map(bi => q.bank[bi]).join(' ');
      const targetSent = q.targetWords.join(' ');
      const ok = norm(userSent) === norm(targetSent);
      slotsEl.style.borderColor = ok ? 'var(--good)' : 'var(--bad)';
      slotsEl.style.background = ok ? 'var(--good-soft)' : 'var(--bad-soft)';
      showFeedbackAndNext(ok, targetSent);
    };
    return;
  }

  if (q.type === 'dictation') {
    let locked = false;
    const inp = $('q-dict-in');
    const chkBtn = $('q-check-dict');
    document.querySelectorAll('.umlaut-btn').forEach(btn => {
      btn.onclick = () => {
        if (locked) return;
        playSFX('tap');
        const start = inp.selectionStart ?? inp.value.length;
        const end = inp.selectionEnd ?? inp.value.length;
        const ch = btn.dataset.ch;
        inp.value = inp.value.slice(0, start) + ch + inp.value.slice(end);
        inp.focus();
        inp.setSelectionRange(start + ch.length, start + ch.length);
      };
    });
    const checkDict = () => {
      if (locked) return;
      if (!inp.value.trim()) { inp.focus(); toast('اكتب الجملة أولاً'); return; }
      locked = true;
      chkBtn.style.display = 'none';
      const ok = norm(inp.value) === norm(q.targetDe);
      inp.style.borderColor = ok ? 'var(--good)' : 'var(--bad)';
      showFeedbackAndNext(ok, q.audioDe || q.targetDe);
    };
    chkBtn.onclick = checkDict;
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') checkDict(); });
    return;
  }

  let ans = false;
  $('q-opts').onclick = e => {
    const b = e.target.closest('.opt');
    if (!b || ans) return;
    ans = true;
    const chosen = +b.dataset.id;
    const ok = chosen === q.ansId;
    b.classList.add(ok ? 'ok' : 'no');
    const rightBtn = $('q-opts').querySelector(`[data-id="${q.ansId}"]`);
    if (!ok && rightBtn) rightBtn.classList.add('ok');
    const rightTxt = (q.opts.find(x => x.id === q.ansId) || {}).txt || '';
    showFeedbackAndNext(ok, rightTxt);
  };
}

function finishQuiz() {
  playSFX('complete');
  const n = QZ.firstTryTotal || 15, sc = QZ.score;
  if (sc / n >= 0.6) {
    curMeta().flags.quiz = true;
    save();
  }
  $('app').innerHTML = `<div class="welcome scr" style="display:flex">
    ${whale('whale-float', 115)}
    <h1>${sc} / ${n}</h1>
    <p>${sc === n ? 'الدرجة النهائية الكاملة يا ' + esc(S.name) + '! 🎉' : 'أتممت الامتحان وصححت الأخطاء بنجاح يا ' + esc(S.name) + '! 👏'}</p>
    <button class="btn or" id="qa">إعادة الامتحان</button>
    <button class="btn ghost" id="qh">الرئيسية</button>
  </div>`;
  $('qa').onclick = () => { QZ = null; render(); };
  $('qh').onclick = () => go('home');
}

/* ---------- Boot ---------- */
view = S.name ? 'home' : 'welcome';
render();
if (S.name) {
  showWhaleSplash();
}
