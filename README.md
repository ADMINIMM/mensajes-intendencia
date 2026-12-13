# Mensajes de trámites · Intendencia de Montevideo

Catálogo de **112 trámites** con mensajes listos para enviar (copiar y pegar como respuesta al vecino).
Página única autocontenida (`Mensajes-Intendencia.html`), funciona offline en el navegador.

- **Repo:** `franco1899/mensajes-intendencia` (público).
- **Pages:** `https://franco1899.github.io/mensajes-intendencia/` (publica `index.html`).
- **Estado:** v2.8.0 — `Mensajes-Intendencia.html` 1.438.003 B, SHA-256 `2c136b408731fb282d9a6b9be5ef81789782eb0540bc8ac3f8efcaa96f002bd3`.
- **Último commit:** v2.5.0 (local, aún sin publicar — pendiente auth). Working tree limpio.

## Qué tiene (v2.8.0)

- **112 mensajes en estilo estructurado** (bloques con títulos contextuales: «Qué necesita:», «Costos:», «Dónde:», «Tenga en cuenta:»…), abren con «Referente a su consulta…» y terminan con «Más información». #95 = versión «mensaje 1» aprobada por el usuario.
- Frase de reserva con la agenda propia en los 74 trámites con turno (3 solo teléfono).
- **Sync online (Firebase Firestore)**: perfiles cross-device (mismo nombre+PIN → mismo doc; pull al activar, push con debounce) y errores que se envían solos para revisión (sin cuenta GitHub). Offline: si no hay internet, todo queda en localStorage.
- **Protección en reposo (v2.7.0)**: datos del perfil cifrados AES-GCM 256 (clave derivada del PIN, PBKDF2), PIN hasheado, sync cifrada en Firestore; localStorage solo guarda ciphertext.
- **Botón de perfil con avatar** en la barra superior (click → pantalla de perfiles, pide PIN del destino).
- **Perfiles** con favoritos/ediciones/votos/cambios independientes + **PIN de 1–8 números**; pantalla de selección tipo streaming (avatar, ✎ editar, «Nuevo perfil», «Listo»), overlay opaco que cubre todo al abrir.
- **Cambios automáticos por perfil**: notificación abajo a la derecha + botón «Cambios» abajo a la izquierda con «Descartar» 1 a 1.
- **Sección «Errores»** (junto a Changelogs): formulario que guarda en el perfil y «Publicar en GitHub» (issue precargado).
- «Guía rápida» en 6 pasos simples; sección Changelogs eliminada de la página (historia en CHANGELOG.md).
- Votos 👍/👎 guardados por perfil; filtros ocultables con píldora; botones/chips grandes; hero con métricas; responsive.

## Pendiente (TODO para la próxima sesión)

1. **Publicar en GitHub (bloqueado por auth).** El push falla con `401 / password authentication not supported`. Falta el token del usuario o el device flow de `gh`. Las versiones v2.3.0 → v2.6.0 están commiteadas local pero **no publicadas** en Pages.
2. ~~Reglas de Firestore~~ **HECHO (12/12/2026):** `firestore.rules` desplegado con Firebase CLI (login de francocaraballo287): list bloqueado en `perfiles` y `errores` (403), create/get/update/delete por id permitidos en `perfiles`, errores solo-create. E2E verificado post-deploy (push/pull/CRUD + limpieza).

Hecho: **(2) sync Firebase** y **(3) errores sin cuenta GitHub** (v2.6.0); **(4)** estilo estructurado «mensaje 1» en los 112 mensajes (v2.5.0).

## Errores / pitfalls encountered (lecciones)

- **Variables de tema:** las reales son `--bg`, `--surface`, `--text`, `--muted`, `--border`, `--accent`. NO existen `--background`, `--card`, `--foreground`, `--muted-foreground` — usarlas deja elementos **transparentes** (el overlay de perfiles se transparentó y se veía la página detrás). Siempre usar las vars reales.
- **localStorage y perfiles:** datos bajo prefijo `p:<perfil>:`; `Object.keys(localStorage)` no los enumera (artifact al medir). Migración de claves viejas (`im-fav`, `im-votos`, `im-edit-*`…) al perfil «yo» en `migrarPerfiles()`.
- **OneDrive pisó archivos:** `VOTES_KEY` desapareció (faltaban 2 líneas) → re-aplicar; verificar antes de culpar al código.
- **Archivo `nul`:** un `2>nul` mal usado en bash creó un archivo `nul` que rompió `git add` ("short read while indexing nul") → `rm -f ./nul`.
- **Push:** GitHub no acepta password auth; requiere token o device flow (`gh auth login`). **Resuelto 12/12/2026** (auth de franco1899 OK, push v2.3.0→v2.6.0 publicado).
- **Firebase CLI login:** los códigos de autorización expiran en minutos; `firebase login` → link → código → `firebase login <código>` todo seguido. `login:ci` no funciona en entornos no interactivos.
- **delegate_task:** un marcador de plantilla sin expandir (`<texto…>`) hace fallar el envío → pasar el texto real.
- **JSON concatñado:** `json.loads` directo falla ("Extra data"); usar regex específica para extraer `globalThis.DATOS`.
- **El HTML original** (`Mensajes-Intendencia-original.html`) NO usa `globalThis.DATOS`: tiene `MESSAGES = [ { id, … texto } ]` → extractor propio por `id:`/template literal (incluye 8 TRANSVERSALES T1,T2,T3,T5,T8,T9,T10,T11).
- **Host Windows headless (browser):** `visibilityState=hidden` → timers throttled a ~1 Hz y el scroll suave NO anima (usar esperas ≥2 s o scrolls instantáneos); clipboard bloqueado en `file://`; el harness prefiende `🐴` al `document.title` (artefacto suyo); el daemon puede morir con `WinError 5` al reiniciar (.port bloqueado) → usar un session name nuevo.
- **Validar antes de probar:** correr `node --check` sobre los `<script>` extraídos (4 scripts) antes del test de navegador.

## Archivos clave

- `Mensajes-Intendencia.html` — objetivo (single-file). `index.html` = copia para Pages.
- `Mensajes-Intendencia-original.html` — referencia v1 (formato `MESSAGES=[…]`).
- `CHANGELOG.md` / `Registro-integridad.txt` — historia + tamaño/SHA (actualizar en cada cambio).
- `mensajes-para-reescribir.md` — extracto de textos (entrada del usuario para reescribir).
- `backup/` — copias previas (`Mensajes-Intendencia-pre-edit-2026-12-12.html`, `…-pre-contenido-…`).
- `scratch/` (perfil abyss): `datos.json`, `texts2.json`, `orig_texts.json`, `lote0..4.json`, `reescritos_lote0.json`, `mensajes_usuario.json`.

## Cómo trabajar de nuevo (convención del proyecto)

1. **Backup** antes de editar (`backup/…-pre-<cambio>-fecha.html`).
2. **Reemplazo exacto con `assert` de conteo** (no corromper el single-file).
3. **`node --check`** en los scripts extraídos.
4. **Probar en navegador** (servidor local `python -m http.server <puerto>` + sesión browser nueva; verificar tarjetas, perfiles, toggle, votos).
5. **Changelog** (dentro de la página + `CHANGELOG.md`) y **Registro** (tamaño/SHA) con "qué" y "por qué".
6. **Commit**; el push requiere auth del usuario.

Actualizaciones visibles en la sección «Changelogs» de la página y en `CHANGELOG.md`.
