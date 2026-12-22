# PROPUESTAS_FUNCIONES.md — Funciones nuevas para el dashboard (priorizado)

Criterio: impacto en una llamada real vs. esfuerzo. Todas las funciones "Alta/Media" funcionan 100% local (`file://` + `localStorage`), sin servidor. Las que requieren servidor se marcan.

## ALTA (implementar primero)

1. **Atajos de teclado** — `/` enfoca el buscador, `↑/↓` navega, `Enter` copia la respuesta seleccionada, `Esc` limpia. *Problema:* cada llamada empieza buscando a mano; esto recorta segundos por llamada. *Impacto: alto / esfuerzo: bajo.* Local.
2. **Historial de últimos copiados** — lista de los últimos 10 textos copiados (timestamp + trámite), recuperables con 1 clic. *Problema:* "ya se lo mandé, ¿dónde está?". *Impacto: alto / esfuerzo: bajo.* Local (`localStorage`).
3. **Favoritos / fijados** — marcar trámites frecuentes (ya existe `fav495` en las propuestas); pinned arriba del listado. *Problema:* los 10 trámites del 80% de las llamadas siempre abajo del scroll. *Impacto: alto / esfuerzo: bajo.* Local.
4. **Búsqueda por sinónimos uruguayos** — mapa "libreta→licencia/DIV", "chapa→matrícula", "multa→infracción", "guinche→grúa", "cartón→distintivo", "placa→matrícula". *Problema:* el público no usa el lenguaje oficial; el buscador actual no los encuentra. *Impacto: alto / esfuerzo: medio.* Local (tabla de sinónimos en el DATOS).
5. **Variables rellenables antes de copiar** — campos nombre/fecha/dirección que se insertan en el texto al copiar (placeholders `{{nombre}}`). *Problema:* hoy se copia y se edita a mano en WhatsApp. *Impacto: alto / esfuerzo: medio.* Local.

## MEDIA

6. **Vista previa burbuja WhatsApp** — render del texto como burbuja (párrafos + bullets) antes de copiar (ya en propuesta 04). *Problema:* verificar cómo llega el mensaje. *Impacto: medio / esfuerzo: bajo.* Local.
7. **Alerta visual de mensajes próximos a vencer (2026→2027)** — badge en mensajes con importes 2026 o reglas con fecha (ej. mantenimiento SUCIVE hasta 09/01/2027). *Problema:* responder con un dato vencido. *Impacto: medio / esfuerzo: medio.* Local (fechas en DATOS).
8. **Alerta de ediciones locales sin sincronizar** — banner cuando hay cambios en `localStorage` no volcados al archivo (hoja de ruta: exportar e integrar). *Problema:* perder ajustes hechos en la terminal. *Impacto: medio / esfuerzo: medio.* Local.
9. **Notas internas del operador** — campo de notas por trámite (guardado local), visible solo en el panel. *Problema:* recordatorios "llamó Again, pedir turno". *Impacto: medio / esfuerzo: bajo.* Local.
10. **Exportación / importación JSON en 1 clic** — descargar el estado (favoritos, historial, notas) y restaurarlo. *Problema*/change de equipo. *Impacto: medio / esfuerzo: bajo.* Local (descarga) — la sincronización real entre equipos requiere servidor.

## BAJA

11. **Modo de fuente accesible / alto contraste** — tamaño de letra ajustable y tema de alto contraste (parcial en propuestas 02/06). *Impacto: bajo-medio / esfuerzo: bajo.* Local.
12. **Filtro por estado (ok/pendiente) y por vigencia** — chips ya parciales en propuesta 05. *Impacto: bajo / esfuerzo: bajo.* Local.
13. **Copiar con formato WhatsApp automático** (negritas `*texto*`) — hoy el texto es plano; opcional. *Impacto: bajo / esfuerzo: medio.* Local.
14. **Sincronización entre dispositivos** — requiere servidor (Firestore ya existe en el proyecto pero la UI lo bloquea en `file://` por CSP). *Impacto: medio / esfuerzo: alto.* Servidor.

## Recomendación de arranque
Implementar 1→5 en una sola tanda (todas locales, bajo esfuerzo, alto impacto en llamada). Luego 6–10. La 14 queda para cuando haya servidor disponible.