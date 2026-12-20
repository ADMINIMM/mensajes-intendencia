# Mensajes de trámites · Intendencia de Montevideo

Catálogo de **116 trámites** con mensajes listos para enviar (copiar y pegar como respuesta al vecino).
Página única autocontenida (`Mensajes-Intendencia.html`), funciona offline en el navegador.

- **Repo:** `ADMINIMM/mensajes-intendencia` (público).
- **Pages:** `https://adminimm.github.io/mensajes-intendencia/` (publica `index.html`).
- **Estado:** v4.8.2 — `Mensajes-Intendencia.html` 1462625 B. SHA-256 `ea1120b758531ffb93eefe0a69cb6d80a24622c709cf4e80091be23de261ce23`.
- **Contenido:** 116 mensajes (104 numerados + T1–T12). v4.8.2: cierre puntual (enlace 75–79 verificado, importe viaje común STM → confirmar en Centro STM, «80 años o más», paréntesis msg 18). v4.8.1: parche (DNPC Policía Científica, paréntesis, importes 2026, Res. 4377/26). v4.8.0: edición editorial mayor + «Más información: <URL oficial>» en los 116.
- **Perfiles:** todos borrados (13/12/2026) — la página arranca de cero (sin perfiles).

## Qué tiene (v4.7.0)

- **116 mensajes** estructurados (104 numerados + T1–T12), copiar/pegar como respuesta.
- **Sync online (Firestore)** en tiempo real (onSnapshot) + lista de perfiles compartida (LWW REPLACE). Offline: localStorage.
- **Cifrado AES-GCM** por perfil (clave = contraseña, PBKDF2); sync cifrada.
- **Contraseña libre** (cualquier longitud/caracteres, sin mínimo) reemplaza al PIN numérico.
- **Contraseña en cada carga (v4.7.1):** fuera la auto-entrada de sesión (v3.1.1) — estaba rota: re-entrar sin contraseña mostraba datos por defecto y pisaba los datos reales. Ahora el selector de perfiles siempre pide la contraseña.
- **Icono del perfil:** subir imagen o elegir entre 38 logos predefinidos; color del logo + color de fondo del círculo personalizables (swatches en vivo); avatar por perfil (topbar + grilla).
- **Editor de perfil exige la contraseña actual** para cambiar logo/nombre/contraseña.
- **Eliminar perfil** con advertencia (borra lista, contraseña y datos).
- **Video «Guía rápida»:** `guia-rapida.mp4` en un modal, abierto por el botón «Ver guía rápida» (abajo a la izquierda, también en el menú de perfiles).
- Cambios automáticos por perfil + sección «Errores» (va a `global_log` para revisión).
- Votos, filtros ocultables, hero con métricas, responsive.

## Pendiente

- (ninguno crítico) — sync, errores, reglas, auth (opción B: solo contraseña), icons, video y eliminación de perfiles están hechos.
- **Riesgo aceptado:** Firestore sin autenticación (lectura pública de `perfiles`); el usuario eligió «solo contraseña» (opción B). v4.7.2: `delete` de `perfiles` bloqueado en las reglas (antes abierto). Pendiente mayor: el id de doc es FNV-1a de nombre+contraseña (oráculo offline de contraseñas) — cambiarlo rompería la sync actual.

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
- `mensajes-completos.md` — documento maestro; **regenerado desde la página el 20/12/2026** (116 mensajes, textos exactos, links verificados). La página es la fuente única de verdad.
- `backup/` — copias previas (`Mensajes-Intendencia-pre-edit-2026-12-12.html`, `…-pre-contenido-…`).
- `scratch/` (perfil abyss): `datos.json`, `texts2.json`, `orig_texts.json`, `lote0..4.json`, `reescritos_lote0.json`, `mensajes_usuario.json`.

## Cómo trabajar de nuevo (convención del proyecto)

1. **Backup** antes de editar (`backup/…-pre-<cambio>-fecha.html`).
2. **Reemplazo exacto con `assert` de conteo** (no corromper el single-file).
3. **`node --check`** en los scripts extraídos.
4. **Probar en navegador** (servidor local `python -m http.server <puerto>` + sesión browser nueva; verificar tarjetas, perfiles, toggle, votos).
5. **Changelog** (dentro de la página + `CHANGELOG.md`) y **Registro** (tamaño/SHA) con "qué" y "por qué".
6. **Commit**; el push requiere auth del usuario.

Actualizaciones en `CHANGELOG.md` (la página ya no tiene sección «Changelogs»).
