# BITÁCORA v4.9.5 — Cierre integral (22/12/2026)

Rama: `v4.9.5-cierre-integral` (sin push a main hasta revisión humana).
Base: v4.9.4 (commit `2400048`), 116 mensajes, linkcheck 0 rotos.

## Reglas de seguridad activas
- No tocar los 26 campos link/fuente reparados en v4.9.4 (9 msgs → portal general salvo ficha nueva verificada 200 + contenido coincidente).
- No borrar archivos de trabajo sin trackear.
- Compatibilidad file:// total (sin dependencias externas obligatorias, sin módulos ES).
- Cada avance/error se registra acá.

---

## Fase 1 — Auditoría de contenido / transición 2026→2027

### Tanda 0 (22/12/2026) — Apertura
- `git status`: rama `v4.9.5-cierre-integral` creada desde `2400048`. Working tree con archivos de trabajo previos sin trackear (intactos).
- Estado heredado (AUDITORIA.md v4.9.3): 17 `pendiente` = 2, 5, 23, 53, 62, 64, 65, 66, 67, 68, 73, 74, 75, 88, 101, T2, T5. Sin resoluciones IM 2027 publicadas al 20/12/2026; TOS 2027 publicado 09/12/2026 (rige desde ejercicio 2027).
- Hoy: 22/12/2026.

### Tanda 1 (22/12/2026) — Verificación sistemática de fichas (81 mensajes)
- Script `costos.ps1`: fetch de las 81 fichas `tramites-y-tributos/*` enlazadas por los mensajes; extracción de «Costo» + «última actualización» y cotejo con el importe del mensaje. **Resultado: todos los importes coinciden** (chapas $5.084,34/$3.304,82; libreta $1.779,52; ITV $1.675; aspirante $2.393; ausente $696; médico $760; renovación $3.032/$1.082/$593; homologación $2.627; antecedente $362; duplicado $1.301; impacto $336; rebaje $329; baja motor $1.271,09; timbre $270).
- Fuentes oficiales leídas también fuera del bloque: TOS 2027 (gub.uy, publicado 09/12/2026, aprobado 15/11/2026 — alícuotas eléctricos 3/4/5% y usados 3%/2,25% coinciden con msg 5; monto fijo por destino taxi/remise coincide con msg 77), STM tarjeta-comun/jubilados/estudiantes/tipos (recarga $100/$8.000; topes $24.024/$37.752; boleto A $28,50 / B $39,90 / 1h $52), estacionamiento tarifado (horario 10–18, canales), credencial-verde, obra-en-la-vía-publica, servicio-de-guinche, cambio-de-titularidad, adjudicación, antecedente, duplicado libreta, cambio-nombre-trans.
- **Pendientes cerrados (estado pendiente→ok, 9):** 2, 5, 23, 53, 66, 74, 75, 88, 101 — ficha oficial 200 + contenido coincidente leído esta sesión.
- **Pendientes que siguen (8):** 62, 64, 65, 67, 68, 73 (sin ficha específica publicada; portal general) + T2, T5 (derivación a área). Se mantienen como `pendiente` y `DERIVACION_VALIDA` en la matriz.
- **NO_CONFIRMADO (2):** 95 (viajes jubilado $14/$23 no figuran en la ficha leída) y 102 (precio $52/h no figura en la ficha de estacionamiento leída; horario y canales sí). Importes quedan con año 2026 explícito; sin cambios de texto.
- **Transición 2026→2027:** sin resoluciones IM 2027 publicadas al 22/12/2026 (normativa.montevideo.gub.uy fuera de servicio esta sesión; el TOS 2027 sí está publicado y msg 5/77 ya lo identifican como ejercicio 2027). Msg 27 (mantenimiento SUCIVE 31/12/2026–09/01/2027) vigente: hoy 22/12/2026 ≤ 09/01/2027. Msg 104 (Decreto 295/026 + régimen extraordinario 2026 transitorio) correctamente encuadrado.
- **Cambios aplicados:** `VERSION` 4.9.3→4.9.5 (corrige desfase de v4.9.4) + 9 campos `estado` pendiente→ok. Sin cambios de texto ni de link/fuente (los 26 reparados en v4.9.4 intactos).
- **Checks:** node --check 5/5 OK; paridad index==principal true; 116 mensajes; 0 colas faltantes; 0 refs de operador; 0 `**`; linkcheck 0 rotos reales (2 ERR transitorios reintentados → 200).
- **Matriz:** `AUDITORIA_V495.md` — VERIFICADO 100, DERIVACION_VALIDA 14, NO_CONFIRMADO 2, BLOQUEADO 0.
- **Browser (file://):** 120 tarjetas renderizan, VERSION 4.9.5; errores de consola solo previos (CSP Firebase y range del video en file://), sin regresión.

### Fase 2 (22/12/2026) — 6 propuestas de diseño
- Generador `gen_disenos.js`: extrae el DATOS de v4.9.5 y emite 6 HTML autocontenidos (file://, sin dependencias, sin módulos ES) en `propuestas_diseno/`: 01 institucional, 02 dark operador, 03 minimal ultra rápido, 04 split view CRM (burbuja WhatsApp), 05 tarjetas modernas, 06 compacto alta densidad. `COMPARADOR.html` con pros/contras/perfil.
- Smoke test: los 6 renderizan **116 ítems** con **0 errores JS propios** (file://).
- Typo CSS corregido en COMPARADOR (`pros,` sobrante).

### Fase 3 (22/12/2026) — PROPUESTAS_FUNCIONES.md
- 14 funciones priorizadas Alta/Media/Baja con impacto vs. esfuerzo y modalidad (local file://+localStorage vs. servidor). Arranque recomendado: atajos, historial copiados, favoritos, sinónimos uruguayos, variables.

### Cierre
- `RESUMEN_V495.md` en la raíz con conteos, checks, pendientes humanos, diseño recomendado y commits.