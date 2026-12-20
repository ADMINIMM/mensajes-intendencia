"use strict";
/* ============================================================
   app.js v2.0 — Mensajes de Intendencia (rediseño 2026-12-10)
   Archivo único, compatible con file://, sin dependencias.
   Datos exactos extraídos de la v1 (DATOS inyectado antes).
   ============================================================ */

/* ============================ 1. DATOS ============================ */
const DATOS = globalThis.DATOS;
const {
  VIGENCIA, SRC, PRECIOS_2026_09, REGLAS_P0,
  MULTAS_COSTOS, MULTAS_CUADROS, DEPARTAMENTO_MULTA,
  LICAT_DATA, ORDEN_CATEGORIAS, MULTAS_SINONIMOS,
} = DATOS;
const MESSAGES = DATOS.MESSAGES;
const TRANSVERSALES = DATOS.TRANSVERSALES;

// Texto original de archivo (para "Restablecer"): se fija UNA sola vez al cargar.
for (const it of MESSAGES.concat(TRANSVERSALES)) {
  if (it.__original == null) it.__original = it.texto;
}
// FIX v2: el catálogo comparte las MISMAS referencias que MESSAGES/TRANSVERSALES.
// En v1 los transversales se copiaban al crear CATALOGO y las ediciones no se
// reflejaban en las tarjetas ni en Preguntas frecuentes.
for (const t of TRANSVERSALES) {
  t.__transversal = true;
  if (!t.categoria) t.categoria = "Multas";
}
const CATALOGO = MESSAGES.concat(TRANSVERSALES);

/* ============================ 2. ESTADO (localStorage) ============================ */
// Mismas claves que v1: los datos ya guardados en el navegador siguen funcionando.
const ORDEN_KEY = "im-orden";
const ELIM_KEY = "im-eliminados";
const EDIT_KEY = (id) => "im-edit-" + id;
const DEPTO_MSG_KEY = "im-depto-msgs";
const FAV_KEY = "im-fav";
const HIST_KEY = "im-historial";
const COPIADOS_KEY = "im-copiados";
const THEME_KEY = "im-theme";

const PERFIL_LIST_KEY = "im-perfiles";
const PERFIL_ACTIVO_KEY = "im-perfil-activo";
let PREFIJO = "p:yo:";
function perfilActivo() { try { return localStorage.getItem(PERFIL_ACTIVO_KEY) || "yo"; } catch { return "yo"; } }
function listaPerfiles() { try { const v = JSON.parse(localStorage.getItem(PERFIL_LIST_KEY)); return Array.isArray(v) && v.length ? v : ["yo"]; } catch { return ["yo"]; } }
function guardarListaPerfiles(l) { try { localStorage.setItem(PERFIL_LIST_KEY, JSON.stringify(l)); } catch {} }
function aplicarPrefijo() { PREFIJO = "p:" + perfilActivo() + ":"; }
function migrarPerfiles() {
  try {
    if (localStorage.getItem(PERFIL_LIST_KEY)) return;
    localStorage.setItem(PERFIL_LIST_KEY, JSON.stringify(["yo"]));
    localStorage.setItem(PERFIL_ACTIVO_KEY, "yo");
    const bases = ["im-fav", "im-votos", "im-faqs", "im-historial", "im-copiados", "im-orden", "im-depto-msgs", "im-eliminados"];
    for (const b of bases) { const v = localStorage.getItem(b); if (v != null) localStorage.setItem("p:yo:" + b, v); }
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf("im-edit-") === 0) keys.push(k); }
    for (const k of keys) localStorage.setItem("p:yo:" + k, localStorage.getItem(k));
  } catch {}
}
// ---- v2.7.0: cifrado en reposo (AES-GCM 256, clave derivada del PIN con PBKDF2) ----
// localStorage guarda solo ciphertext; los valores claros viven en MEM (memoria)
// mientras el perfil está desbloqueado. Sin crypto.subtle: modo legacy plano.
const CRYPTO_OK = !!(window.crypto && window.crypto.subtle);
const PBKDF2_ITERS = 100000;
let KEY_PERFIL = null; // CryptoKey del perfil activo (null = bloqueado)
let MEM = {};          // caché de trabajo del perfil activo
function b64(buf) { const a = new Uint8Array(buf); let s = ""; for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s); }
function ub64(s) { const bin = atob(s); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return a; }
function randB64(n) { return b64(crypto.getRandomValues(new Uint8Array(n))); }
async function deriveBits(pin, saltB64) {
  const km = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
  return crypto.subtle.deriveBits({ name: "PBKDF2", salt: ub64(saltB64), iterations: PBKDF2_ITERS, hash: "SHA-256" }, km, 256);
}
async function pbkdf2Key(pin, saltB64) {
  const km = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: ub64(saltB64), iterations: PBKDF2_ITERS, hash: "SHA-256" }, km, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function cifrar(val, key) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key || KEY_PERFIL, new TextEncoder().encode(JSON.stringify(val)));
  return { __e: 1, iv: b64(iv), ct: b64(ct) };
}
async function descifrar(env, key) {
  const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: ub64(env.iv) }, key || KEY_PERFIL, ub64(env.ct));
  return JSON.parse(new TextDecoder().decode(pt));
}
// salts determinísticos derivados de nombre+PIN: mismo nombre+PIN en
// cualquier dispositivo → misma clave → sync cross-device posible.
async function salDesbloq(nombre, pin) {
  const enc = new TextEncoder();
  const hVer = await crypto.subtle.digest("SHA-256", enc.encode("ver|" + nombre + "|" + pin));
  const hKey = await crypto.subtle.digest("SHA-256", enc.encode("key|" + nombre + "|" + pin));
  return { s: b64(new Uint8Array(hVer).slice(0, 16)), k: b64(new Uint8Array(hKey).slice(0, 16)) };
}
function esEnv(v) { return !!v && typeof v === "object" && v.__e === 1 && typeof v.ct === "string"; }
async function pinesCrear(nombre, pin) {
  const p = pinesGet();
  const det = await salDesbloq(nombre, pin);
  p[nombre] = { v: b64(await deriveBits(pin, det.s)), s: det.s, k: det.k };
  pinesSetAll(p);
}
let _persistChain = Promise.resolve();
function persistir(key, val) {
  _persistChain = _persistChain.then(async () => {
    try { localStorage.setItem(PREFIJO + key, JSON.stringify(KEY_PERFIL ? await cifrar(val) : val)); } catch {}
  });
}
async function desbloquear(nombre, pin) {
  if (!CRYPTO_OK) return;
  const entry = pinesGet()[nombre];
  if (!entry || !entry.k) return;
  const det = await salDesbloq(nombre, pin);
  let keyVieja = null;
  if (!entry.s || entry.s !== det.s) {
    try { keyVieja = await pbkdf2Key(pin, entry.k); } catch {} // datos cifrados con la clave vieja
  }
  const pref = "p:" + nombre + ":";
  const nuevoMem = {};
  const aReescribir = [];
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (!k || k.indexOf(pref) !== 0) continue;
      const base = k.slice(pref.length);
      let raw; try { raw = JSON.parse(localStorage.getItem(k)); } catch { continue; }
      if (esEnv(raw)) {
        try { nuevoMem[base] = keyVieja ? await descifrar(raw, keyVieja) : await descifrar(raw); }
        catch { continue; }
        aReescribir.push(base);
      } else { nuevoMem[base] = raw; aReescribir.push(base); }
    }
  } catch {}
  const p = pinesGet();
  p[nombre] = { v: b64(await deriveBits(pin, det.s)), s: det.s, k: det.k };
  pinesSetAll(p);
  KEY_PERFIL = await pbkdf2Key(pin, det.k);
  try { if (typeof fbDocId === "function") window.FB_DOCID = fbDocId(nombre, pin); } catch {}
  MEM = nuevoMem;
  for (const base of aReescribir) { try { localStorage.setItem(pref + base, JSON.stringify(await cifrar(nuevoMem[base]))); } catch {} }
}
const LS = {
  get(key, fallback) {
    if (CRYPTO_OK) return (key in MEM) ? MEM[key] : fallback;
    try { const v = JSON.parse(localStorage.getItem(PREFIJO + key)); return v == null ? fallback : v; }
    catch { return fallback; }
  },
  set(key, val) {
    if (CRYPTO_OK) { MEM[key] = val; persistir(key, val); return; }
    try { localStorage.setItem(PREFIJO + key, JSON.stringify(val)); } catch { /* sin storage */ }
  },
  del(key) {
    if (CRYPTO_OK) { delete MEM[key]; _persistChain = _persistChain.then(() => { try { localStorage.removeItem(PREFIJO + key); } catch {} }); return; }
    try { localStorage.removeItem(PREFIJO + key); } catch { /* sin storage */ }
  },
};
// ---- Cambios por perfil + notificaciones ----
function registrarCambio(tipo, detalle, payload) {
  const lista = LS.get("im-cambios", []);
  lista.unshift({ tipo, detalle, payload: payload || null, ts: Date.now() });
  if (lista.length > 200) lista.length = 200; // tope anti-crecimiento
  LS.set("im-cambios", lista);
  fbLogCambio(tipo, detalle); // v2.9.0: log global en la nube
  toast(detalle);
}
function toast(msg) {
  let t = document.getElementById("toast-cambio");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast-cambio";
    t.className = "toast-cambio";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("visible");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("visible"), 2600);
}

