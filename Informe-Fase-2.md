# INFORME — FASE 2: Evolución y ampliación de Mensajes de Intendencia

Versión estable de referencia (intocable): `Mensajes-Intendencia.html` (SHA-256 `5DF1A7839FD3FF641184D3F85CF23FE7D1E577F10C93F650F0FCE2784C5A539F`).
Respaldo original conservado: `Mensajes-Intendencia-original.html` (SHA-256 `68B8832A31C90A49E27185612387CB82B80CF31C892675BEE8BAE9515F089EC2`).
Copia de seguridad: `Mensajes-Intendencia-copia-de-seguridad.html` (hash idéntico al final).
Copia de desarrollo creada para esta fase: `Mensajes-Intendencia-dev.html` (hash idéntico al final). No se modificó la versión estable ni el respaldo.

---

## 1. Estado actual del producto

- **Archivo único HTML** (file:// compatible), ~6940 líneas, 5 bloques `<script>`, 6 `<section>` y ~71 ids. Sin servidor, sin dependencias externas; funciona offline.
- **Datos**: catálogo de trámites (`CATALOGO = MESSAGES + TRANSVERSALES`, campos `id, tramite/titulo, categoria, codigoMulta, estado (ok/pendiente), texto verbatim, fuente (URL oficial), keywords`) + transversales; precios con constants `PRECIOS_2026_09`; vigencia `VIGENCIA` 09/2026; reglas `REGLAS_P0`; URL base `SRC`; plantilla por departamento `DEPARTAMENTO_MULTA`; costos de multas `MULTAS_COSTOS` (Resolución 68/2022) + cuadros `MULTAS_CUADROS` (velocidad/alcohol/drogas); categorías de licencias `LICAT_DATA` (Manual 2025).
- **Persistencia**: todo en localStorage del navegador bajo namespace `im-*`: `im-orden` (orden propio), `im-eliminados`, `im-edit-{id}` (ediciones por trámite), `im-depto-msgs` (mensajes por departamento), `im-faqs` (preguntas guardadas, máx. 60). Respaldo JSON export/import con globals `__faqExport/__faqImport/__faqReset`. PDF de multas embebido como data URI base64 en la versión portable.
- **Buscadores (tres engines difusos)**: catálogo (`norm` + `editDistance` + `suggestionVocab` + `suggestCorrection`), multas (`puntuarMulta` + `prefijoComun` + sinónimos + sugerencias mientras se escribe), FAQ pregunta→trámite (`faqIndex/faqPuntuar` con edad/intención/multaQ y hard filters), licencias (`dataset.search` substring + `editDistance`).
- **Funciones ya existentes (no duplicar)**: preguntas guardadas (FAQ, tipo favoritos de preguntas), orden/reorden por categoría (`ORDEN_KEY`), panel de eliminados + restaurar, edición/restauración por trámite, respaldo JSON export/import, deep-link por hash (`#t-id` abre tarjeta), botones "Copiar" con fallback al portapapeles/ventana/descarga, modo lectura, menú nav, progreso de scroll, volver arriba, chips de categorías, sugerencias/auto-correction en el buscador del catálogo, ejemplos de preguntas en chips, atajo FAQ→buscador de multas (`faqAtajoMultas`), mensajes por departamento editables, PDF de multas copia/descarga/abrir.
- **Atajos de teclado ya existentes**: `/` o Ctrl/Cmd+K enfoca el buscador del catálogo; Escape cierra el menú y limpia el buscador; botón "Buscar un trámite" (`btn-enfocar-busqueda`).

---

## 2. Oportunidades de mejora

El producto es un **catálogo de mensajes** con búsqueda difusa y persistencia local, pero no es una **herramienta de trabajo integral**. Las oportunidades reales son: reducir el tiempo por tarea (favoritos/accesos rápidos), ampliar la inteligencia de los buscadores sin tocar su lógica núcleo, ofrecer contexto adicional (trámites relacionados, checklists de requisitos), verificar la vigencia/integridad de los datos, ypersonalizar la experiencia por perfil de usuario. Todo debe mantener compatibilidad con file:// y localStorage; no se inventa información administrative nueva (solo se reusa/refina datos con fuente verificable ya embedded).

---

## 3. Funcionalidades nuevas propuestas (clasificación)

### IMPRESINDIBLES (mejora importante)
1. **Sistema de favoritos de trámites y mensajes** (`im-fav`, distinto de `im-faqs` guardadas de preguntas).
   - Problema: el funcionario repite los mismos trámites/mensajes cada día; no hay bookmarking dedicado.
   - Funcionamiento: barra de "Favoritos" arriba del catálogo; persiste en localStorage; pin/unpin por tarjeta; quick access panel reordena por frecuencia usada.
   - Implementación: nuevo namespace `im-fav` (array de ids), UI additive (no toca render/filters), botón "Guardar favorito" en cada `cardNode`, panel pintado por `render()`. compatible con respaldo JSON export/import.
   - Evaluación: alto valor diario; baja complejidad técnica; bajo mantenimiento; riesgo bajo (additivo, no altera core).

2. **Accesos rápidos personalizables** (dashboard de tarjetas pinadas por perfil).
   - Problema: el nav actual solo enlaza secciones; no hay shortcuts por usuario.
   - Funcionamiento: grid de "Accesos rápidos" configurable (pinned cards + favoritos), persiste `im-quick`.
   - Implementación: nuevo namespace, UI additive en hero/topnav, reordena por frecuencia.
   - Evaluación: alto valor; baja complejidad; bajo mantenimiento; riesgo bajo.

### MUY RECOMENDABLES (mejora considerable)
3. **Buscador más inteligente y tolerante a errores** (enhancement de los tres engines existentes, no reemplazo).
   - Problema: coincidencias débiles o tokens cortos que no matchean por substring; falta expansión de sinónimos cross-engine.
   - Funcionamiento: mejora de scoring (pesar `aciertosFuertes`/`enTitulo` ya existentes), ampliación de sinónimos en catálogo+multas+FAQ, tolerancia `editDistance` con umbral adaptativo por longitud de token, sugerencias mientras se escribe ya existen → extendirlas.
   - Implementación: refinación de `faqPuntuar`/`puntuarMulta`/`applyFilters` sin tocar hard filters; no reemplaza la lógica núcleo.
   - Evaluación: alto valor; complejidad media (tocca scoring core); mantenimiento medio; riesgo medio (regresión de rankings existentes).

4. **Atajos de teclado amplificados** (extensión del sistema existente `/`, Ctrl+K, Escape).
   - Problema: acciones frecuentes (copiar, editar, abrir tarjeta) no tienen hotkeys.
   - Funcionamiento: Ctrl+E edita la tarjeta abierta; Ctrl+C copia el texto abierto; ArrowUp/Down navega entre tarjetas abiertas; mantiene `/` y Ctrl+K ya existentes.
   - Implementación: ampliar `document.addEventListener("keydown")` con nuevas keys, sin romper Escape/nav/menu ya wired.
   - Evaluación: alto valor para teclado-heavy users; baja complejidad; bajo mantenimiento; riesgo bajo (additivo a listener existente).

5. **Historial de búsquedas y mensajes copiados** (`im-historial`).
   - Problema: no hay recall de qué se buscó/copió recientemente; el funcionario rebusca lo mismo.
   - Funcionamiento: log persistido de últimas búsquedas (catalogo/multas/FAQ) y textos copiados; panel "Historial" con chips clicables que re-ejecutan la búsqueda o re-copian.
   - Implementación: nuevo namespace `im-historial` (array de {query, tipo, id/texto}); hook en `applyFilters`/`buscar`/`copyText`; UI additive.
   - Evaluación: alto valor; baja complejidad; bajo mantenimiento; riesgo bajo.

6. **Herramientas para encontrar trámites relacionados** (sugerencias de "tramites similares" al abrir una tarjeta).
   - Problema: al resolver un trámite, el funcionario necesita el trámite hermano (ej. misma categoría/código/keywords) y no hay suggestion engine dedicado.
   - Funcionamiento: al `abrirTarjeta(id)` se pintan chips "relacionados" por categoría/codigo/keywords overlap (usa datos ya embedded, no inventa).
   - Implementación: función `relatedNodes(item)` que compara `categoria/codigoMulta/keywordsW` con el resto del catálogo; UI additive dentro del card body.
   - Evaluación: alto valor; complejidad baja-media; mantenimiento bajo; riesgo bajo (additivo, usa datos existentes).

### INNOVadoras (distinguen la herramienta)
7. **Composer de mensajes personalizados** (armar mensaje desde fragmentos verbatim con preview live y copy).
   - Problema: el texto verbatim ya contiene requisitos + reserva link; pero no hay herramienta para ensamblar un mensaje custom por caso.
   - Funcionamiento: editor que usa fragmentos del `texto` existente (saludo + requisitos + reserva) y produce un mensaje combinado con preview y botón "Copiar"; persiste como edición nueva (`im-edit-custom-{id}`).
   - Implementación: nuevo namespace + UI additive en depto-editor pattern ya existente; no inventa contenido, reusa fragmentos verificados.
   - Evaluación: alto valor diferenciador; complejidad media; mantenimiento medio; riesgo medio (new UI state).

8. **Checklist de requisitos por trámite** (extraer requisitos estructurados del texto verbatim + verificar contra fuente).
   - Problema: el texto verbatim ya lista requisitos/reserva/costos; pero no está estructurado como checklist usable.
   - Funcionamiento: parsing del `texto` existente para extraer bullets (documentación, costos, reserva) y pintarlo como checklist con checkboxes persistidos (`im-check-{id}`); fuente oficial link ya embedded para verificación.
   - Implementación: parser sobre `item.texto` (no inventa), UI additive; persistencia `im-check`.
   - Evaluación: alto valor diferenciador; complejidad media; mantenimiento medio; riesgo medio (parser frágil si texto cambia).

9. **Omni-search unificado** (una búsqueda que consulta catálogo + multas + licencias + FAQ simultáneamente con ranking).
   - Problema: los tres engines son independientes; el funcionario debe saber dónde buscar.
   - Funcionamiento: input único "omni" que puntúa sobre `CATALOGO`, `MULTAS_COSTOS`, `LICAT_DATA` y `buscarTramitePorPregunta`, con ranking combinado y tabs por tipo de resultado.
   - Implementación: nuevo namespace UI + reusa las funciones puntuar ya existentes sin reemplazarlas; mantiene engines independientes intactos.
   - Evaluación: alto valor diferenciador; complejidad alta (union de engines); mantenimiento alto; riesgo medio-alto (integration risk).

### OPCIONALES (menor impacto)
10. **Verificación de vigencia/integridad de datos** (panel que cross-checka fuente URLs, vigencia y precios consistency).
    - Problema: `estado ok/pendiente` ya flagea, pero no hay automated verification de datos actualizados.
    - Funcionamiento: panel "Integridad" que verifica hashes de stable/backup/copia ya registrados (`Registro-integridad.txt`) y cross-checka `VIGENCIA`/`PRECIOS_2026_09` contra datos embedded; no inventa nuevos precios.
    - Implementación: función `verifyIntegrity()` sobre datos existentes + UI additive; usa los hashes ya registrados.
    - Evaluación: valor medio (trust/assurance); complejidad baja; mantenimiento bajo; riesgo bajo.

11. **Export multi-format** (JSON backup ya existe; añadir printable PDF summary y CSV/Excel export del catálogo con fuente verificable).
    - Problema: solo JSON export/import; no hay otros formats para uso externo.
    - Funcionamiento: nuevos export buttons (PDF summary del catálogo, CSV) usando datos verificados ya embedded; no inventa info.
    - Implementación: reusa pattern de PDF multas ya existente (Blob/data URI) para nuevos formats; UI additive.
    - Evaluación: valor medio; complejidad baja-media; mantenimiento bajo; riesgo bajo.

12. **Undo/history de acciones** (`im-undo`): track recent actions (copy/edit/delete/reorder) con undo capability persistido.
    - Problema: actions son irreversibles sin undo panel; eliminados ya tiene restore pero edits/reorders no.
    - Funcionamiento: log de últimas acciones + botón "Deshacer" por acción persistido.
    - Implementación: nuevo namespace `im-undo` + hooks en copyText/editar/eliminar/mover; UI additive.
    - Evaluación: valor medio; complejidad media; mantenimiento medio; riesgo medio (undo semantics frágiles).

---

## 4. Ideas innovadoras (más allá de la lista)

- **Comparador de trámites relacionados**: side-by-side comparison de dos trámites similares (categoria/código overlap) con diff del texto verbatim.
- **Offline integrity vault**: guardar SHA-256 hashes de stable/backup/copia dentro de localStorage para tamper detection; alert si el archivo cambió (ya registrados en `Registro-integridad.txt`).
- **Persona-aware shortcut palette**: grid de accesos rápidos configurable por perfil (permisario/particular/gestoría/edile) que prioriza cards relevantes y shortcuts appropriate.
- **A11y keyboard full suite** + reading mode enhancements (ya existe modo lectura; ampliar con font-size controls, contrast toggle).
- **Session history / undo** combinado con historial de búsquedas/copied (una sola namespace `im-session`).

---

## 5. Limitaciones técnicas

- **Archivo único HTML file://**: no servidor, no bundler; todo inline scripts + globals. Persistencia solo en localStorage por navegador (no cross-device); backups JSON export/import ya existen como contract (`__faqExport/__faqImport/__faqReset`).
- **Datos embedded con fuente verificable**: no se inventa información administrative nueva; nuevos campos deben reusar/expandir datos ya embedded (SRC portal, Resolución 68/2022, Manual 2025, Decreto refs).
- **Core logic delicada**: `render()` reruns on edit/reorder/delete; `wireOnce` ensures listeners attach once; `FAQ_INDEX` reset after edits; deep-link hash `#t-id` must stay compatible; backup JSON schema must stay compatible. Changing scoring core risks ranking regression.
- **PDF embebido data URI** en versión portable: no depende de rutas ni internet; but fetch blocked under file:// for neighbor PDF → fallback window.open/descarga ya existe.
- **localStorage namespace `im-*`**: new namespaces must not collide; backups must include new namespaces in export/import contract.

---

## 6. Arquitectura recomendada para el futuro

Mantener el **archivo único HTML file://** (portabilidad offline), pero modularizar en bloques named scripts ya sugeridos por comments (`messages.js`, `app.js`, `faq.js`):

- **State manager layer**: centralize all `im-*` keys under one namespace manager (favoritos, quick access, historial, undo, checks) con versioned backup schema compatible con JSON export/import existente.
- **Verification/integrity module**: `verifyIntegrity()` + hashes registrados (`Registro-integridad.txt`) para tamper detection offline.
- **Unified search layer** (omni-search) que reusa las functions puntuar ya existentes sin reemplazarlas, manteniendo engines independientes intactos.
- **Persona/profile module** para shortcut palette + prioritización por perfil de usuario.
- Mantener: deep-link hash `#t-id`, copy buttons con fallback, reading mode, nav menu, scroll progress, back-to-top, chips filters, FAQ guardadas, eliminated panel, department editable messages, PDF multas copy/download.

No se requiere server/bundler; todo permanece inline + file:// compatible. La versioned backup schema debe incluir los nuevos namespaces en export/import contract para no romper compatibilidad actual.

---

## 7. Hoja de ruta por fases (dependencias, riesgos, beneficios)

**Fase 0 — Foundation (ya done)**: versión estable intocable + respaldo original conservado + copia de seguridad + hashes registrados + copia de desarrollo creada. Sin riesgo; base para todo.

**Fase 1 — Favoritos + Accesos rápidos ( primera implementación recomendada )**
- Dependencias: none (additive UI, new namespaces `im-fav`/`im-quick`).
- Riesgos: bajo (no toca render/filters/core scoring).
- Beneficios: alto valor diario (reduce time per task), mayor impacto menor riesgo.
- Implementación: barra de favoritos + grid de accesos rápidos + botón "Guardar favorito" en `cardNode`; persistencia localStorage; compatible con backup JSON export/import.

**Fase 2 — Historial de búsquedas/copied + Atajos amplificados**
- Dependencias: Fase 1 (favoritos/quick access base para shortcuts).
- Riesgos: bajo (additive hooks en applyFilters/buscar/copyText + keydown listener existente).
- Beneficios: alto valor (recall + keyboard speed).
- Implementación: namespace `im-historial` + hooks + nuevas keys Ctrl+E/Ctrl+C/ArrowUp/Down manteniendo `/`/Ctrl+K/Escape ya existentes.

**Fase 3 — Buscador más inteligente (enhancement, no reemplazo)**
- Dependencias: Fase 2 (historial informs ranking refinement).
- Riesgos: medio (tocca scoring core `faqPuntuar`/`puntuarMulta`/`applyFilters` → possible ranking regression).
- Beneficios: alto valor (better matches + tolerance).
- Implementación: refinación de scoring sin tocar hard filters; ampliar sinónimos cross-engine; adaptative editDistance threshold; extend existing suggestions-while-typing.

**Fase 4 — Trámites relacionados + Checklists de requisitos**
- Dependencias: Fase 3 (smarter search feeds related suggestions).
- Riesgos: medio (parser over verbatim text frágil si texto cambia; relatedNodes usa datos existentes).
- Beneficios: alto valor diferenciador (context + structured requirements).
- Implementación: `relatedNodes(item)` por categoria/codigo/keywords overlap; checklist parser sobre `item.texto` + persistencia `im-check-{id}`; fuente oficial link ya embedded para verificación.

**Fase 5 — Omni-search unificado + Composer de mensajes**
- Dependencias: Fase 4 (checklists/related feed composer fragments).
- Riesgos: medio-alto (integration of engines; new UI state composer).
- Beneficios: alto valor diferenciador (one search across all + message assembly).
- Implementación: omni input reusing existing puntuar functions sin reemplazarlas; composer reusa fragmentos verbatim del `texto` existente + preview live + copy; maintain engines independent intact.

**Fase 6 — Verificación/integridad + Export multi-format + Undo/session**
- Dependencias: Fase 5 (stable data verified).
- Riesgos: bajo (additive verification/export/undo namespaces).
- Beneficios: medio (trust/assurance + extra formats + undo).
- Implementación: `verifyIntegrity()` sobre datos existentes + hashes registrados; nuevos export formats (PDF summary, CSV) reusing PDF multas pattern; `im-undo`/`im-session` namespaces with hooks + "Deshacer" buttons.

**Rediseño estructural (optional)**: modularizar en named script blocks (messages/app/faq/state/verification/search/persona) manteniendo file:// inline compatibility + versioned backup schema. Justificación real: reduces maintenance complexity as namespaces grow; but only if Fase 5+ integration proves fragile.

---

## 8. Recomendación de primera implementación

**Fase 1: Sistema de favoritos de trámites/mensajes + Accesos rápidos personalizables.**

Razón: mayor impacto y menor riesgo. Additivo (no toca render/filters/core scoring), alto valor diario para el funcionario (reduce time per task por favorite/quick access), bajo complejidad técnica, bajo mantenimiento, bajo riesgo de regresión. Es la base para las fases posteriores (historial/atajos/related/checklists/omni/composer). Compatible con file:// + localStorage + backup JSON export/import existente. No duplica FAQ guardadas (que son preguntas→trámite, no bookmarks de trámites/mensajes).

---

*Informe generado sin comenzar a programar (regla 7 respected). Version stable untouched; backup original preserved; safety copy byte-identical; dev copy created for this phase.*