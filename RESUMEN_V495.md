# RESUMEN_V495.md — Cierre integral (22/12/2026)

Rama: `v4.9.5-cierre-integral` (sin push a `main`). Base: v4.9.4 (`2400048`).

## 1. Conteo final de los 116 mensajes (matriz AUDITORIA_V495.md)

| Estado | Cantidad |
|---|---|
| VERIFICADO | 100 |
| CORREGIDO | 0 |
| DERIVACION_VALIDA | 14 |
| NO_CONFIRMADO | 2 |
| BLOQUEADO | 0 |

- VERIFICADO: fuente oficial leída esta sesión con coincidencia de contenido/costo (81 fichas `tramites-y-tributos` cotejadas por script + TOS 2027, STM, estacionamiento, credencial-verde, etc.).
- DERIVACION_VALIDA (14): 62, 64, 65, 67, 68, 73, 76, 98, T2, T3, T5, T6, T7, T9, T12 — sin ficha específica publicada; el mensaje deriva correctamente al área/portal.
- NO_CONFIRMADO (2): 95 (viajes jubilado $14/$23 no figuran en la ficha leída) y 102 (precio $52/h no figura en la ficha de estacionamiento leída). Importes quedan con año 2026 explícito.
- Pendientes de `estado` que siguen: 62, 64, 65, 67, 68, 73, T2, T5 (8). Cerrados esta sesión: 2, 5, 23, 53, 66, 74, 75, 88, 101 (9).

## 2. Checks

- `node --check`: 5/5 scripts OK.
- Linkcheck completo (116 mensajes, link+fuente): **0 rotos reales** (2 ERR transitorios del portal degradado reintentados → 200).
- Paridad: `index.html` = `Mensajes-Intendencia.html` (byte a byte); 116/116 mensajes; 0 colas «Más información» faltantes; 0 refs de operador; 0 `**`.
- Prueba navegador `file://`: principal 120 tarjetas + VERSION 4.9.5; las 6 propuestas renderizan 116 ítems con 0 errores JS propios.

## 3. Pendiente de verificación humana

- **normativa.montevideo.gub.uy** estuvo fuera de servicio esta sesión → no se pudo confirmar si se publicó alguna resolución IM 2027 adicional (al 22/12/2026 no hay indicios; el TOS 2027 sí está publicado y ya está Referenciado en msgs 5/77).
- Msgs 95 y 102: confirmar el importe ($14/$23 y $52/h) con STM / área de estacionamiento.
- Msgs 62, 64, 65, 67, 68, 73, T2, T5: sin ficha específica publicada; las derivaciones a área se mantienen.

## 4. Diseño recomendado y funciones prioritarias

- **Diseño recomendado:** propuesta **03 (Minimal ultra rápido)** para operador experto en llamada; alternativa **04 (Split view CRM)** si se prefiere ver la burbuja antes de copiar. Comparador en `propuestas_diseno/COMPARADOR.html`.
- **5 funciones prioritarias:** (1) atajos de teclado, (2) historial de últimos copiados, (3) favoritos/fijados, (4) sinónimos uruguayos en el buscador, (5) variables rellenables antes de copiar. Detalle en `PROPUESTAS_FUNCIONES.md`.

## 5. Commits en la rama

- `50d91b1` — v4.9.5 Fase 1: auditoría 116 fuentes, transición 2026→2027, 9 pendientes cerrados, VERSION 4.9.5, matriz AUDITORIA_V495.
- (próximo commit) Fase 2 (6 propuestas + comparador) y Fase 3 (PROPUESTAS_FUNCIONES.md) + este resumen.

## Archivos clave

- `Mensajes-Intendencia.html` / `index.html`: 1468426 B, SHA-256 `002FB5C3FDD92D459C36851394345DECBF3ED4BA64F9060D2402B88A61C5847E`.
- `AUDITORIA_V495.md` (matriz 116), `BITACORA_V495.md` (proceso), `PROPUESTAS_FUNCIONES.md`, `propuestas_diseno/` (6 + COMPARADOR).