// ---- Perfiles (UI) ----
function buildPerfilUI() {
  const btn = document.getElementById("btn-perfil-avatar");
  if (!btn) return;
  const nombre = perfilActivo();
  const av = btn.querySelector(".pab-av");
  const _bg = avatarBgDe(nombre); av.style.background = _bg || avatarColor(nombre);
  const _av = avatarDe(nombre);
  av.innerHTML = "";
  if (_av && _av.indexOf("data:") === 0) { const im = document.createElement("img"); im.src = _av; im.alt = nombre; im.style.width = "100%"; im.style.height = "100%"; im.style.objectFit = "cover"; im.style.borderRadius = "inherit"; av.appendChild(im); }
  else av.textContent = iniciales(nombre);
  btn.querySelector(".pab-nom").textContent = nombre;
  if (btn.dataset.wired !== "1") {
    btn.dataset.wired = "1";
    btn.addEventListener("click", () => mostrarSelectorPerfiles());
  }
}
function exportarPerfil() {
  const keys = {};
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf(PREFIJO) === 0) keys[k] = localStorage.getItem(k); }
  const blob = new Blob([JSON.stringify({ perfil: perfilActivo(), keys }, null, 1)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "perfil-" + perfilActivo() + ".json"; a.click();
  toast("Perfil exportado");
}
function importarPerfil(inp) {
  const f = inp.files && inp.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const data = JSON.parse(r.result);
      if (!data || !data.keys) throw 0;
      // FIX auditoría 20/12: solo teclas del propio perfil (p:*); un respaldo
      // externo no debe poder pisar claves globales (im-perfiles, pines, sesión).
      for (const [k, v] of Object.entries(data.keys)) if (typeof k === "string" && k.indexOf("p:") === 0) localStorage.setItem(k, v);
      if (data.perfil) {
        const lista = listaPerfiles();
        if (!lista.includes(data.perfil)) { lista.push(data.perfil); guardarListaPerfiles(lista); }
        try { localStorage.setItem(PERFIL_ACTIVO_KEY, data.perfil); } catch {}
        aplicarPrefijo();
      }
      buildPerfilUI(); render(); renderCambios(); toast("Perfil importado");
    } catch { toast("Respaldo inválido"); }
  };
  r.readAsText(f);
}
// ---- Panel de cambios (abajo a la izquierda) ----
function wireGuia() {
  const abrirGuia = () => { const o = document.getElementById("perfil-overlay"); if (o) o.hidden = true; const m = document.getElementById("video-modal"); if (m) { m.hidden = false; const v = document.getElementById("guia-video"); if (v) { v.currentTime = 0; v.play().catch(()=>{}); } } };
  const b = document.getElementById("btn-guia"); if (b) b.addEventListener("click", abrirGuia);
  const bg = document.getElementById("perfil-guia"); if (bg) bg.addEventListener("click", abrirGuia);
  const vc = document.getElementById("video-cerrar"); if (vc) vc.addEventListener("click", () => { const m = document.getElementById("video-modal"); if (m) m.hidden = true; const v = document.getElementById("guia-video"); if (v) v.pause(); });
}
function wireCambios() {
  const btn = document.getElementById("btn-cambios");
  const panel = document.getElementById("panel-cambios");
  if (!btn || !panel) return;
  if (btn.dataset.wired !== "1") {
    btn.dataset.wired = "1";
    btn.addEventListener("click", () => { panel.hidden = !panel.hidden; if (!panel.hidden) renderCambios(); });
    const cerrar = document.getElementById("cambios-cerrar");
    if (cerrar) cerrar.addEventListener("click", () => { panel.hidden = true; });
  }
}
function renderCambios() {
  const box = document.getElementById("cambios-list");
  if (!box) return;
  const lista = LS.get("im-cambios", []);
  box.innerHTML = "";
  if (!lista.length) { box.innerHTML = '<p class="cambios-vacio">Sin cambios en este perfil.</p>'; return; }
  lista.forEach((c, idx) => {
    const p = c.payload || {};
    const row = document.createElement("div"); row.className = "cambio-row" + (c.descartado ? " descartado" : "");
    const txt = document.createElement("span"); txt.textContent = c.detalle; row.appendChild(txt);
    const tieneAcciones = !!(p.id || p.nombre || p.ts);
    if (tieneAcciones) {
      const b = document.createElement("button"); b.className = "cambio-descartar"; b.type = "button";
      if (c.descartado) {
        const puedeRec = (c.tipo === "edicion" && p.texto != null) || ["fav", "voto", "elimino", "restaurar", "orden", "depto", "error"].includes(c.tipo);
        if (puedeRec) { b.textContent = "Recuperar"; b.addEventListener("click", () => recuperarCambio(idx)); row.appendChild(b); }
      } else { b.textContent = "Descartar"; b.addEventListener("click", () => descartarCambio(idx)); row.appendChild(b); }
    }
    box.appendChild(row);
  });
}
function aplicarCambio(c, revertir) {
  const p = c.payload || {};
  if (c.tipo === "fav" && p.id) {
    let fl = favoritos();
    fl = fl.includes(p.id) ? fl.filter((x) => x !== p.id) : [p.id, ...fl];
    guardarLista(FAV_KEY, fl); buildChips(); applyFilters();
  } else if (c.tipo === "voto" && p.id) {
    const v = votos();
    if (revertir) { if (p.dir && v[p.id] === p.dir) delete v[p.id]; }
    else if (p.dir) v[p.id] = p.dir;
    LS.set(VOTES_KEY, v); pintarVotos(p.id);
  } else if (c.tipo === "edicion" && p.id != null) {
    const it = CATALOGO.find((x) => String(x.id) === String(p.id));
    if (it) {
      if (revertir) { if (it.__original != null) it.texto = it.__original; LS.del(EDIT_KEY(p.id)); }
      else if (p.texto != null) { it.texto = p.texto; LS.set(EDIT_KEY(p.id), p.texto); }
    }
  } else if (c.tipo === "elimino" && p.id) {
    let el = eliminados();
    if (revertir) el = el.filter((x) => x !== String(p.id));
    else if (!el.includes(String(p.id))) el.unshift(String(p.id));
    guardarLista(ELIM_KEY, el);
  } else if (c.tipo === "restaurar" && p.id) {
    let el = eliminados();
    if (revertir) { if (!el.includes(String(p.id))) el.unshift(String(p.id)); }
    else el = el.filter((x) => x !== String(p.id));
    guardarLista(ELIM_KEY, el);
  } else if (c.tipo === "orden" && p.id) {
    moverTramite(p.id, revertir ? -p.dir : p.dir);
  } else if (c.tipo === "depto" && p.nombre) {
    const mapa = deptoMsgs();
    if (revertir) delete mapa[p.nombre];
    else if (p.texto) mapa[p.nombre] = p.texto;
    else delete mapa[p.nombre];
    guardarDeptoMsgs(mapa);
    renderDepartamentos();
  } else if (c.tipo === "error" && p.ts) {
    let el = LS.get("im-errores", []);
    if (revertir) el = el.filter((e) => e.ts !== p.ts);
    else el.unshift({ tipo: p.tipo, tramite: p.tramite || "", desc: p.desc || "", ts: p.ts });
    LS.set("im-errores", el);
    renderErrores();
  }
}
function descartarCambio(idx) {
  const lista = LS.get("im-cambios", []);
  const c = lista[idx];
  if (!c || c.descartado) return;
  aplicarCambio(c, true);
  c.descartado = true;
  LS.set("im-cambios", lista);
  render(); renderCambios(); toast("Cambio descartado — puede recuperarlo en Cambios");
}
function recuperarCambio(idx) {
  const lista = LS.get("im-cambios", []);
  const c = lista[idx];
  if (!c || !c.descartado) return;
  aplicarCambio(c, false);
  c.descartado = false;
  LS.set("im-cambios", lista);
  render(); renderCambios(); toast("Cambio recuperado");
}
// ---- Errores ----
function erroresCount() { const l = LS.get("im-errores", []); return Array.isArray(l) ? l.length : 0; }
function registrarError(tipo, tramite, desc) {
  const lista = LS.get("im-errores", []);
  const ts = Date.now();
  lista.unshift({ tipo, tramite: (tramite || "").trim(), desc: (desc || "").trim(), ts: ts });
  LS.set("im-errores", lista.slice(0, 100));
  registrarCambio("error", "Error reportado: " + tipo + (tramite ? " (" + tramite + ")" : ""), { tipo, tramite: (tramite || "").trim(), desc: (desc || "").trim(), ts });
  renderErrores(); buildNav();
  toast("Error registrado y enviado a revisión");
}
function borrarError(ts) {
  LS.set("im-errores", LS.get("im-errores", []).filter((e) => e.ts !== ts));
  renderErrores(); buildNav();
}
function publicarErrorGitHub(e) {
  const title = encodeURIComponent("[Error] " + e.tipo + (e.tramite ? " — " + e.tramite : ""));
  const body = encodeURIComponent("Tipo: " + e.tipo + "\nTrámite: " + (e.tramite || "—") + "\n\n" + e.desc + "\n\n(reportado desde la página)");
  window.open("https://github.com/ADMINIMM/mensajes-intendencia/issues/new?title=" + title + "&body=" + body, "_blank");
}
function renderErrores() {
  const box = document.getElementById("errores-list");
  const count = document.getElementById("errores-count");
  if (!box) return;
  const lista = LS.get("im-errores", []);
  if (count) count.textContent = lista.length + (lista.length === 1 ? " error" : " errores");
  box.innerHTML = "";
  if (!lista.length) { box.innerHTML = '<p class="cambios-vacio">No hay errores registrados en este perfil.</p>'; return; }
  for (const e of lista) {
    const row = document.createElement("div"); row.className = "error-row";
    const meta = document.createElement("div"); meta.className = "error-meta";
    const badge = document.createElement("span"); badge.className = "error-badge"; badge.textContent = e.tipo; meta.appendChild(badge);
    if (e.tramite) { const t = document.createElement("span"); t.className = "error-tramite"; t.textContent = e.tramite; meta.appendChild(t); }
    if (e.ts) { const f = document.createElement("span"); f.textContent = new Date(e.ts).toLocaleDateString("es-UY"); meta.appendChild(f); }
    const desc = document.createElement("div"); desc.className = "error-desc"; desc.textContent = e.desc;
    const acts = document.createElement("div"); acts.className = "error-acts";
    const pub = document.createElement("button"); pub.className = "cambio-descartar"; pub.type = "button"; pub.textContent = "Publicar en GitHub";
    pub.addEventListener("click", () => publicarErrorGitHub(e));
    const del = document.createElement("button"); del.className = "cambio-descartar"; del.type = "button"; del.textContent = "Borrar";
    del.addEventListener("click", () => borrarError(e.ts));
    acts.appendChild(pub); acts.appendChild(del);
    row.appendChild(meta); row.appendChild(desc); row.appendChild(acts);
    box.appendChild(row);
  }
}
function wireErrores() {
  const form = document.getElementById("errores-form");
  if (!form || form.dataset.wired === "1") return;
  form.dataset.wired = "1";
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const tipo = document.getElementById("errores-tipo").value;
    const tramite = document.getElementById("errores-tramite").value;
    const desc = document.getElementById("errores-desc").value;
    if (!desc.trim()) { toast("Escriba una descripción"); return; }
    registrarError(tipo, tramite, desc);
    document.getElementById("errores-desc").value = "";
    document.getElementById("errores-tramite").value = "";
  });
}
// ---- Selector de perfiles + PIN ----
function pinesGet() { try { const v = JSON.parse(localStorage.getItem("im-pines")); return v && typeof v === "object" ? v : {}; } catch { return {}; } }
function pinesSetAll(p) { try { localStorage.setItem("im-pines", JSON.stringify(p)); } catch {} }
function pinesSet(nombre, pin) { const p = pinesGet(); p[nombre] = pin; pinesSetAll(p); }
function avatarColor(nombre) { let h = 0; for (let i = 0; i < nombre.length; i++) h = (h * 31 + nombre.charCodeAt(i)) >>> 0; return "hsl(" + (h % 360) + ", 55%, 42%)"; }
function iniciales(nombre) { const p = nombre.trim().split(/\s+/); return (p.length > 1 ? p[0][0] + p[1][0] : nombre.slice(0, 2)).toUpperCase(); }
let _perfilSel = null;
function abrirPerfilModal(titulo, campos, onOk) {
  const modal = document.getElementById("perfil-modal");
  document.getElementById("perfil-modal-title").textContent = titulo;
  const body = document.getElementById("perfil-modal-body");
  body.innerHTML = "";
  const inputs = {};
  for (const c of campos) {
    const lab = document.createElement("label"); lab.className = "field";
    const sp = document.createElement("span"); sp.className = "field-label"; sp.textContent = c.label;
    const inp = document.createElement("input");
    inp.type = c.type || "text";
    if (c.maxlength) inp.maxLength = c.maxlength;
    if (c.inputmode) inp.inputMode = c.inputmode;
    if (c.accept) inp.accept = c.accept;
    inp.placeholder = c.placeholder || ""; inp.value = c.value || "";
    lab.appendChild(sp); lab.appendChild(inp); body.appendChild(lab);
    inputs[c.name] = inp;
  }
  const err = document.createElement("div"); err.className = "perfil-pin-error"; body.appendChild(err);
  modal.hidden = false;
  const ok = document.getElementById("perfil-modal-ok");
  const cancel = document.getElementById("perfil-modal-cancel");
  const close = () => { modal.hidden = true; ok.onclick = null; cancel.onclick = null; };
  cancel.onclick = close;
  ok.onclick = () => { const r = onOk(inputs, err); Promise.resolve(r).then((v) => { if (v !== false) close(); }); };
  const first = body.querySelector("input"); if (first) first.focus();
}
function pedirPIN(nombre, onDone) {
  const tiene = pinesGet()[nombre];
  const titulo = tiene ? ("Contraseña de " + nombre) : ("Creá la contraseña de " + nombre);
  abrirPerfilModal(titulo, [{ name: "pin", label: "Contraseña", type: "password", placeholder: "cualquier contraseña" }], async (inputs, err) => {
    const pin = (inputs.pin.value || "").trim();
    if (!pin) { err.textContent = "Contraseña inválida."; return false; }
    if (!CRYPTO_OK) {
      if (tiene && typeof tiene === "string" && pin !== tiene) { err.textContent = "PIN incorrecto."; return false; }
      if (!tiene || typeof tiene !== "string") pinesSet(nombre, pin);
      onDone(nombre);
      return;
    }
    try {
      if (!tiene) await pinesCrear(nombre, pin);
      else if (typeof tiene === "string") {
        if (pin !== tiene) { err.textContent = "PIN incorrecto."; return false; }
        await pinesCrear(nombre, pin); // upgrade: PIN en claro → hash
      } else {
        const bits = await deriveBits(pin, tiene.s);
        if (b64(bits) !== tiene.v) { err.textContent = "PIN incorrecto."; return false; }
      }
      await desbloquear(nombre, pin);
    } catch { err.textContent = "No se pudo verificar el PIN."; return false; }
    onDone(nombre);
  });
}
function activarPerfil(nombre) {
  try { localStorage.setItem(PERFIL_ACTIVO_KEY, nombre); } catch {}
  aplicarPrefijo(); buildPerfilUI(); render(); renderCambios();
  document.getElementById("perfil-overlay").hidden = true;
  toast("Perfil: " + nombre);
  try { localStorage.setItem("sesion-ts", String(Date.now())); } catch {} // v3.1.1: sesión persistente
}
function nuevoPerfil() {
  abrirPerfilModal("Nuevo perfil", [
    { name: "nombre", label: "Nombre", placeholder: "Ej: franco" },
    { name: "pin", label: "Contraseña", type: "password", placeholder: "cualquier contraseña" }
  ], (inputs, err) => {
    const nombre = (inputs.nombre.value || "").trim();
    const pin = (inputs.pin.value || "").trim();
    if (!nombre) { err.textContent = "Poné un nombre."; return false; }
    if (!pin) { err.textContent = "Contraseña inválida."; return false; }
    const lista = listaPerfiles();
    if (lista.includes(nombre)) { err.textContent = "Ese perfil ya existe."; return false; }
    lista.push(nombre); guardarListaPerfiles(lista);
    (async () => {
      if (CRYPTO_OK) { await pinesCrear(nombre, pin); await desbloquear(nombre, pin); }
      else pinesSet(nombre, pin);
      activarPerfil(nombre);
    })();
  });
}

