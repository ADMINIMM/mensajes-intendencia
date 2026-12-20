
"use strict";
/* ============================================================
   sync.js v2.6.0 — Firebase Firestore: perfiles cross-device y
   errores sin cuenta de GitHub.
   - Documento por perfil: id = hash(nombre + PIN), mismos datos
     en cualquier dispositivo que use el mismo nombre y PIN.
   - Pull al activar perfil (gana el más reciente por timestamp);
     push con debounce tras cada cambio local.
   - Errores: se envían solos a la colección «errores» para
     revisión (no requieren cuenta de GitHub).
   - Offline: si el CDN no carga, window.FB queda null y todo es
     no-op; la página sigue funcionando 100% con localStorage.
   ============================================================ */
const FB_API_KEY = "***";
let window_FB = null;
let _fbPullPendiente = false;
let _fbPushTimer = null;
let _fbMerging = false;
let _fbUnlisten = null;

function fbDocId(nombre, pin) {
  let h = 0x811c9dc5;
  const s = String(nombre || "").toLowerCase() + "|" + String(pin || "");
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return "p_" + h.toString(16).padStart(8, "0");
}
function fbSnapshots() {
  const datos = {};
  for (const k of ["im-fav", "im-votos", "im-orden", "im-eliminados", "im-depto-msgs", "im-cambios", "im-errores"]) datos[k] = LS.get(k, null);
  const edits = {};
  if (CRYPTO_OK) {
    for (const k of Object.keys(MEM)) if (k.indexOf("im-edit-") === 0) edits[k.slice(8)] = MEM[k];
  } else {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.indexOf(PREFIJO + "im-edit-") === 0) {
          try { edits[key.slice(PREFIJO.length)] = JSON.parse(localStorage.getItem(key)); } catch {}
        }
      }
    } catch {}
  }
  datos["im-edits"] = edits;
  datos["lista"] = listaPerfiles(); // v3.0.0: sincronizar nombres de perfiles (renombres/adds)
  return datos;
}
function fbLogCambio(tipo, detalle) {
  if (!window_FB) return;
  try {
    window_FB.addDoc(window_FB.collection(window_FB.db, "global_log"), {
      ts: Date.now(), perfil: perfilActivo(), tipo: tipo, detalle: detalle,
    }).catch(() => {});
  } catch {}
}
// v3.0.0: aplica datos remotos (descifra + mergea datos y lista de nombres)
async function fbAplicarRemoto(remoto) {
  if (!remoto) return false;
  const localTs = LS.get("im-sync-ts", 0);
  if ((remoto.actualizado || 0) <= localTs) return false;
  let datos = null;
  if (remoto.datosC) {
    if (!CRYPTO_OK || !KEY_PERFIL) return false;
    try { datos = await descifrar(remoto.datosC); } catch { return false; }
  } else if (remoto.datos) datos = remoto.datos;
  if (!datos) return false;
  _fbMerging = true;
  for (const k of ["im-fav", "im-votos", "im-orden", "im-eliminados", "im-depto-msgs", "im-cambios", "im-errores"]) {
    if (datos[k] !== null && datos[k] !== undefined) LS.set(k, datos[k]);
  }
  for (const id of Object.keys(datos["im-edits"] || {})) LS.set("im-edit-" + id, datos["im-edits"][id]);
  // merge de lista de nombres (union, dedup) -> renombres y adds se propagan
  if (Array.isArray(datos["lista"])) {
    const local = listaPerfiles();
    const union = local.slice();
    for (const n of datos["lista"]) if (!union.includes(n)) union.push(n);
    guardarListaPerfiles(union);
  }
  LS.set("im-sync-ts", remoto.actualizado);
  _fbMerging = false;
  render();
  return true;
}
async function fbPull() {
  if (!window_FB) { _fbPullPendiente = true; return; }
  try {
    const did = window.FB_DOCID;
    if (!did) return;
    const snap = await window_FB.getDoc(window_FB.doc(window_FB.db, "perfiles", did));
    if (!snap.exists()) return;
    if (await fbAplicarRemoto(snap.data())) toast("Perfil sincronizado desde otro dispositivo");
  } catch { /* offline: queda local */ }
}
// v3.0.0: listener en tiempo real del perfil activo
function fbListen() {
  if (!window_FB || !window_FB.onSnapshot) return;
  const did = window.FB_DOCID;
  if (!did) return;
  if (_fbUnlisten) { try { _fbUnlisten(); } catch {} _fbUnlisten = null; }
  try {
    _fbUnlisten = window_FB.onSnapshot(window_FB.doc(window_FB.db, "perfiles", did), (snap) => {
      if (!snap.exists()) return;
      fbAplicarRemoto(snap.data()).then((aplicado) => { if (aplicado) toast("Actualizado en tiempo real"); });
    }, () => {});
  } catch { /* offline */ }
}
function fbProgramarPush() {
  if (!window_FB || _fbMerging) return;
  clearTimeout(_fbPushTimer);
  _fbPushTimer = setTimeout(fbPush, 1500);
}
async function fbPush() {
  if (!window_FB) return;
  try {
    const nombre = perfilActivo();
    const did = window.FB_DOCID;
    if (!did) return;
    const ts = Date.now();
    const snap = fbSnapshots();
    const payload = { nombre: nombre, actualizado: ts };
    if (CRYPTO_OK && KEY_PERFIL) payload.datosC = await cifrar(snap);
    else payload.datos = snap;
    await window_FB.setDoc(window_FB.doc(window_FB.db, "perfiles", did), payload);
    LS.set("im-sync-ts", ts);
  } catch { /* offline: se reintenta en el próximo cambio */ }
}
function fbSyncLista() {
  if (!window_FB) return;
  try {
    const ts = Date.now();
    window_FB.setDoc(window_FB.doc(window_FB.db, "lista", "global"), { nombres: listaPerfiles(), actualizado: ts }).catch(() => {});
    try { localStorage.setItem("lista-ts", String(ts)); } catch {} // evita el eco (no dispara push de perfil)
  } catch {}
}
async function fbPullLista() {
  if (!window_FB) return;
  try {
    const snap = await window_FB.getDoc(window_FB.doc(window_FB.db, "lista", "global"));
    if (!snap.exists()) return;
    const data = snap.data() || {};
    const remoteTs = data.actualizado || 0;
    if (remoteTs <= LS.get("lista-ts", 0)) return; // LWW: solo si el remoto es más nuevo
    guardarListaPerfiles(data.nombres || []); // REPLACE (no union) -> renombres no duplican
    LS.set("lista-ts", remoteTs);
    // Solo refresca el grid si el overlay YA está visible (no lo re-abra tras entrar)
    const _ov = document.getElementById("perfil-overlay");
    if (_ov && !_ov.hidden && typeof mostrarSelectorPerfiles === "function") mostrarSelectorPerfiles();
  } catch {}
}
function fbReportarError(tipo, tramite, desc) {
  if (!window_FB) return;
  try {
    const id = "e_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
    window_FB.setDoc(window_FB.doc(window_FB.db, "errores", id), {
      tipo: tipo || "", tramite: (tramite || "").trim(), desc: (desc || "").trim(),
      ts: Date.now(), perfil: perfilActivo(), ua: String(navigator.userAgent || "").slice(0, 120),
    }).catch(() => {});
  } catch { /* offline */ }
}
(function fbWiring() {
  const _set = LS.set;
  LS.set = function (k, v) { _set(k, v); if (k !== "im-sync-ts") fbProgramarPush(); };
  const _glp = guardarListaPerfiles;
  guardarListaPerfiles = function (l) { _glp(l); fbSyncLista(); };
  const _act = activarPerfil;
  activarPerfil = function (n) { _act(n); fbPull(); fbListen(); fbPullLista(); };
  const _re = registrarError;
  registrarError = function (t, tr, d) { _re(t, tr, d); fbReportarError(t, tr, d); };
  window.addEventListener("beforeunload", () => { if (_fbPushTimer) { clearTimeout(_fbPushTimer); try { fbPush(); } catch {} } });
  (async () => {
    try {
      const appMod = await import("https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js");
      const fsMod = await import("https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js");
      const app = appMod.initializeApp({ apiKey: "***", projectId: "mensajes-intendencia" });
      window_FB = { db: fsMod.getFirestore(app), doc: fsMod.doc, getDoc: fsMod.getDoc, setDoc: fsMod.setDoc, addDoc: fsMod.addDoc, collection: fsMod.collection, onSnapshot: fsMod.onSnapshot };
      fbPullLista(); if (_fbPullPendiente) { _fbPullPendiente = false; fbPull(); fbListen(); }
    } catch { window_FB = null; /* offline: sin sync */ }
  })();
})();
