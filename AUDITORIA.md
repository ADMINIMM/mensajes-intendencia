# Auditoría de calidad — Catálogo de 115 mensajes (IM Movilidad)

**Fecha:** 14/12/2026 · **Versión auditada:** v4.5.1

## Auditoría editorial v4.8.0 (20/12/2026)

Edición mayor de contenido, verificada contra la web oficial. Solo se tocó `globalThis.DATOS` y la versión (`VERSION: "4.8.0"`): nada de estilos, lógica ni interfaz.

- **Fase 1 — datos confirmados en fuentes oficiales:** tabla STM de emisión/reposición (1.ª = 1 viaje común; solo la Común tiene 1.ª gratuita), pasividades de jubilados (BPS, Fuerzas Armadas, Policial; act. 29/01/2026), categorías estudiante A/B (act. 01/12/2026), duplicado $1.301, homologación $2.627, antecedente $362, escala de renovación D.554 (56→9 … 80→1), descargo de multas «10 días desde la notificación» (sin «hábiles»; MTOP: 10 corridos), Res. 4377/26 (suspensión de academias), Decreto 295/026 del 25/11/2026 + reglamentación de diciembre (bonificación del 50% en multas), TOS 2027 de eléctricos (3% / 4% / 5% según valor), escolares STM (solo líneas urbanas; distintivo «escolar»), 5 cuotas bimestrales sin interés y sin entrega inicial (Sucive), teléfonos oficiales (CGM 1950 8780; taxímetros 1950 int. 9280/9276/9272), ingreso por Soriano 1372 a Atención a la Ciudadanía, sellados 329/336/395.
- **Fase 1 — NO confirmado en fuente primaria** (resueltos como «consultar con el área responsable», sin inventar): costo del certificado de empadronamiento/historial (msg 68), sellado de autorización de corte de calle (msg 74) y sellado de libre de deuda (msg 78).
- **Reescrituras completas:** msgs 5, 85, 92, 94, 104 (detalle en `CHANGELOG.md` v4.8.0).
- **Correcciones puntuales:** ~40 mensajes (plazos, cronograma de taxímetros, años de vigencia en importes, siglas desarrolladas, trato «usted» en 79/81, STM, Decreto 295/026, T5/T7/T12).
- **«Más información»:** los 116 mensajes terminan dentro de su texto con `Más información: <URL oficial>`.
- **Validación:** script de edición con asserts de conteo sobre textos exactos; `node --check` en los 5 scripts inline; `mensajes-completos.md` regenerado desde DATOS (116/116 idénticos a la página).

---

## 1. Alcance

Se verificaron los 115 mensajes (104 numerados + T1–T11) contra fuentes oficiales de la
Intendencia de Montevideo, SUCIVE y normativa vigente, y se reestructuraron en formato
call-center (versión breve + detalles). Segunda auditoría de enlaces, precios, teléfonos y
coherencia interna.

## 2. Correcciones aplicadas en esta pasada

| # | Área | Corrección | Fuente |
|---|------|-----------|--------|
| 1 | G1 (msg 80) | Autorización de menores de 18: refrendo de representantes legales (patria potestad = padre y madre; tutela = tutor), con libreta de matrimonio, partida de nacimiento o tutela judicial | normativa.montevideo.gub.uy/articulos/65170 + PDF oficial node/25012 |
| 2 | Msg 104 | Régimen extraordinario 2026 de SUCIVE: bonificación de multas hasta 50% (pago contado enero 2026) y 30% (financiación), pago conjunto patente+multas, vigente desde 1/3/2026 | Congreso de Intendentes (gub.uy) |
| 3 | Enlaces 404 | T1/T11 `areas-tematicas/movilidad` → `area-tematica/movilidad` (200); T5 tránsito inexistente → listado oficial de academias (PDF 08/2025) | verificación HTTP |
| 4 | Formato call-center | "Respuesta breve" agregada a los 115 mensajes | — |

## 3. Verificaciones realizadas

- **Enlaces:** muestra representativa (20 URLs de trámites/STM/ACU) resuelve 200; enlaces SAE con parámetros resuelven; `sucive.gub.uy` resuelve. Se corrigieron los 2 enlaces 404 reales.
- **Precios:** consistentes en todo el catálogo ($5.084,34 / $3.304,82 / $1.779,52 / $760 / $2.393 / $3.032 / $1.082 / $593 / $696 / $1.301 / $1.675 / $2.627 / $362 / $1.271,09 / $41.826). Sin contradicciones internas.
- **Patente 2026:** 6 cuotas bimestrales en meses impares (vencingreso el 20), bonificación 20% contado / 10% en fecha — coincide con TOS 2026 y msg 103.
- **Teléfonos/correos:** WhatsApp 099 019 500, 1950 4000, 1950 3870, 1950 5100, 1950 5050, 2999 9016; correos @imm.gub.uy por área. Consistentes.
- **Edades:** G1=16, G2=18, G3=21 (+3 años G2), profesionales B/H=18, C=19, D/E=21, F=23 — coherentes con la Guía Nacional de Conducción.

## 4. Hallazgos y pendientes (señalados, no confirmados)

1. **Posible desactualización de aranceles de licencia:** el PDF oficial node/25012 muestra "Aspirante $2.360 / Ausente $686", mientras el catálogo usa $2.393 / $696 (reference PRECIOS_2026_09). **Requiere confirmación interna** cuál es el arancel vigente; no se cambió sin fuente concluyente.
2. **Listado de academias:** se usó el PDF 08/2025; puede existir una versión más reciente. Verificar periodicidad.
3. **Tarjetas STM (topes, cupos, categorías):** provienen de pasadas anteriores; no se re-verificaron en esta pasada contra la web del STM. Marcar como "verificar si cambia".
4. **Bonificaciones de multas 2026:** el régimen extraordinario depende de pago conjunto patente+multas y de haber pagado la patente en enero; el operador debe confirmar caso por caso.

## 5. Estado final

- 115 mensajes con "Respuesta breve" + detalles.
- Enlaces verificados (404 corregidos), precios y teléfonos consistentes.
- Pendientes señalados arriba para confirmación interna antes de producción final.