// v3.1.0: logos predefinidos para el icono del perfil
let PRESET_LOGOS = [
  { id: "star",  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="%23f5b301" d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 21.4l1.4-6.8L2.2 9.9l6.9-.8z"/></svg>' },
  { id: "shield",svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="%232f855a" d="M12 2l8 3v6c0 5-3.4 8.4-8 11-4.6-2.6-8-6-8-11V5z"/></svg>' },
  { id: "bolt",  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="%23d53f8c" d="M13 2L4 14h6l-1 8 9-12h-6z"/></svg>' },
  { id: "car",   svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="%233182ce" d="M5 11l1.5-4.5h11L19 11v6h-2v-2H7v2H5z"/></svg>' },
  { id: "doc",   svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="%23718096" d="M6 2h9l5 5v15H6z"/></svg>' },
  { id: "heart", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="%23e53e3e" d="M12 21s-8-5.3-8-11a4.6 4.6 0 0 1 8-3.2A4.6 4.6 0 0 1 20 10c0 5.7-8 11-8 11z"/></svg>' },
];
const PRESET_LOGOS_EXTRA = [
  { id: "circle", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23e53e3e"><circle cx="12" cy="12" r="9"/></svg>' },
  { id: "square", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23dd6b20"><rect x="4" y="4" width="16" height="16" rx="3"/></svg>' },
  { id: "triangle", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23d69e2e"><path d="M12 3l9 18H3z"/></svg>' },
  { id: "diamond", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2338a169"><path d="M12 2l7 10-7 10-7-10z"/></svg>' },
  { id: "hexagon", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23319795"><path d="M12 2l8 5v10l-8 5-8-5V7z"/></svg>' },
  { id: "pentagon", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%233182ce"><path d="M12 2l9 7-3 11H6L3 9z"/></svg>' },
  { id: "star5", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%235a67d8"><path d="M12 2l2.6 6 6.4.6-4.9 4.5 1.5 6.3L12 16.6 6.4 19.4l1.5-6.3L3 8.6l6.4-.6z"/></svg>' },
  { id: "heart", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23805ad5"><path d="M12 21s-8-5.3-8-11a4.6 4.6 0 0 1 8-3.2A4.6 4.6 0 0 1 20 10c0 5.7-8 11-8 11z"/></svg>' },
  { id: "ring", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23d53f8c"><circle cx="12" cy="12" r="8" fill="none" stroke="%23d53f8c" stroke-width="4"/></svg>' },
  { id: "cross", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23718096"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>' },
  { id: "arrowR", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%232c7a7b"><path d="M4 12h12l-4-4 2-2 6 6-6 6-2-2 4-4z"/></svg>' },
  { id: "bolt", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23c05621"><path d="M13 2L4 14h6l-1 8 9-12h-6z"/></svg>' },
  { id: "drop", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23276749"><path d="M12 2s7 8 7 12a7 7 0 0 1-14 0c0-4 7-12 7-12z"/></svg>' },
  { id: "gear", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%234c51bf"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm9 4l2-1-2-3-2 1a7 7 0 0 0-2-1V5h-4v2a7 7 0 0 0-2 1l-2-1-2 3 2 1a7 7 0 0 0 0 2l-2 1 2 3 2-1a7 7 0 0 0 2 1v2h4v-2a7 7 0 0 0 2-1l2 1 2-3-2-1a7 7 0 0 0 0-2z"/></svg>' },
  { id: "shield", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2397266a"><path d="M12 2l8 3v6c0 5-3.4 8.4-8 11-4.6-2.6-8-6-8-11V5z"/></svg>' },
  { id: "flag", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23e53e3e"><path d="M5 3v18M5 4h12l-3 4 3 4H5"/></svg>' },
  { id: "bell", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%232b6cb0"><path d="M12 3a6 6 0 0 0-6 6v5l-2 3h16l-2-3V9a6 6 0 0 0-6-6z"/></svg>' },
  { id: "key", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2338a169"><path d="M14 3a7 7 0 1 0-4 12.6V19h3v-2h2v-3h1.4A7 7 0 0 0 14 3z"/></svg>' },
  { id: "cloud", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23d69e2e"><path d="M7 18a5 5 0 0 1 0-10 6 6 0 0 1 11-2 4 4 0 0 1 1 8z"/></svg>' },
  { id: "moon", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23805ad5"><path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/></svg>' },
  { id: "sun", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23dd6b20"><circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2" stroke="%23dd6b20" stroke-width="2"/></svg>' },
  { id: "leaf", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23319795"><path d="M4 20C4 10 14 4 20 4c0 10-6 16-16 16z"/></svg>' },
  { id: "flame", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23c53030"><path d="M12 2c3 4 6 6 6 10a6 6 0 0 1-12 0c0-2 1-4 3-5 0 2 1 3 2 3-1-3 0-6 1-8z"/></svg>' },
  { id: "music", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%232f855a"><path d="M9 18V5l10-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/></svg>' },
  { id: "camera", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%232c5282"><path d="M4 8h4l2-3h4l2 3h4v12H4z"/><circle cx="12" cy="14" r="4" fill="%23fff"/></svg>' },
  { id: "cart", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%236b46c1"><path d="M3 4h3l3 12h9l3-8H8"/><circle cx="10" cy="20" r="2"/><circle cx="18" cy="20" r="2"/></svg>' },
  { id: "home", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23b83280"><path d="M3 11l9-8 9 8v10H3z"/></svg>' },
  { id: "briefcase", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23c05621"><path d="M9 6V4h6v2M3 8h18v12H3z"/></svg>' },
  { id: "tag", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23276749"><path d="M3 3h8l10 10-8 8L3 11z"/><circle cx="7" cy="7" r="2" fill="%23fff"/></svg>' },
  { id: "plane", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%231a365d"><path d="M2 12l20-8-6 20-3-9z"/></svg>' },
  { id: "rocket", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23553c9a"><path d="M12 2c4 4 6 9 6 14l-3 3h-6l-3-3c0-5 2-10 6-14z"/></svg>' },
  { id: "anchor", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%239b2c2c"><circle cx="12" cy="5" r="3"/><path d="M12 8v12M5 14a7 7 0 0 0 14 0" fill="none" stroke="%239b2c2c" stroke-width="2"/></svg>' },
];
PRESET_LOGOS.push(...PRESET_LOGOS_EXTRA);
(() => { const seen = new Set(); PRESET_LOGOS = PRESET_LOGOS.filter(l => { if (seen.has(l.id)) return false; seen.add(l.id); return true; }); })();
function logoDataURL(svg) { return "data:image/svg+xml;utf8," + svg; }
function setAvatar(nombre, dataURL) { try { localStorage.setItem("p:" + nombre + ":im-avatar", dataURL); } catch {} }
function avatarDe(nombre) { try { return localStorage.getItem("p:" + nombre + ":im-avatar"); } catch { return null; } }
function setAvatarBg(nombre, color) { try { localStorage.setItem("p:" + nombre + ":im-avatar-bg", color); } catch {} }
function avatarBgDe(nombre) { try { return localStorage.getItem("p:" + nombre + ":im-avatar-bg"); } catch { return null; } }
function colorDeAvatar(dataURL) {
  if (!dataURL) return null;
  const m = dataURL.match(/fill="%23([0-9a-fA-F]{6})"/) || dataURL.match(/fill="#([0-9a-fA-F]{6})"/);
  return m ? "#" + m[1] : null;
}
function makeColorSwatch(value, onchange) {
  const wrap = document.createElement("span"); wrap.style.cssText = "position:relative;display:inline-block;width:52px;height:34px";
  const sw = document.createElement("span"); sw.style.cssText = "position:absolute;inset:0;border-radius:8px;border:1px solid var(--border);background:" + value;
  const inp = document.createElement("input"); inp.type = "color"; inp.value = value; inp.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer";
  inp.addEventListener("input", () => { sw.style.background = inp.value; onchange(inp.value); });
  inp.addEventListener("change", () => { sw.style.background = inp.value; onchange(inp.value); });
  wrap.appendChild(sw); wrap.appendChild(inp); return { wrap, inp, sw };
}

function eliminarPerfil(nombre) {
  if (!confirm("¿Eliminar el perfil \"" + nombre + "\"?\nSe borran sus datos, contraseña y avatar. Esta acción NO se puede deshacer.")) return;
  let lista = listaPerfiles().filter(n => n !== nombre); guardarListaPerfiles(lista);
  const pines = pinesGet(); delete pines[nombre]; pinesSetAll(pines);
  const pref = "p:" + nombre + ":";
  for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.indexOf(pref) === 0) { try { localStorage.removeItem(k); } catch {} } }
  toast("Perfil eliminado");
  if (perfilActivo() === nombre) {
    // FIX auditoría 20/12: la clave real es "im-perfil-activo"; borrar "perfil-activo"
    // dejaba el nombre viejo activo (datos fantasma al recrear el perfil).
    try { localStorage.removeItem(PERFIL_ACTIVO_KEY); } catch {}
    location.reload();
  } else { buildPerfilUI(); mostrarSelectorPerfiles(); }
}
function editarPerfil(nombre) {
  abrirPerfilModal("Editar " + nombre, [
    { name: "actual", label: "Contraseña actual (para confirmar el cambio)", type: "password", placeholder: "contraseña del perfil" },
    { name: "nombre", label: "Nombre", value: nombre },
    { name: "pin", label: "Nueva contraseña (dejar vacío para no cambiar)", type: "password" },
    { name: "icono", label: "Icono del perfil (imagen)", type: "file", accept: "image/*" }
  ], async (inputs, err) => {
    const nuevo = (inputs.nombre.value || "").trim();
    const pin = (inputs.pin.value || "").trim();
    const actual = (inputs.actual.value || "").trim();
    if (!nuevo) { err.textContent = "El nombre no puede quedar vacío."; return false; }
    // v3.1.2: exigir la contraseña actual para poder editar (logo/nombre/contraseña)
    if (!actual) { err.textContent = "Ingresá la contraseña actual para confirmar."; return false; }
    const _tp = pinesGet()[nombre];
    if (_tp) {
      let okPass = false;
      if (typeof _tp === "string") okPass = (actual === _tp);
      else { try { const bits = await deriveBits(actual, _tp.s); okPass = (b64(bits) === _tp.v); } catch {} }
      if (!okPass) { err.textContent = "Contraseña actual incorrecta."; return false; }
    }
    
    if (pin && CRYPTO_OK && !(KEY_PERFIL && perfilActivo() === nombre)) { err.textContent = "Para cambiar el PIN, entrá a ese perfil primero."; return false; }
    const file = inputs.icono && inputs.icono.files && inputs.icono.files[0];
    if (file) {
      try { const dataURL = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); }); setAvatar(nuevo, dataURL); }
      catch { err.textContent = "No se pudo leer la imagen."; return false; }
    }
    const pines = pinesGet();
    let lista = listaPerfiles();
    // FIX auditoría 20/12: renombrar a un nombre ya existente duplicaba el perfil.
    if (nuevo !== nombre && lista.includes(nuevo)) { err.textContent = "Ese nombre ya existe."; return false; }
    const idx = lista.indexOf(nombre);
    if (idx >= 0) lista[idx] = nuevo;
    guardarListaPerfiles(lista);
    if (pines[nombre]) { pines[nuevo] = pines[nombre]; delete pines[nombre]; pinesSetAll(pines); }
    if (nombre !== nuevo) {
      // renombrar: mover los datos del prefijo viejo al nuevo (los envelopes siguen válidos)
      const oldPref = "p:" + nombre + ":"; const newPref = "p:" + nuevo + ":";
      const moves = [];
      for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.indexOf(oldPref) === 0) moves.push(k); }
      for (const k of moves) { try { localStorage.setItem(newPref + k.slice(oldPref.length), localStorage.getItem(k)); localStorage.removeItem(k); } catch {} }
    }
    // FIX auditoría 20/12: cambiar el perfil activo de prefijo ANTES de re-cifrar.
    // Antes: persistir() re-cifraba al prefijo viejo y los datos movidos quedaban
    // cifrados con la clave vieja → al desbloquear con la contraseña nueva no se
    // descifraban y se descartaban en silencio (pérdida de favoritos/votos/ediciones).
    if (perfilActivo() === nombre) { try { localStorage.setItem(PERFIL_ACTIVO_KEY, nuevo); } catch {} aplicarPrefijo(); }
    if (pin) {
      if (CRYPTO_OK) {
        await pinesCrear(nuevo, pin);
        KEY_PERFIL = await pbkdf2Key(pin, pinesGet()[nuevo].k);
        for (const k of Object.keys(MEM)) persistir(k, MEM[k]); // re-cifrar con la clave nueva
      } else pinesSet(nuevo, pin);
    }
    mostrarSelectorPerfiles(); buildPerfilUI();
  });
  // v3.1.1: sección de icono — botón "Cambiar icono" abre picker (4 filas) + color + preview
  const _body = document.getElementById("perfil-modal-body");
  if (_body) {
    const sec = document.createElement("div"); sec.className = "field"; sec.style.marginTop = "6px";
    const cur = avatarDe(nombre);
    const prev = document.createElement("div"); prev.className = "icono-preview";
    const setPrev = (src) => { prev.innerHTML = ""; if (src && src.indexOf("data:") === 0) { const im = document.createElement("img"); im.src = src; prev.appendChild(im); } else { const g = document.createElement("span"); g.className = "glyph"; g.textContent = iniciales(nombre); prev.appendChild(g); } };
    setPrev(cur);
    sec.appendChild(prev);
    const abrir = document.createElement("button"); abrir.type = "button"; abrir.className = "btn-archivo"; abrir.textContent = "Cambiar icono"; abrir.style.marginTop = "10px";
    const grid = document.createElement("div"); grid.className = "icono-grid"; grid.style.display = "none";
    const colorRow = document.createElement("div"); colorRow.className = "icono-color"; colorRow.style.display = "none";
    const colorLbl = document.createElement("span"); colorLbl.textContent = "Color:"; colorRow.appendChild(colorLbl);
    const _cs = makeColorSwatch(colorDeAvatar(avatarDe(nombre)) || "#3182ce", (v) => { const cur = avatarDe(nombre); if (!cur) return; setAvatar(nombre, cur.replace(/fill="(%23|#)[0-9a-fA-F]{3,6}"/g, 'fill="%23' + v.substring(1) + '"')); setPrev(avatarDe(nombre)); });
    const colorInp = _cs.inp;
    const bgLbl = document.createElement("span"); bgLbl.textContent = "Fondo:"; bgLbl.style.marginLeft = "10px";
    const _bs = makeColorSwatch(avatarBgDe(nombre) || "#2d3748", (v) => { setAvatarBg(nombre, v); buildPerfilUI(); if (typeof prev !== "undefined" && prev) prev.style.background = v; });
    const bgInp = _bs.inp;
    const _applyColor = () => { const cur = avatarDe(nombre); if (!cur) return; const newUrl = cur.replace(/fill="(%23|#)[0-9a-fA-F]{3,6}"/g, 'fill="%23' + colorInp.value.substring(1) + '"' ); setAvatar(nombre, newUrl); setPrev(newUrl); };
    colorInp.oninput = _applyColor; colorInp.onchange = _applyColor;
    colorRow.appendChild(_cs.wrap); colorRow.appendChild(bgLbl); colorRow.appendChild(_bs.wrap);
    for (const lg of PRESET_LOGOS) {
      const b = document.createElement("button"); b.type = "button"; b.title = lg.id; b.innerHTML = lg.svg;
      if (cur === logoDataURL(lg.svg)) b.classList.add("sel");
      b.onclick = () => { setAvatar(nombre, logoDataURL(lg.svg)); setPrev(logoDataURL(lg.svg)); if (_cs && _cs.sw) _cs.sw.style.background = colorDeAvatar(logoDataURL(lg.svg)) || _cs.sw.style.background; grid.querySelectorAll("button").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); };
      grid.appendChild(b);
    }
    abrir.onclick = () => { const on = grid.style.display !== "none"; grid.style.display = on ? "none" : "grid"; colorRow.style.display = on ? "none" : "flex"; };
    sec.appendChild(abrir); sec.appendChild(grid); sec.appendChild(colorRow);
    // botón de archivo más prolijo (reemplaza el input feo)
    const fileInp = _body.querySelector('input[type="file"]');
    if (fileInp) { const lbl = document.createElement("label"); lbl.className = "btn-archivo"; lbl.textContent = "Subir imagen"; lbl.style.marginTop = "8px"; lbl.style.display = "inline-block"; fileInp.style.display = "none"; fileInp.parentNode.insertBefore(lbl, fileInp); lbl.appendChild(fileInp); }
    _body.appendChild(sec);
    // botón Eliminar perfil (con advertencia)
    const delBtn = document.createElement("button"); delBtn.type = "button"; delBtn.textContent = "Eliminar perfil";
    delBtn.style.cssText = "margin-top:12px;background:#e53e3e;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-weight:600;cursor:pointer";
    delBtn.onclick = () => { const m = document.getElementById("perfil-modal"); if (m) m.hidden = true; eliminarPerfil(nombre); };
    _body.appendChild(delBtn);
  }
}
function mostrarSelectorPerfiles() {
  const grid = document.getElementById("perfil-grid");
  const overlay = document.getElementById("perfil-overlay");
  const listo = document.getElementById("perfil-listo");
  if (!grid || !overlay) return;
  grid.innerHTML = ""; _perfilSel = null; listo.hidden = true;
  for (const nombre of listaPerfiles()) {
    const item = document.createElement("div");
    item.className = "perfil-item"; item.setAttribute("role", "option");
    const av = document.createElement("div"); av.className = "perfil-avatar"; av.style.background = avatarColor(nombre);
    const _bg = avatarBgDe(nombre); if (_bg) av.style.background = _bg;
    const _av = avatarDe(nombre);
    if (_av && typeof _av === "string" && _av.indexOf("data:") === 0) { const im = document.createElement("img"); im.src = _av; im.alt = nombre; im.style.width = "100%"; im.style.height = "100%"; im.style.objectFit = "cover"; im.style.borderRadius = "inherit"; av.appendChild(im); }
    else av.textContent = iniciales(nombre);
    const edit = document.createElement("button"); edit.className = "perfil-edit"; edit.type = "button"; edit.textContent = "✎"; edit.title = "Editar perfil";
    edit.addEventListener("click", (e) => { e.stopPropagation(); editarPerfil(nombre); });
    av.appendChild(edit);
    const nom = document.createElement("div"); nom.className = "perfil-nombre"; nom.textContent = nombre;
    item.appendChild(av); item.appendChild(nom);
    item.addEventListener("click", () => {
      [...grid.querySelectorAll(".perfil-item")].forEach((x) => x.classList.remove("sel"));
      item.classList.add("sel"); _perfilSel = nombre; listo.hidden = false;
    });
    item.addEventListener("dblclick", () => pedirPIN(nombre, activarPerfil));
    grid.appendChild(item);
  }
  const nuevo = document.createElement("div"); nuevo.className = "perfil-item perfil-nuevo";
  const nav = document.createElement("div"); nav.className = "perfil-avatar"; nav.textContent = "+";
  const nnom = document.createElement("div"); nnom.className = "perfil-nombre"; nnom.textContent = "Nuevo perfil";
  nuevo.appendChild(nav); nuevo.appendChild(nnom);
  nuevo.addEventListener("click", nuevoPerfil);
  grid.appendChild(nuevo);
  listo.onclick = () => { if (_perfilSel) pedirPIN(_perfilSel, activarPerfil); };
  overlay.hidden = false;
}


function leerLista(key) { const v = LS.get(key, []); return Array.isArray(v) ? v.map(String) : []; }
function guardarLista(key, lista) { LS.set(key, lista); }
function ordenUsuario() { return leerLista(ORDEN_KEY); }
function eliminados() { return leerLista(ELIM_KEY); }
function estaEliminado(id) { return eliminados().includes(String(id)); }
function catalogoVisible() { return CATALOGO.filter((m) => !estaEliminado(m.id)); }
function favoritos() { return leerLista(FAV_KEY); }
function historialBusquedas() { const v = LS.get(HIST_KEY, []); return Array.isArray(v) ? v.filter((x) => typeof x === "string") : []; }
function copiados() {
  const v = LS.get(COPIADOS_KEY, []);
  return Array.isArray(v) ? v.filter((x) => x && typeof x === "object" && typeof x.label === "string") : [];
}

/* ============================ 3. TEMA Y MODO LECTURA ============================ */
function aplicarTema(tema) {
  const dark = tema === "dark";
  document.body.classList.toggle("dark", dark);
  const btn = document.getElementById("btn-tema");
  if (btn) {
    btn.textContent = dark ? "☀️" : "🌙";
    btn.setAttribute("aria-pressed", String(dark));
    btn.title = dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro";
  }
  const meta = document.getElementById("meta-theme");
  if (meta) meta.setAttribute("content", dark ? "#0b1220" : "#1d4ed8");
}
function initTema() {
  const guardado = LS.get(THEME_KEY, null);
  const sistema = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  aplicarTema(guardado === "dark" || guardado === "light" ? guardado : sistema);
  const btn = document.getElementById("btn-tema");
  if (btn) btn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    aplicarTema(dark ? "dark" : "light");
    LS.set(THEME_KEY, dark ? "dark" : "light");
  });
}

/* ============================ 4. UTILIDADES DE TEXTO ============================ */
function slugify(text) {
  return String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
// Búsqueda sin acentos ni mayúsculas ("patente al día" matchea "patente al dia").
function norm(text) {
  return String(text ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
// Tolerancia a erratas: distancia de edición (Levenshtein).
function editDistance(a, b) {
  const m = a.length; const n = b.length;
  if (Math.abs(m - n) > 3) return 99;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}
function prefijoComun(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

// render() corre en cada acción; los listeners se enganchan una sola vez.
const _wired = new Set();
function wireOnce(key, fn) { if (_wired.has(key)) return; _wired.add(key); fn(); }

/* ============================ 5. COPIAR (con historial) ============================ */
async function copyText(text, btn, registro) {
  let ok = false;
  try {
    if (navigator.clipboard && window.isSecureContext !== false && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    } else {
      ok = fallbackCopy(text);
    }
  } catch { ok = fallbackCopy(text); }
  if (ok) {
    confirmCopy(btn);
    if (registro) registrarCopiado(registro, text);
  } else {
    // Respaldo final: cuadro con el texto seleccionado para copiar a mano.
    avisoBoton(btn, "Bloqueado: mostrando texto");
    mostrarTextoAlternativo(text);
  }
  return ok;
}

// Modal de último recurso cuando ni el portapapeles ni execCommand funcionan
// (algunos WebView/file:// lo bloquean): texto seleccionable + instrucción.
function mostrarTextoAlternativo(text) {
  const wrap = document.createElement("div");
  wrap.className = "modal-overlay";
  wrap.setAttribute("role", "dialog");
  wrap.setAttribute("aria-modal", "true");
  wrap.setAttribute("aria-label", "Texto para copiar manualmente");
  const box = document.createElement("div");
  box.className = "modal-box";
  const h = document.createElement("p");
  h.className = "modal-title";
  h.textContent = "El navegador bloqueó la copia automática. Selecciona el texto y usa Copiar (Ctrl+C, o mantener presionado en el celular):";
  const ta = document.createElement("textarea");
  ta.className = "edit-area";
  ta.value = text;
  ta.rows = 10;
  ta.readOnly = true;
  const actions = document.createElement("div");
  actions.className = "edit-actions";
  const cerrar = document.createElement("button");
  cerrar.type = "button";
  cerrar.className = "btn-editar";
  cerrar.textContent = "Cerrar";
  cerrar.addEventListener("click", () => wrap.remove());
  actions.appendChild(cerrar);
  box.append(h, ta, actions);
  wrap.appendChild(box);
  document.body.appendChild(wrap);
  ta.focus();
  ta.select();
  wrap.addEventListener("click", (e) => { if (e.target === wrap) wrap.remove(); });
  wrap.addEventListener("keydown", (e) => { if (e.key === "Escape") wrap.remove(); });
}
function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { ok = false; }
  document.body.removeChild(ta);
  return ok;
}
function confirmCopy(btn) {
  const original = btn.textContent;
  btn.textContent = "Copiado";
  btn.classList.add("copiado");
  setTimeout(() => { btn.textContent = original; btn.classList.remove("copiado"); }, 1500);
}
function avisoBoton(btn, texto) {
  const orig = btn.textContent;
  btn.textContent = texto;
  setTimeout(() => { btn.textContent = orig; }, 1600);
}

// Histórico de copiado: últimos 10, clic para volver a copiar.
function registrarCopiado(registro, text) {
  let lista = copiados().filter((x) => String(x.id) !== String(registro.id));
  lista.unshift({ id: String(registro.id), label: registro.label, texto });
  guardarListaSafe(COPIADOS_KEY, lista.slice(0, 10));
  renderHistorial();
}
function guardarListaSafe(key, lista) { LS.set(key, lista); }

/* ============================ 6. FAVORITOS ============================ */
function toggleFavorito(id) {
  let lista = favoritos();
  const s = String(id);
  if (lista.includes(s)) lista = lista.filter((x) => x !== s);
  else lista.unshift(s);
  guardarLista(FAV_KEY, lista);
  const _it = CATALOGO.find((x) => String(x.id) === s);
  registrarCambio("fav", (lista.includes(s) ? "Favorito agregado: " : "Favorito quitado: ") + (_it ? (_it.tramite || _it.titulo) : "#" + s), { id: s });
  buildChips();
  applyFilters();
  // Refresca la estrella de la tarjeta visible.
  const card = document.querySelector(`.card.accordion-item[data-id="${CSS.escape(s)}"]`);
  if (card) pintarEstrella(card, lista.includes(s));
}
function pintarEstrella(card, on) {
  const b = card.querySelector(".btn-fav");
  if (!b) return;
  b.textContent = on ? "★" : "☆";
  b.classList.toggle("fav-on", on);
  b.setAttribute("aria-pressed", String(on));
  b.title = on ? "Quitar de favoritos" : "Guardar en favoritos";
  b.setAttribute("aria-label", b.title);
}

/* ============================ 6b. VOTOS (me gusta / no me gusta) ============================ */
const VOTOS_KEY = "im-votos";
const VOTES_KEY = "im-votos";
function votos() {
  const v = LS.get(VOTES_KEY, {});
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}
function toggleVoto(id, dir) {
  const v = votos();
  const k = String(id);
  if (v[k] === dir) delete v[k]; else v[k] = dir;
  LS.set(VOTOS_KEY, v);
  LS.set(VOTES_KEY, v);
  const _dir = v[k];
  registrarCambio("voto", _dir ? ("Voto " + (_dir === "up" ? "👍" : "👎") + " en #" + k) : "Voto quitado en #" + k, { id: k, dir: _dir });
  pintarVotos(k);
}
function pintarVotos(k) {
  const card = document.querySelector(`.card.accordion-item[data-id="${CSS.escape(k)}"]`);
  if (!card) return;
  const cur = votos()[k];
  const up = card.querySelector(".btn-voto-up");
  const down = card.querySelector(".btn-voto-down");
  if (up) { up.classList.toggle("voto-on", cur === "up"); up.setAttribute("aria-pressed", String(cur === "up")); }
  if (down) { down.classList.toggle("voto-on", cur === "down"); down.setAttribute("aria-pressed", String(cur === "down")); }
}

/* ============================ 7. HISTORIAL DE BÚSQUEDAS ============================ */
function registrarBusqueda(q) {
  const s = String(q || "").trim();
  if (s.length < 3) return;
  let lista = historialBusquedas().filter((x) => x.toLowerCase() !== s.toLowerCase());
  lista.unshift(s);
  guardarLista(HIST_KEY, lista.slice(0, 12));
  renderHistorial();
}
function renderHistorial() {
  const bar = document.getElementById("barra-historial");
  if (!bar) return;
  const buses = historialBusquedas();
  const cops = copiados();
  bar.innerHTML = "";
  if (!buses.length && !cops.length) { bar.hidden = true; return; }
  if (buses.length) {
    const label = document.createElement("span");
    label.className = "mini-bar-label";
    label.textContent = "🕘 Búsquedas recientes";
    bar.appendChild(label);
    for (const q of buses) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = q;
      b.title = "Repetir esta búsqueda";
      b.addEventListener("click", () => {
        const input = document.getElementById("buscador");
        input.value = q;
        applyFilters();
        scrollToTarget(document.getElementById("catalogo"));
      });
      bar.appendChild(b);
    }
  }
  if (cops.length) {
    const label = document.createElement("span");
    label.className = "mini-bar-label";
    label.textContent = "📋 Copiados hace un rato";
    bar.appendChild(label);
    for (const c of cops) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = c.label;
      b.title = "Volver a copiar este mensaje";
      b.addEventListener("click", async () => {
        // Si es un trámite, copia el texto VIGENTE (por si fue editado).
        const it = /^\d+$|^T\d+$/.test(c.id) ? CATALOGO.find((x) => String(x.id) === c.id) : null;
        await copyText(it ? it.texto : c.texto, b, { id: c.id, label: c.label });
      });
      bar.appendChild(b);
    }
  }
  const limpiar = document.createElement("button");
  limpiar.type = "button";
  limpiar.className = "chip";
  limpiar.textContent = "Limpiar historial";
  limpiar.title = "Borrar el historial de este navegador";
  limpiar.addEventListener("click", () => {
    LS.del(HIST_KEY);
    LS.del(COPIADOS_KEY);
    renderHistorial();
  });
  bar.appendChild(limpiar);
  bar.hidden = false;
}

// Scrollea un elemento dejándolo visible bajo la topbar fija y los filtros
// pegajosos. Desplazamiento determinista e instantáneo: no depende de
// animaciones ni de timers, por lo que la llegada está garantizada en
// cualquier dispositivo o contexto (pestañas en segundo plano, WebView
// antiguos, ahorro de batería o de movimiento).
function scrollToTarget(el) {
  if (!el) return;
  const topbar = document.querySelector(".topbar");
  let obstacle = (topbar ? topbar.offsetHeight : 60) + 12;
  if (document.getElementById("catalogo")?.contains(el)) {
    const filtros = document.getElementById("filtros");
    obstacle += (filtros ? filtros.offsetHeight : 0) + 8;
  }
  const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - obstacle);
  const html = document.documentElement;
  const prev = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo({ top: y, behavior: "instant" });
  html.style.scrollBehavior = prev;
}

// Los anclas de navegación (<a href="#seccion">) usan el mismo desplazamiento
// determinista, y dejan el hash actualizado para enlazado profundo.
document.addEventListener("click", (e) => {
  const a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
  if (!a) return;
  const id = decodeURIComponent(a.getAttribute("href").slice(1));
  if (!id) return;
  const target = id === "top" ? document.body : document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  scrollToTarget(target);
  try { history.replaceState(null, "", "#" + id); } catch (err) { /* file:// estricto */ }
});

/* ============================ 9. TARJETAS DEL CATÁLOGO ============================ */
function tagNode(text, className) {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = text;
  return span;
}

function cardNode(item) {
  const title = item.tramite || item.titulo || `Trámite ${item.id}`;
  const el = document.createElement("article");
  el.className = "card accordion-item";
  el.dataset.id = String(item.id);
  if (item.categoria) el.dataset.categoria = item.categoria;
  if (item.codigoMulta) el.dataset.codigo = item.codigoMulta;
  if (item.keywords) el.dataset.keywords = item.keywords.join(" ");

  const header = document.createElement("button");
  header.type = "button";
  header.className = "card-header";
  header.setAttribute("aria-expanded", "false");

  const num = document.createElement("span");
  num.className = "card-num";
  num.textContent = `#${item.id}`;

  const h = document.createElement("span");
  h.className = "card-title";
  h.textContent = title;

  const chevron = document.createElement("span");
  chevron.className = "card-chevron";
  chevron.setAttribute("aria-hidden", "true");

  header.append(num, h, chevron);

  const body = document.createElement("div");
  body.className = "card-body";

  const p = document.createElement("p");
  p.className = "texto";
  p.textContent = item.texto; // verbatim, nunca resumido

  const tags = document.createElement("div");
  tags.className = "card-tags";
  if (item.categoria) tags.appendChild(tagNode(item.categoria, "tag"));
  if (item.codigoMulta) tags.appendChild(tagNode(`Art. ${item.codigoMulta}`, "tag tag-codigo"));

  const foot = document.createElement("div");
  foot.className = "card-foot";
  const a = document.createElement("a");
  a.className = "fuente";
  a.href = item.fuente;
  a.textContent = "Fuente oficial";
  a.target = "_blank";
  a.rel = "noopener";
  foot.appendChild(a);

  const acciones = document.createElement("div");
  acciones.className = "card-acciones";

  // v2: favorito (estrella).
  const btnFav = botonAccion(favoritos().includes(String(item.id)) ? "★" : "☆",
    favoritos().includes(String(item.id)) ? "Quitar de favoritos" : "Guardar en favoritos",
    () => toggleFavorito(item.id), "btn-accion btn-fav");
  btnFav.setAttribute("aria-pressed", String(favoritos().includes(String(item.id))));
  acciones.appendChild(btnFav);

  const votoActual = votos()[String(item.id)];
  const btnUp = botonAccion("👍", "Me gusta: este mensaje sirve", () => toggleVoto(item.id, "up"),
    "btn-accion btn-voto btn-voto-up" + (votoActual === "up" ? " voto-on" : ""));
  btnUp.setAttribute("aria-pressed", String(votoActual === "up"));
  const btnDown = botonAccion("👎", "No me gusta: este mensaje se puede mejorar", () => toggleVoto(item.id, "down"),
    "btn-accion btn-voto btn-voto-down" + (votoActual === "down" ? " voto-on" : ""));
  btnDown.setAttribute("aria-pressed", String(votoActual === "down"));
  acciones.appendChild(btnUp);
  acciones.appendChild(btnDown);

  acciones.appendChild(botonAccion("↑", "Mover arriba", () => { registrarCambio("orden", "Moví " + (item.tramite || "#" + item.id) + " hacia arriba", { id: String(item.id), dir: -1 }); moverTramite(item.id, -1); }, "btn-accion"));
  acciones.appendChild(botonAccion("↓", "Mover abajo", () => { registrarCambio("orden", "Moví " + (item.tramite || "#" + item.id) + " hacia abajo", { id: String(item.id), dir: 1 }); moverTramite(item.id, 1); }, "btn-accion"));

  const btnEditar = document.createElement("button");
  btnEditar.className = "btn-editar";
  btnEditar.type = "button";
  btnEditar.textContent = "Editar";
  btnEditar.addEventListener("click", () => toggleEdit(item, el, p, btnEditar));
  acciones.appendChild(btnEditar);

  const btnRestaurar = document.createElement("button");
  btnRestaurar.className = "btn-editar";
  btnRestaurar.type = "button";
  btnRestaurar.textContent = "Restablecer";
  btnRestaurar.title = "Volver al mensaje original del archivo";
  btnRestaurar.addEventListener("click", () => {
    if (item.__original == null || item.texto === item.__original) { avisoBoton(btnRestaurar, "Sin cambios"); return; }
    if (!confirm("¿Restablecer el mensaje original de «" + title + "\"?\n\nSe descarta la edición guardada en este navegador.")) return;
    restaurarMensaje(item);
    render();
  });
  acciones.appendChild(btnRestaurar);

  const btnEliminar = document.createElement("button");
  btnEliminar.className = "btn-editar btn-eliminar";
  btnEliminar.type = "button";
  btnEliminar.textContent = "Eliminar";
  btnEliminar.title = "Ocultar este trámite del catálogo";
  btnEliminar.addEventListener("click", () => {
    if (!confirm("¿Eliminar «" + title + "\" del catálogo?\n\nPuede recuperarlo con el botón «Eliminados».")) return;
    eliminarTramite(item.id);
    render();
  });
  acciones.appendChild(btnEliminar);

  const btnCopiar = document.createElement("button");
  btnCopiar.className = "btn-copiar";
  btnCopiar.type = "button";
  btnCopiar.textContent = "Copiar";
  btnCopiar.addEventListener("click", () => copyText(item.texto, btnCopiar, { id: item.id, label: `#${item.id} ${title}` }));
  acciones.appendChild(btnCopiar);
  foot.appendChild(acciones);

  body.append(p, tags, foot);
  el.append(header, body);

  header.addEventListener("click", () => {
    toggleCard(el, header);
  });
  return el;
}

// Acordeón: abre la clicada y colapsa las demás.
function toggleCard(el, header) {
  const wasOpen = el.classList.contains("open");
  for (const other of document.querySelectorAll(".card.open")) {
    other.classList.remove("open");
    const oh = other.querySelector(".card-header");
    if (oh) oh.setAttribute("aria-expanded", "false");
  }
  if (!wasOpen) {
    el.classList.add("open");
    header.setAttribute("aria-expanded", "true");
  }
}

function botonAccion(texto, titulo, onClick, clase) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = clase || "btn-accion";
  b.textContent = texto;
  b.title = titulo;
  b.setAttribute("aria-label", titulo);
  b.addEventListener("click", (e) => { e.stopPropagation(); onClick(); });
  return b;
}

/* ---- Acciones por trámite: orden propio, eliminar y restaurar ---- */
function restaurarMensaje(item) {
  if (item.__original != null) item.texto = item.__original;
  LS.del(EDIT_KEY(item.id));
}
function eliminarTramite(id) {
  const l = eliminados();
  if (!l.includes(String(id))) { l.push(String(id)); guardarLista(ELIM_KEY, l); }
  const it = CATALOGO.find((x) => String(x.id) === String(id));
  registrarCambio("elimino", "Eliminé: " + (it ? (it.tramite || it.titulo) : "#" + id), { id: String(id) });
}
function restaurarTramiteEliminado(id) {
  guardarLista(ELIM_KEY, eliminados().filter((x) => x !== String(id)));
  const it = CATALOGO.find((x) => String(x.id) === String(id));
  registrarCambio("restaurar", "Restauré: " + (it ? (it.tramite || it.titulo) : "#" + id), { id: String(id) });
}
function categoriaDeId(id) {
  const it = CATALOGO.find((x) => String(x.id) === String(id));
  return it ? (it.categoria || "General") : "General";
}

// Sube o baja la tarjeta dentro de su categoría, intercambiándola con la vecina.
function moverTramite(id, dir) {
  const orden = ordenActual();
  const cat = categoriaDeId(id);
  const visibles = orden.filter((x) => !estaEliminado(x) && categoriaDeId(x) === cat);
  const pos = visibles.indexOf(String(id));
  if (pos < 0) return;
  const vecino = visibles[pos + dir];
  if (!vecino) return;
  const i = orden.indexOf(String(id));
  const j = orden.indexOf(vecino);
  orden[i] = vecino;
  orden[j] = String(id);
  guardarLista(ORDEN_KEY, orden);
  render();
}

function ordenActual() {
  const cats = [];
  for (const it of CATALOGO) {
    const c = it.categoria || "General";
    if (!cats.includes(c)) cats.push(c);
  }
  const out = [];
  for (const c of cats) {
    const items = CATALOGO.filter((x) => (x.categoria || "General") === c);
    out.push(...ordenarPorCategoria(items, c).map((x) => String(x.id)));
  }
  return out;
}

/* ---- Edición por trámite ---- */
function toggleEdit(item, cardEl, textoP, btn) {
  const abierto = cardEl.classList.toggle("editando");
  if (!abierto) {
    const ta = cardEl.querySelector(".edit-area");
    if (ta && ta.value !== item.texto) {
      if (confirm("El mensaje tiene cambios sin guardar.\n\n¿Desea guardarlos?")) {
        item.texto = ta.value;
        LS.set(EDIT_KEY(item.id), ta.value);
        registrarCambio("edicion", "Edición guardada: " + (item.tramite || item.titulo || "#" + item.id), { id: item.id, texto: item.texto });
      }
    }
    render();
    return;
  }
  btn.textContent = "Cerrar edición";
  const wrap = document.createElement("div");
  wrap.className = "edit-wrap";
  const ta = document.createElement("textarea");
  ta.className = "edit-area";
  ta.value = item.texto;
  ta.rows = Math.min(28, Math.max(8, item.texto.split("\n").length + 2));
  const acciones = document.createElement("div");
  acciones.className = "edit-actions";
  const guardar = document.createElement("button");
  guardar.type = "button"; guardar.className = "edit-btn edit-guardar"; guardar.textContent = "Guardar cambios";
  guardar.addEventListener("click", () => {
    item.texto = ta.value;
    LS.set(EDIT_KEY(item.id), ta.value);
    render();
  });
  const restaurar = document.createElement("button");
  restaurar.type = "button"; restaurar.className = "edit-btn edit-restaurar"; restaurar.textContent = "Restaurar original";
  restaurar.addEventListener("click", () => {
    if (!confirm("¿Restaurar el texto original?\n\nSe descarta lo que escribió en este mensaje.")) return;
    restaurarMensaje(item);
    render();
  });
  acciones.append(guardar, restaurar);
  wrap.append(ta, acciones);
  textoP.replaceWith(wrap);
}

// Aplica las ediciones guardadas antes de renderizar (__original ya está fijado al cargar).
function aplicarEdicionesGuardadas(items) {
  for (const it of items) {
    try {
      const guardado = LS.get(EDIT_KEY(it.id), null);
      if (guardado != null && guardado !== "") it.texto = guardado;
    } catch { /* sin storage */ }
  }
}

/* ============================ 10. FILTROS DEL CATÁLOGO ============================ */
// Vocabulario para sugerencias: palabras normalizadas de títulos, keywords y categorías.
let _vocabCache = null;
function suggestionVocab() {
  if (_vocabCache) return _vocabCache;
  const set = new Set();
  for (const it of MESSAGES.concat(TRANSVERSALES)) {
    const words = norm(`${it.tramite || it.titulo || ""} ${(it.keywords || []).join(" ")} ${it.categoria || ""}`).split(/[^a-z0-9]+/);
    for (const w of words) if (w.length >= 4) set.add(w);
  }
  _vocabCache = [...set];
  return _vocabCache;
}
function suggestCorrection(q) {
  const tokens = q.split(/\s+/).filter(Boolean);
  const fixed = tokens.map((t) => {
    if (suggestionVocab().includes(t)) return t;
    const max = t.length >= 5 ? 2 : 1;
    let best = null;
    let bestD = max + 1;
    for (const w of suggestionVocab()) {
      const d = editDistance(t, w);
      if (d < bestD || (d === bestD && best && w.length > best.length)) { best = w; bestD = d; }
    }
    return bestD <= max ? best : t;
  });
  return fixed.join(" ");
}

// Búsqueda en tres pasadas: prefijo → subcadena → aproximada (erratas).
let CAT_ACTIVA = "";
function applyFilters() {
  const input = document.getElementById("buscador");
  const cat = CAT_ACTIVA;
  const sug = document.getElementById("sugerencia-busqueda");
  if (sug) sug.hidden = true;

  const grid = document.getElementById("grid-tramites");
  const cards = grid ? [...grid.querySelectorAll(".card")] : [];
  for (const card of cards) {
    if (card._hay) continue;
    const titulo = norm(card.querySelector(".card-title")?.textContent ?? "");
    const texto = norm(card.querySelector(".texto")?.textContent ?? "");
    const codigo = norm(card.dataset.codigo ?? "");
    const kw = norm(card.dataset.keywords ?? "");
    card._hay = `${titulo} ${texto} ${codigo} ${kw}`;
    card._words = null;
  }
  const palabrasDe = (card) => card._words || (card._words = [...new Set(card._hay.split(/[^a-z0-9]+/).filter((w) => w.length >= 3))]);
  const escapar = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matchToken = (card, tk, modo) => {
    if (modo === 0) {
      if (/\d/.test(tk)) return card._hay.includes(tk);
      return new RegExp("(^|[^a-z0-9])" + escapar(tk)).test(card._hay);
    }
    if (modo === 1) return card._hay.includes(tk);
    const umbral = tk.length >= 7 ? 3 : tk.length >= 5 ? 2 : 1;
    for (const w of palabrasDe(card)) {
      if (w.startsWith(tk) || (w.length >= 4 && tk.startsWith(w))) return true;
      if (editDistance(tk, w) <= umbral) return true;
    }
    return false;
  };
  const favsSet = new Set(favoritos().map(String));
  const match = (q) => {
    const tokens = q.split(/\s+/).filter(Boolean);
    let modoUsado = 0;
    const evaluar = (modo) => {
      let n = 0;
      for (const card of cards) {
        const okCat = !cat
          ? true
          : cat === "favoritos"
            ? favsSet.has(String(card.dataset.id))
            : card.dataset.categoria === cat;
        const okText = tokens.every((tk) => matchToken(card, tk, modo));
        card._show = okText && okCat;
        if (card._show) n++;
      }
      return n;
    };
    let visibles = evaluar(0);
    if (tokens.length && visibles === 0) { modoUsado = 1; visibles = evaluar(1); }
    if (tokens.length && visibles === 0) { modoUsado = 2; visibles = evaluar(2); }
    for (const card of cards) card.style.display = card._show ? "" : "none";
    if (grid) {
      for (const section of grid.querySelectorAll(".cat-section")) {
        const anyVisible = [...section.querySelectorAll(".card")].some((c) => c.style.display !== "none");
        section.style.display = anyVisible ? "" : "none";
      }
    }
    return { total: visibles, aproximada: modoUsado === 2 };
  };

  const rawQ = norm(input.value.trim());
  let counts = match(rawQ);
  if (rawQ && counts.total > 0 && counts.aproximada && sug) {
    sug.hidden = false;
    sug.replaceChildren(document.createTextNode(`No hay coincidencias exactas para «${input.value.trim()}»: mostrando resultados aproximados.`));
  }
  if (rawQ && counts.total === 0) {
    const corrected = suggestCorrection(rawQ);
    if (corrected !== rawQ) {
      counts = match(corrected);
      if (counts.total > 0 && sug) {
        sug.hidden = false;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sugerencia-btn";
        btn.textContent = `Buscar «${corrected}»`;
        btn.addEventListener("click", () => { input.value = corrected; registrarBusqueda(corrected); applyFilters(); });
        sug.replaceChildren(
          document.createTextNode(`Quizá quiso decir «${corrected}»: mostrando resultados aproximados. `),
          btn
        );
      }
    }
  }

  const empty = counts.total === 0;
  const emptyBox = document.getElementById("sin-resultados");
  emptyBox.hidden = !empty;
  if (empty && cat === "favoritos") {
    emptyBox.textContent = "Todavía no hay favoritos guardados: marque la ☆ de cualquier trámite para agregarlo.";
  } else {
    emptyBox.textContent = "Sin resultados para los filtros aplicados.";
  }
  const limpiar = document.getElementById("btn-limpiar-filtros");
  if (limpiar) limpiar.hidden = !(rawQ || cat);
  const total = catalogoVisible().length;
  const base = `${total} trámites · vigencia ${VIGENCIA}`;
  document.getElementById("contador").textContent =
    (counts.total === total)
      ? base
      : `${counts.total} de ${total} trámites visibles · vigencia ${VIGENCIA}`;
  syncChips(cat);
}

/* ---- Ocultar/mostrar el panel de filtros: scrollear con más espacio ---- */
const OCULTAR_FILTROS_KEY = "im-ocultar-filtros";
function aplicarEstadoFiltros(oculto) {
  const panel = document.getElementById("filtros");
  const btn = document.getElementById("btn-ocultar-filtros");
  const pill = document.getElementById("btn-mostrar-filtros");
  if (panel) panel.hidden = oculto;
  if (pill) pill.hidden = !oculto;
  if (btn) {
    btn.textContent = oculto ? "Mostrar filtros" : "Ocultar filtros";
    btn.setAttribute("aria-pressed", String(oculto));
    btn.title = oculto
      ? "Mostrar el buscador y los filtros"
      : "Ocultar el buscador y los filtros para scrollear con más espacio";
  }
}
function toggleFiltros() {
  const oculto = !LS.get(OCULTAR_FILTROS_KEY, false);
  LS.set(OCULTAR_FILTROS_KEY, oculto);
  aplicarEstadoFiltros(oculto);
}

function wireFilters() {
  let timer = null;
  const buscador = document.getElementById("buscador");
  buscador.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(applyFilters, 90);
  });
  // El historial se registra al confirmar la búsqueda (Enter, pérdida de foco o clic),
  // no mientras se escribe, para no llenarlo con palabras parciales.
  buscador.addEventListener("change", () => registrarBusqueda(buscador.value));
  const limpiar = document.getElementById("btn-limpiar-filtros");
  if (limpiar) limpiar.addEventListener("click", () => {
    buscador.value = "";
    CAT_ACTIVA = "";
    applyFilters();
    buscador.focus();
  });
  buscador.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && buscador.value) { buscador.value = ""; applyFilters(); }
  });
  const btnOcultar = document.getElementById("btn-ocultar-filtros");
  if (btnOcultar) btnOcultar.addEventListener("click", toggleFiltros);
  const pill = document.getElementById("btn-mostrar-filtros");
  if (pill) pill.addEventListener("click", toggleFiltros);
  aplicarEstadoFiltros(LS.get(OCULTAR_FILTROS_KEY, false));
}

/* ---- Chips de categorías ---- */
function buildChips() {
  const wrap = document.getElementById("chips-categorias");
  if (!wrap) return;
  wrap.innerHTML = "";
  const counts = new Map();
  for (const item of catalogoVisible()) {
    const key = item.categoria || "General";
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const makeChip = (label, value, count) => {
    const b = document.createElement("button");
    b.className = "chip";
    b.type = "button";
    b.dataset.categoria = value;
    b.append(document.createTextNode(label));
    if (typeof count === "number") {
      const c = document.createElement("span");
      c.className = "count";
      c.textContent = String(count);
      b.appendChild(c);
    }
    b.addEventListener("click", () => {
      CAT_ACTIVA = CAT_ACTIVA === value ? "" : value;
      applyFilters();
      if (value && value !== "favoritos") {
        scrollToTarget(document.getElementById("sec-" + slugify(value)));
      } else {
        scrollToTarget(document.getElementById("catalogo"));
      }
    });
    return b;
  };
  wrap.appendChild(makeChip("Todas", "", catalogoVisible().length));
  for (const [categoria, count] of [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], "es"))) {
    wrap.appendChild(makeChip(categoria, categoria, count));
  }
  const favCount = favoritos().filter((id) => !estaEliminado(id)).length;
  wrap.appendChild(makeChip("★ Favoritos", "favoritos", favCount));
}
function syncChips(cat) {
  for (const chip of document.querySelectorAll("#chips-categorias .chip")) {
    chip.classList.toggle("active", chip.dataset.categoria === (cat ?? ""));
  }
}

/* ---- Secciones por categoría ---- */
function renderCategorySections(container, items) {
  container.innerHTML = "";
  const groups = new Map();
  for (const item of items) {
    const key = item.categoria || "General";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  for (const [categoria, list] of groups) {
    const ordenada = ordenarPorCategoria(list, categoria);
    const section = document.createElement("section");
    section.className = "cat-section";
    section.id = `sec-${slugify(categoria)}`;
    section.dataset.categoria = categoria;
    const h = document.createElement("h3");
    h.append(document.createTextNode(`${categoria} `));
    const count = document.createElement("span");
    count.className = "count";
    count.textContent = `(${list.length})`;
    h.appendChild(count);
    const grid = document.createElement("div");
    grid.className = "grid accordion";
    grid.append(...ordenada.map(cardNode));
    section.append(h, grid);
    container.appendChild(section);
  }
}

function ordenarPorCategoria(items, categoria) {
  const usuario = ordenUsuario();
  const idxUsuario = new Map(usuario.map((id, i) => [String(id), i]));
  const base = ORDEN_CATEGORIAS[categoria];
  const posBase = base ? new Map(base.map((id, i) => [String(id), i])) : null;
  return items
    .map((item, i) => ({ item, i }))
    .sort((x, y) => {
      const ux = idxUsuario.has(String(x.item.id)) ? idxUsuario.get(String(x.item.id)) : Number.MAX_SAFE_INTEGER;
      const uy = idxUsuario.has(String(y.item.id)) ? idxUsuario.get(String(y.item.id)) : Number.MAX_SAFE_INTEGER;
      if (ux !== uy) return ux - uy;
      if (posBase) {
        const px = posBase.has(String(x.item.id)) ? posBase.get(String(x.item.id)) : base.length + x.i;
        const py = posBase.has(String(y.item.id)) ? posBase.get(String(y.item.id)) : base.length + y.i;
        return px - py;
      }
      return x.i - y.i;
    })
    .map((x) => x.item);
}

// v4.7.2: solo quedan los botones vivos (eliminados y PDF de multas);
// exportar/importar/restaurar-todo se borraron con la sección 11 (sin botones en el HTML).
function wireRespaldos() {
  const btnElim = document.getElementById("btn-eliminados");
  if (btnElim && btnElim.dataset.wired !== "1") {
    btnElim.dataset.wired = "1";
    btnElim.addEventListener("click", () => {
      const panel = document.getElementById("panel-eliminados");
      if (!panel) return;
      panel.hidden = !panel.hidden;
      renderEliminados();
    });
  }
  const btnPdf = document.getElementById("btn-pdf-multas");
  if (btnPdf && btnPdf.dataset.wired !== "1") {
    btnPdf.dataset.wired = "1";
    btnPdf.addEventListener("click", () => copiarPdfMultas(btnPdf));
  }
}

/* ---- Panel de eliminados ---- */
function renderEliminados() {
  const panel = document.getElementById("panel-eliminados");
  const btn = document.getElementById("btn-eliminados");
  if (!panel || !btn) return;
  const lista = eliminados();
  btn.hidden = lista.length === 0;
  btn.textContent = "Eliminados (" + lista.length + ")";
  if (panel.hidden) return;
  panel.innerHTML = "";
  const label = document.createElement("span");
  label.className = "faq-label";
  label.textContent = lista.length
    ? "Trámites eliminados (toque uno para recuperarlo):"
    : "No hay trámites eliminados.";
  panel.appendChild(label);
  const chips = document.createElement("div");
  chips.className = "chips";
  for (const id of lista) {
    const it = CATALOGO.find((x) => String(x.id) === String(id));
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = "#" + id + " " + (it ? (it.tramite || it.titulo) : "(no encontrado)");
    b.addEventListener("click", () => { restaurarTramiteEliminado(id); render(); });
    chips.appendChild(b);
  }
  panel.appendChild(chips);
}

/* ============================ 12. NAVEGACIÓN Y SCROLL ============================ */
function buildNav() {
  const nav = document.getElementById("nav-principal");
  if (!nav) return;
  nav.innerHTML = "";
  const makeLink = (label, href, count) => {
    const a = document.createElement("a");
    a.className = "nav-link";
    a.href = href;
    a.append(document.createTextNode(label));
    if (typeof count === "number") {
      const badge = document.createElement("span");
      badge.className = "count";
      badge.textContent = String(count);
      a.appendChild(badge);
    }
    a.addEventListener("click", () => document.body.classList.remove("nav-open"));
    return a;
  };
  nav.appendChild(makeLink("Guía", "#preguntas"));
  nav.appendChild(makeLink("Catálogo", "#catalogo", CATALOGO.length));
  nav.appendChild(makeLink("Licencias", "#categorias-lic", LICAT_DATA.length));
  nav.appendChild(makeLink("Multas", "#buscador-multas", MULTAS_COSTOS.length));
  nav.appendChild(makeLink("Departamentos", "#departamentos", DEPARTAMENTO_MULTA.departamentos.length));
  nav.appendChild(makeLink("Errores", "#errores", erroresCount()));
  wireActiveObserver();
}

let _navObserver = null;
function wireActiveObserver() {
  const links = [...document.querySelectorAll("#nav-principal .nav-link")];
  const setActive = (hash) => {
    for (const a of links) a.classList.toggle("active", a.getAttribute("href") === hash);
  };
  if (!("IntersectionObserver" in window)) return;
  if (_navObserver) _navObserver.disconnect();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) setActive(`#${entry.target.id}`);
    }
  }, { rootMargin: "-25% 0px -60% 0px" });
  for (const a of links) {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) observer.observe(target);
  }
  _navObserver = observer;
}

function wireNavToggle() {
  const btn = document.getElementById("btn-nav");
  if (!btn) return;
  const setOpen = (open) => {
    document.body.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", String(open));
  };
  btn.addEventListener("click", () => setOpen(!document.body.classList.contains("nav-open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  document.addEventListener("click", (e) => {
    if (!document.body.classList.contains("nav-open")) return;
    const bar = document.querySelector(".topbar");
    if (bar && !bar.contains(e.target)) setOpen(false);
  });
}

function wireBackToTop() {
  const btn = document.getElementById("btn-top");
  const bar = document.getElementById("scroll-progress-bar");
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (bar) bar.style.width = `${pct}%`;
    if (btn) btn.hidden = window.scrollY < 400;
  };
  window.addEventListener("scroll", update, { passive: true });
  if (btn) btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  update();
}

function wireSearchFocus() {
  const input = document.getElementById("buscador");
  if (!input) return;
  const focus = () => {
    const panel = document.getElementById("filtros");
    if (panel && panel.hidden) {
      LS.set(OCULTAR_FILTROS_KEY, false);
      aplicarEstadoFiltros(false);
    }
    scrollToTarget(document.getElementById("catalogo"));
    input.focus();
  };
  const btn = document.getElementById("btn-enfocar-busqueda");
  if (btn) btn.addEventListener("click", focus);
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? "");
    if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault();
      focus();
    }
  });
}

function fillMetrics() {
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  const visibles = catalogoVisible();
  set("metric-tramites", String(visibles.length));
  set("metric-tramites-2", String(visibles.length));
  set("metric-multas", String(MULTAS_COSTOS.length));
  set("metric-licat", String(LICAT_DATA.length));
  set("metric-deptos", String(DEPARTAMENTO_MULTA.departamentos.length));
  set("metric-vigencia", VIGENCIA);
  set("metric-reservas", String(visibles.filter((m) => /agendarReserva|Reserva tu día y hora|Para reservar día y hora/.test(m.texto)).length));
  set("vigencia-footer", VIGENCIA);
}

function wirePortalLink() {
  for (const a of document.querySelectorAll("[data-src-portal]")) a.href = SRC;
}

/* ============================ 13. CATEGORÍAS DE LICENCIAS ============================ */
function licatTexto(d) {
  return [
    `Categoría ${d.code} — ${d.full}`,
    `Edad mínima: ${d.age}.`,
    `Antigüedad requerida: ${d.ant}.`,
    d.desc,
  ].join("\n");
}

function licatCardNode(d) {
  const card = document.createElement("article");
  card.className = "licat-card";
  card.dataset.search = norm(`${d.code} ${d.full} ${d.desc} ${d.age} ${d.ant}`);
  const head = document.createElement("div");
  head.className = "licat-head";
  const name = document.createElement("span");
  name.className = "licat-name";
  name.textContent = d.code;
  const full = document.createElement("span");
  full.className = "licat-full";
  full.textContent = d.full;
  head.append(name, full);
  const chips = document.createElement("div");
  chips.className = "licat-chips";
  const c1 = document.createElement("span"); c1.className = "licat-chip"; c1.textContent = `Edad mínima: ${d.age}`;
  const c2 = document.createElement("span"); c2.className = "licat-chip"; c2.textContent = `Antigüedad: ${d.ant}`;
  chips.append(c1, c2);
  const desc = document.createElement("p");
  desc.className = "licat-desc";
  desc.textContent = d.desc;
  const foot = document.createElement("div");
  foot.className = "licat-foot";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn-copiar";
  btn.textContent = "Copiar categoría";
  btn.addEventListener("click", () => copyText(licatTexto(d), btn, { id: "lic-" + d.code, label: "Licencia " + d.code }));
  foot.append(btn);
  card.append(head, chips, desc, foot);
  return card;
}

function renderLicat() {
  const grid = document.getElementById("licat-grid");
  const input = document.getElementById("licat-search");
  const empty = document.getElementById("licat-empty");
  const count = document.getElementById("licat-count");
  if (!grid) return;
  if (count) count.textContent = LICAT_DATA.length + " categorías";
  const pintar = () => {
    const q = norm(input ? input.value.trim() : "");
    grid.innerHTML = "";
    let visibles = 0;
    for (const d of LICAT_DATA) {
      const node = licatCardNode(d);
      const ok = !q || node.dataset.search.includes(q) ||
        q.split(/\s+/).filter(Boolean).every((tk) =>
          node.dataset.search.includes(tk) ||
          [...node.dataset.search.split(/[^a-z0-9]+/)].some((w) => w.startsWith(tk) || (tk.length >= 4 && editDistance(tk, w) <= 1)));
      if (ok) { grid.append(node); visibles++; }
    }
    if (empty) empty.hidden = visibles > 0;
  };
  if (input) wireOnce("licat-search", () => input.addEventListener("input", () => { renderLicat._pintar(); }));
  renderLicat._pintar = pintar;
  pintar();
}

/* ============================ 14. DEPARTAMENTOS ============================ */
function deptoMsgs() {
  const v = LS.get(DEPTO_MSG_KEY, {});
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}
function guardarDeptoMsgs(mapa) { LS.set(DEPTO_MSG_KEY, mapa); }
function mensajeDepartamento(nombre, contacto) {
  const propio = deptoMsgs()[nombre];
  if (typeof propio === "string" && propio.trim() !== "") return propio;
  const tel = contacto && contacto.trim() !== "" ? contacto : "pendiente de validar";
  return DEPARTAMENTO_MULTA.plantilla.replace("{departamento}", nombre).replace("{contacto}", tel);
}

function renderDepartamentos() {
  const select = document.getElementById("select-departamento");
  const texto = document.getElementById("texto-departamento");
  const btn = document.getElementById("btn-copiar-departamento");
  const btnEditar = document.getElementById("btn-editar-departamento");
  const btnRest = document.getElementById("btn-restaurar-departamento");
  const editor = document.getElementById("depto-editor");
  const area = document.getElementById("depto-area");
  const btnGuardar = document.getElementById("depto-guardar");
  const btnCancelar = document.getElementById("depto-cancelar");
  const count = document.getElementById("count-departamentos");
  if (!select || !texto || !btn) return;
  if (count) count.textContent = String(DEPARTAMENTO_MULTA.departamentos.length);

  if (select.dataset.cargado !== "1") {
    select.dataset.cargado = "1";
    for (const d of DEPARTAMENTO_MULTA.departamentos) {
      const opt = document.createElement("option");
      opt.value = d.nombre;
      opt.textContent = d.nombre;
      select.appendChild(opt);
    }
  }

  const actual = () => DEPARTAMENTO_MULTA.departamentos.find((x) => x.nombre === select.value);
  const cerrarEditor = () => { if (editor) editor.hidden = true; };

  const pintar = () => {
    const d = actual();
    if (!d) {
      texto.hidden = true; texto.textContent = "";
      btn.disabled = true;
      if (btnEditar) btnEditar.disabled = true;
      if (btnRest) btnRest.disabled = true;
      cerrarEditor();
      return;
    }
    texto.textContent = mensajeDepartamento(d.nombre, d.contacto);
    texto.hidden = false;
    btn.disabled = false;
    if (btnEditar) btnEditar.disabled = false;
    if (btnRest) btnRest.disabled = !deptoMsgs()[d.nombre];
  };

  wireOnce("deptos", () => {
    select.addEventListener("change", () => { cerrarEditor(); pintar(); });
    btn.addEventListener("click", () => copyText(texto.textContent, btn, { id: "depto-" + select.value, label: "Multa " + select.value }));

    if (btnEditar) btnEditar.addEventListener("click", () => {
      const d = actual();
      if (!d || !editor || !area) return;
      area.value = mensajeDepartamento(d.nombre, d.contacto);
      editor.hidden = false;
      area.focus();
    });
    if (btnCancelar) btnCancelar.addEventListener("click", () => {
      const d = actual();
      if (area && editor && !editor.hidden && d && area.value !== mensajeDepartamento(d.nombre, d.contacto)) {
        if (!confirm("El mensaje tiene cambios sin guardar.\n\n¿Desea descartarlos?")) return;
      }
      cerrarEditor();
    });
    if (btnGuardar) btnGuardar.addEventListener("click", () => {
      const d = actual();
      if (!d || !area) return;
      const mapa = deptoMsgs();
      mapa[d.nombre] = area.value;
      guardarDeptoMsgs(mapa);
      registrarCambio("depto", "Edité el mensaje de " + d.nombre, { nombre: d.nombre, texto: area.value });
      cerrarEditor();
      pintar();
    });
    if (btnRest) btnRest.addEventListener("click", () => {
      const d = actual();
      if (!d) return;
      if (!confirm("¿Restablecer el mensaje predeterminado de «" + d.nombre + "\"?")) return;
      const mapa = deptoMsgs();
      delete mapa[d.nombre];
      guardarDeptoMsgs(mapa);
      registrarCambio("depto", "Restauré el mensaje predeterminado de " + d.nombre, { nombre: d.nombre, texto: "" });
      cerrarEditor();
      pintar();
    });
  });
  pintar();
}

/* ============================ 15. PDF DE MULTAS (embebido) ============================ */
const PDF_MULTAS = (typeof globalThis.PDF_MULTAS_DATA === "string" && globalThis.PDF_MULTAS_DATA.length > 0)
  ? globalThis.PDF_MULTAS_DATA
  : "Costos de las multas (1).pdf";

async function pdfMultasBlob() {
  if (PDF_MULTAS.slice(0, 5) === "data:") {
    const coma = PDF_MULTAS.indexOf(",");
    const meta = PDF_MULTAS.slice(0, coma);
    const mime = (meta.match(/^data:([^;]+)/) || [null, "application/pdf"])[1];
    const bin = atob(PDF_MULTAS.slice(coma + 1));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }
  const r = await fetch(encodeURI(PDF_MULTAS), { cache: "no-store" });
  if (!r.ok) throw new Error("sin acceso al PDF");
  return await r.blob();
}

function descargarPdfMultas(blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Costos de las multas.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

async function copiarPdfMultas(btn) {
  let blob;
  try {
    blob = await pdfMultasBlob();
  } catch {
    if (PDF_MULTAS.slice(0, 5) !== "data:") {
      const w = window.open(encodeURI(PDF_MULTAS), "_blank");
      avisoBoton(btn, w ? "PDF abierto" : "No se pudo abrir el PDF");
    } else {
      avisoBoton(btn, "No se pudo abrir el PDF");
    }
    return;
  }
  if (navigator.clipboard && typeof window.ClipboardItem === "function") {
    try {
      const copiado = await Promise.race([
        navigator.clipboard.write([new window.ClipboardItem({ "application/pdf": blob })]).then(() => true, () => false),
        new Promise((res) => setTimeout(() => res(false), 1500)),
      ]);
      if (copiado) { avisoBoton(btn, "PDF copiado"); return; }
    } catch { /* seguimos con el respaldo */ }
  }
  const url = URL.createObjectURL(blob);
  const win = window.open(url, "_blank");
  if (win) {
    avisoBoton(btn, "PDF abierto");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } else {
    URL.revokeObjectURL(url);
    descargarPdfMultas(blob);
    avisoBoton(btn, "PDF descargado");
  }
}

/* ============================ 16. BUSCADOR DE MULTAS ============================ */
function puntuarMulta(r, tokens) {
  const codigo = norm(r.codigo);
  const desc = norm(r.desc);
  const cap = norm(r.cap);
  const palabras = new Set((codigo + " " + desc + " " + cap).split(/[^a-z0-9]+/).filter((w) => w.length >= 3));
  const puntuarToken = (tk) => {
    let mejor = 0;
    if (codigo === tk) mejor = 120;
    else if (codigo.startsWith(tk)) mejor = Math.max(mejor, 90 - (codigo.length - tk.length));
    else if (editDistance(tk, codigo) <= (tk.length >= 5 ? 2 : 1)) mejor = Math.max(mejor, 70);
    if (desc.includes(tk)) mejor = Math.max(mejor, 50);
    for (const w of palabras) {
      if (w === tk) mejor = Math.max(mejor, 55);
      else if (w.startsWith(tk) || tk.startsWith(w)) mejor = Math.max(mejor, 42);
      else if (tk.length >= 4 && editDistance(tk, w) <= (tk.length >= 7 ? 3 : 2)) mejor = Math.max(mejor, 30);
      else if (tk.length >= 4 && w.length >= 4 && prefijoComun(tk, w) >= 4) mejor = Math.max(mejor, 25);
    }
    if (cap.includes(tk)) mejor = Math.max(mejor, 10);
    return mejor;
  };
  let total = 0;
  for (const tk of tokens) {
    const mejor = Math.max(...String(tk).split("|").filter(Boolean).map(puntuarToken));
    if (mejor === 0) return -1;
    total += mejor;
  }
  return total - Math.min(10, Math.floor(desc.length / 40));
}

function valorMultaTexto(r) {
  if (r.valorTexto) return r.valorTexto;
  return r.valor + " UR" + (r.nota ? " " + r.nota : "");
}

function renderCuadrosMultas() {
  const box = document.getElementById("multas-cuadros");
  if (!box || typeof MULTAS_CUADROS === "undefined") return;
  box.innerHTML = "";
  const tabla = (cabeceras, filas) => {
    const wrap = document.createElement("div");
    wrap.className = "tabla-scroll";
    const t = document.createElement("table");
    const th = document.createElement("thead");
    const trh = document.createElement("tr");
    for (const h of cabeceras) { const c = document.createElement("th"); c.scope = "col"; c.textContent = h; trh.appendChild(c); }
    th.appendChild(trh);
    const tb = document.createElement("tbody");
    for (const f of filas) {
      const tr = document.createElement("tr");
      f.forEach((v, i) => { const c = document.createElement(i === 0 ? "th" : "td"); if (i === 0) c.scope = "row"; c.textContent = v; tr.appendChild(c); });
      tb.appendChild(tr);
    }
    t.append(th, tb);
    wrap.appendChild(t);
    return wrap;
  };
  const bloque = (titulo, nodos, textoCopiar) => {
    const det = document.createElement("details");
    det.className = "cuadro-ref";
    const sum = document.createElement("summary");
    sum.textContent = titulo;
    const cuerpo = document.createElement("div");
    cuerpo.className = "cuadro-cuerpo";
    cuerpo.append(...nodos);
    const foot = document.createElement("div");
    foot.className = "licat-foot";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-copiar";
    btn.textContent = "Copiar cuadro";
    btn.addEventListener("click", () => copyText(textoCopiar, btn, { id: "cuadro-" + titulo.slice(0, 20), label: "Cuadro: " + titulo.slice(0, 40) }));
    foot.appendChild(btn);
    cuerpo.appendChild(foot);
    det.append(sum, cuerpo);
    box.appendChild(det);
  };
  const v = MULTAS_CUADROS.velocidad;
  const nota1 = document.createElement("p");
  nota1.className = "cuadro-nota";
  nota1.textContent = "Graduación de la multa por exceso de velocidad (Cuadro 1). La segunda tabla indica, según la velocidad máxima de la vía, hasta qué velocidad se aplica cada franja.";
  bloque(
    v.titulo,
    [
      nota1,
      tabla(["Código", "Exceso sobre el límite", "Valor"], v.graduacion.map((g) => [g.codigo, g.exceso, g.ur + " UR"])),
      tabla(["Velocidad máxima", "13.3.A", "13.3.B", "13.3.C", "13.3.D"], v.limites.map((l) => [l.max, l.a, l.b, l.c, l.d])),
    ],
    v.titulo + " (Resolución 68/2022)\n" +
      v.graduacion.map((g) => `${g.codigo}: ${g.exceso} — ${g.ur} UR`).join("\n") + "\n\n" +
      v.limites.map((l) => `Si la velocidad máxima es ${l.max}: 13.3.A ${l.a}; 13.3.B ${l.b}; 13.3.C ${l.c}; 13.3.D ${l.d}`).join("\n")
  );
  const a = MULTAS_CUADROS.alcohol;
  const nota2 = document.createElement("p");
  nota2.className = "cuadro-nota";
  nota2.textContent = "Plazos de suspensión de la licencia (PUNC), en meses, sin perjuicio del valor de la multa 4.2.1. Concentración de alcohol en sangre o equivalente en espirometría, en gramos por litro. Los plazos se extienden hasta el pago total de la multa o la cancelación del convenio.";
  const nota3 = document.createElement("p");
  nota3.className = "cuadro-nota";
  nota3.textContent = `Segunda reincidencia: ${a.segundaReincidencia} meses. Conducción bajo efectos de drogas o rehusarse al examen: ${a.drogas.primera} meses la primera vez, ${a.drogas.reincidencia} meses la reincidencia y ${a.drogas.segundaReincidencia} meses la segunda reincidencia.`;
  bloque(
    a.titulo,
    [
      nota2,
      tabla(["Más de (g/l)", "Hasta (g/l)", "1ª vez (meses)", "Reincidencia (meses)"], a.filas.map((f) => [f.desde, f.hasta, f.primera, f.reincidencia])),
      nota3,
    ],
    a.titulo + " (Resolución 68/2022)\n" +
      a.filas.map((f) => `Alcohol ${f.desde}${f.hasta !== "—" ? " a " + f.hasta : ""} g/l: ${f.primera} meses la primera vez, ${f.reincidencia} meses la reincidencia`).join("\n") +
      `\nSegunda reincidencia: ${a.segundaReincidencia} meses.\nDrogas o rehusarse al examen: ${a.drogas.primera} meses la primera vez, ${a.drogas.reincidencia} meses la reincidencia, ${a.drogas.segundaReincidencia} meses la segunda reincidencia.`
  );
}

function initBuscadorMultas() {
  const input = document.getElementById("buscador-multas-input");
  const sugBox = document.getElementById("multas-sugerencias");
  const resBox = document.getElementById("multas-resultados");
  const vacio = document.getElementById("multas-sin-resultados");
  const contador = document.getElementById("multas-costos-count");
  if (!input || !resBox) return;
  if (contador) contador.textContent = String(MULTAS_COSTOS.length) + " artículos";
  renderCuadrosMultas();

  const filaNode = (r, resaltar) => {
    const row = document.createElement("div");
    row.className = "multa-item" + (resaltar ? " multa-destacada" : "");
    const cod = document.createElement("span");
    cod.className = "multa-cod";
    cod.textContent = "Art. " + r.codigo;
    const cuerpo = document.createElement("div");
    cuerpo.className = "multa-cuerpo";
    const cap = document.createElement("span");
    cap.className = "multa-cap";
    cap.textContent = r.cap;
    const desc = document.createElement("p");
    desc.className = "multa-desc";
    desc.textContent = r.desc;
    cuerpo.append(cap, desc);
    const valor = document.createElement("span");
    valor.className = "multa-valor";
    valor.textContent = valorMultaTexto(r);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-copiar";
    btn.textContent = "Copiar";
    btn.addEventListener("click", () => copyText(
      "Multa Art. " + r.codigo + " (" + r.cap + "): " + r.desc + " — " + valorMultaTexto(r) + " (Resolución 68/2022).",
      btn, { id: "multa-" + r.codigo, label: "Multa " + r.codigo }));
    row.append(cod, cuerpo, valor, btn);
    return row;
  };

  const buscar = () => {
    const q = norm(input.value.trim());
    sugBox.innerHTML = "";
    sugBox.hidden = true;
    resBox.innerHTML = "";
    if (q.length < 2) { vacio.hidden = true; return; }
    const tokens = q.split(/\s+/).filter(Boolean).map((t) => MULTAS_SINONIMOS[t] ? t + "|" + MULTAS_SINONIMOS[t] : t);
    const scored = MULTAS_COSTOS
      .map((r) => ({ r, s: puntuarMulta(r, tokens) }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => b.s - a.s || norm(a.r.codigo).localeCompare(norm(b.r.codigo)));
    if (scored.length === 0) { vacio.hidden = false; return; }
    vacio.hidden = true;
    resBox.append(...scored.slice(0, 25).map((x) => filaNode(x.r, x === scored[0])));
    const sugeridas = scored.slice(0, 8);
    if (sugeridas.length > 1) {
      sugBox.hidden = false;
      const label = document.createElement("span");
      label.className = "multas-sug-label";
      label.textContent = "Sugerencias:";
      sugBox.append(label);
      for (const { r } of sugeridas) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "multa-sug";
        b.textContent = "Art. " + r.codigo + " — " + (r.desc.length > 60 ? r.desc.slice(0, 60) + "…" : r.desc);
        b.addEventListener("click", () => {
          input.value = r.codigo;
          buscar();
          resBox.querySelector(".multa-item")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
        sugBox.append(b);
      }
    }
  };
  input.addEventListener("input", buscar);
}

function render() {
  if (!Array.isArray(MESSAGES) || MESSAGES.length === 0) throw new Error("MESSAGES is empty");
  // Se recuerda cuál tarjeta estaba abierta para no cerrarla al repintar.
  const abiertaId = document.querySelector(".card.accordion-item.open")?.dataset.id ?? null;
  aplicarEdicionesGuardadas(MESSAGES);
  aplicarEdicionesGuardadas(TRANSVERSALES);
  const visibles = catalogoVisible();
  document.getElementById("contador").textContent = `${visibles.length} trámites · vigencia ${VIGENCIA}`;
  renderCategorySections(document.getElementById("grid-tramites"), visibles);
  renderEliminados();
  buildNav();
  buildChips();
  fillMetrics();
  renderLicat();
  renderDepartamentos();
  wirePortalLink();
  wireOnce("nav", wireNavToggle);
  wireOnce("top", wireBackToTop);
  wireOnce("focus", wireSearchFocus);
  wireOnce("filters", wireFilters);
  wireOnce("multas", initBuscadorMultas);
  wireRespaldos();
  applyFilters();
  if (abiertaId != null) abrirTarjeta(abiertaId, { scroll: false, conservarFiltros: true });
}

// Abre una tarjeta por id (limpia filtros si estaba oculta, salvo conservarFiltros).
function abrirTarjeta(id, opciones) {
  const opts = opciones || {};
  const el = document.querySelector(`.card.accordion-item[data-id="${CSS.escape(String(id))}"]`);
  if (!el) return false;
  if (el.style.display === "none" && !opts.conservarFiltros) {
    const b = document.getElementById("buscador");
    if (b) b.value = "";
    CAT_ACTIVA = "";
    applyFilters();
  }
  for (const other of document.querySelectorAll(".card.open")) {
    other.classList.remove("open");
    other.querySelector(".card-header")?.setAttribute("aria-expanded", "false");
  }
  el.classList.add("open");
  el.querySelector(".card-header")?.setAttribute("aria-expanded", "true");
  if (opts.scroll !== false) scrollToTarget(el);
  return true;
}
globalThis.abrirTarjeta = abrirTarjeta;

// Enlace directo: index.html#t-82 abre la tarjeta #82.
function abrirDesdeHash() {
  const m = location.hash.match(/^#t-(.+)$/);
  if (m) abrirTarjeta(decodeURIComponent(m[1]));
}

/* ============================ 19. INIT ============================ */
// Lo invoca el script de arranque al final del documento (v4.7.2).
function initApp() {
  migrarPerfiles(); aplicarPrefijo(); buildPerfilUI(); wireCambios(); wireErrores(); wireGuia();
  initTema();
  render();
  renderErrores();
  renderHistorial();
  abrirDesdeHash();
  window.addEventListener("hashchange", abrirDesdeHash);
  // FIX auditoría 20/12: fuera la auto-entrada de sesión (v3.1.1). Re-entrar sin
  // contraseña dejaba MEM/KEY_PERFIL vacíos: la página mostraba datos por defecto
  // y cualquier cambio pisaba en claro los datos cifrados reales del perfil.
  // Entrar siempre pide la contraseña (PBKDF2/AES-GCM no se puede re-derivar sin ella).
  mostrarSelectorPerfiles();
}