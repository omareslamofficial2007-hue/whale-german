from pathlib import Path
import json

root = Path('/home/ubuntu/whale-german-offline')
html_path = root / 'www/index.html'
html = html_path.read_text(encoding='utf-8')
style_start = html.index('<style>') + len('<style>')
style_end = html.index('</style>')
script_start = html.index('<script>') + len('<script>')
script_end = html.index('</script>')
style = html[style_start:style_end].strip() + '\n'
script = html[script_start:script_end].strip() + '\n'

data_start = script.index('const BUILTIN_UNITS')
data_end = script.index('const SPEEDS')
data = script[data_start:data_end].rstrip() + '\n'
app = script[:data_start] + script[data_end:]

# Replace the network-powered custom lesson flow with explicit offline import guidance.
start = app.index('async function callGroqChatJSON')
end = app.index('function vAddLesson()', start)
app = app[:start] + r'''/* ---------- Offline custom lesson support ----------
   AI transcription/translation is intentionally not used in the APK. Custom lessons are
   imported from a local JSON backup so the entire app remains usable in Airplane Mode. */
async function autoProcessNewMp3WithGroq(file) {
  toast('الوضع غير المتصل: استورد حصة JSON من زر النسخ الاحتياطي. ملفات الصوت المخصصة تُربط بالحصة بعد الاستيراد.');
}
''' + app[end:]
# Replace the old Groq settings screen with an offline custom lesson screen.
start = app.index('function vAddLesson()')
end = app.index('/* ---------- 5. PROGRESS SCREEN ---------- */', start)
app = app[:start] + r'''function vAddLesson() {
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
''' + app[end:]
# Remove remaining online translation hooks and credentials from runtime.
app = app.replace("  groqKey: '',\n", '')
app = app.replace("  if (!BUILTIN_UNITS[S.unit] && S.groqKey) {\n    const missCount = curLines().filter(x => !x.ar && (x.de || x.en)).length;\n    if (missCount >= 5) {\n      translateMissingArabicInCurrentUnit();\n    }\n  }\n", '')
start = app.find('async function translateMissingArabicInCurrentUnit()')
if start != -1:
    end = app.find('\n/* ----------', start)
    if end == -1:
        end = app.find('\nfunction ', start)
    app = app[:start] + "function translateMissingArabicInCurrentUnit() { toast('الترجمة المخصصة متاحة عبر استيراد JSON فقط في الوضع غير المتصل.'); }\n" + app[end:]
# Replace online TTS block with native Capacitor TTS then Web Speech fallback.
tts_start = app.index('function speakTTS(text, rate) {')
tts_end = app.index('\nconst ICON =', tts_start)
new_tts = r'''async function speakTTS(text, rate) {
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
'''
app = app[:tts_start] + new_tts + app[tts_end:]
# Add native helpers before save and make persistence dual-layer.
marker = "function save() {\n  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}\n}"
replacement = r'''async function haptic(style = 'Light') {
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
}'''
if marker not in app:
    raise SystemExit('save marker not found')
app = app.replace(marker, replacement)
app = app.replace("applyTheme();\nfunction load()", "applyTheme();\nsyncNativeChrome();\nfunction load()")
# Add robust backup helpers before More screen.
backup_helpers = r'''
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
'''
app = app.replace('function vMore() {', backup_helpers + '\nfunction vMore() {', 1)
# Add backup controls in settings.
needle = "    <button class=\"btn ghost\" id=\"rst\" style=\"color:var(--bad);margin-top:10px;font-size:14.5px;padding:9px\">إعادة ضبط التقدّم</button>"
insert = "    <div class=\"card\" style=\"margin-top:10px\"><b style=\"display:block;margin-bottom:8px\">نسخة احتياطية دون إنترنت</b><div class=\"row\" style=\"gap:8px\"><button class=\"btn ghost\" onclick=\"exportBackup()\">📤 تصدير JSON</button><button class=\"btn ghost\" onclick=\"document.getElementById('json-import').click()\">📥 استيراد JSON</button></div><div class=\"note\" style=\"margin-top:8px\">تشمل التقدم، السلسلة، جدول المراجعة، الإعدادات، والحصص المخصصة.</div></div>\n" + needle
if needle not in app:
    raise SystemExit('more needle not found')
app = app.replace(needle, insert, 1)
# Wire the existing hidden JSON input afterMore.
app = app.replace("function afterMore() {\n  let armed = false;", "function afterMore() {\n  const backupInput = $('json-import');\n  if (backupInput) backupInput.onchange = async e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) await importBackupFile(f); };\n  let armed = false;", 1)
# Add haptic to answer feedback and core tap sounds cheaply.
app = app.replace("function playSFX(type) {\n  if (S.sciCfg", "function playSFX(type) {\n  haptic(type === 'wrong' ? 'Heavy' : 'Light');\n  if (S.sciCfg", 1)
(root / 'www/css').mkdir(parents=True, exist_ok=True)
(root / 'www/js').mkdir(parents=True, exist_ok=True)
(root / 'www/data').mkdir(parents=True, exist_ok=True)
(root / 'www/css/app.css').write_text(style + "\n/* Offline native-safe polish */\nhtml, body { padding-top: env(safe-area-inset-top); padding-bottom: env(safe-area-inset-bottom); }\nbutton, input, select { -webkit-tap-highlight-color: transparent; }\nbody { overscroll-behavior-y: none; }\n", encoding='utf-8')
(root / 'www/data/lessons.js').write_text('"use strict";\n' + data, encoding='utf-8')
(root / 'www/js/app.js').write_text('"use strict";\n' + app, encoding='utf-8')
# Keep the original lesson payload out of index.html; the rest is an app shell.
head = html[:html.index('<style>')]
head = head.replace('<link rel="preconnect" href="https://fonts.googleapis.com">\n', '')
head = head.replace('<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">\n', '')
body = html[style_end + len('</style>'):script_start - len('<script>')]
# body includes closing head and input elements; remove old inline script from after script tag.
# Preserve exact body fragment between </style> and <script>, then append module scripts.
new_html = head + '<link rel="stylesheet" href="./css/app.css">\n</head>\n' + body.split('</head>\n', 1)[-1]
# Above fragment begins body markup; normalize any accidental duplicate head.
if '<body>' not in new_html:
    new_html = head + '<link rel="stylesheet" href="./css/app.css">\n</head>\n<body>\n<div id="app"></div>\n<input type="file" id="mp3" accept="audio/*,.mp3" multiple hidden>\n<input type="file" id="txt-lesson-file" accept=".txt,.srt,.lrc,.json,text/plain,application/json,audio/*,.mp3" multiple hidden>\n<input type="file" id="json-import" accept=".txt,.json,text/plain,application/json" hidden>\n'
else:
    # Strip any old trailing script tag if present in body fragment.
    new_html = new_html.split('<script>', 1)[0]
new_html += '<script src="./data/lessons.js"></script>\n<script src="./js/app.js"></script>\n</body>\n</html>\n'
html_path.write_text(new_html, encoding='utf-8')
print('migrated', len(data), 'lesson bytes;', 'index', len(new_html), 'css', len(style), 'app', len(app))
