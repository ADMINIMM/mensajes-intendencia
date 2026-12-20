# Auditoría de calidad — Catálogo de 115 mensajes (IM Movilidad)

**Fecha:** 14/12/2026 · **Versión auditada:** v4.5.1

## Cierre de verificación v4.8.2 (20/12/2026)

- **Enlace 75–79 (msg 85) verificado abriéndolo:** `https://tramites.montevideo.gub.uy/tramites-y-tributos/renovacion/licencia-de-conducir-categorias-a-g1-y-g2-entre-75-y-79-anos-inclusive-con-patologias-restrictivas-y` responde OK; su ficha oficial (act. 05/10/2026) es «Renovación de licencia de conducir categorías A, G1 y G2, entre 75 y 79 años **con examen médico realizado en instituciones habilitadas**» → corresponde a la etiqueta del mensaje; no se cambió la URL. La ficha enlaza además el art. D.554 a [normativa.montevideo.gub.uy/articulo/65474](http://normativa.montevideo.gub.uy/articulo/65474). Agregado el renglón en blanco faltante entre viñetas.
- **Costo de tarjetas STM (msgs 91–94):** las fichas oficiales ([tarjeta-jubilados](https://montevideo.gub.uy/areas-tematicas/sistema-de-transporte-metropolitano/tarjetas-stm/tarjeta-jubilados), [tarjeta-estudiantes](https://montevideo.gub.uy/areas-tematicas/sistema-de-transporte-metropolitano/tarjetas-stm/tarjeta-estudiantes)) y [tarifas](https://montevideo.gub.uy/tipo/area-tematica/sistema-de-transporte-metropolitano/tarifas-del-transporte-colectivo-urbano) dicen «el precio de un viaje común» sin fijar en pesos el costo de la tarjeta → fuera los montos $52/$64 de msgs 91–94; quedó «el importe exacto del viaje común de referencia se confirma en el Centro STM».
- **Paridad confirmada:** `index.html` = `Mensajes-Intendencia.html` (byte a byte, 1462625 B) y `mensajes-completos.md` regenerado desde DATOS con **116/116 mensajes idénticos texto a texto** a la página (v4.8.2).

---

## Auditoría editorial v4.8.1 (20/12/2026)

Parche puntual sobre `globalThis.DATOS` (solo contenido + `VERSION: "4.8.1"`):

- **DNPC (msg 83):** corregido a **Dirección Nacional de Policía Científica** — fuente oficial: [gub.uy/ministerio-interior](https://www.gub.uy/ministerio-interior/comunicacion/noticias/nuevo-local-atencion-publico-para-expedicion-certificado-antecedentes) y [gub.uy/tramites](https://www.gub.uy/tramites/certificado-antecedentes-judiciales-segun-ley-ndeg19791). Fuera los paréntesis anidados de msgs 39 (DNIC), 54 (VUCE) y 83 (DNPC), y el paréntesis sin cerrar del msg 80.
- **Res. 4377/26 (msgs 8, T11):** suspensión de nuevas habilitaciones de academias **por un plazo inicial de un año a partir del 02/07/2026** — fuente oficial: [PDF «Resolución N.º 4377/26»](https://tramites.montevideo.gub.uy/sites/tramites.montevideo.gub.uy/files/tramites/documentos/Resoluci%C3%B3n%20N%C2%BA%204377_26.pdf) y la ficha [Registro de academias de conducir](http://tramites.montevideo.gub.uy/tramites-y-tributos/registro/academias-de-conducir) («Temporalmente no está habilitado el trámite, por Resolución 4377/26»).
- **Distancia >1 km para becas (msg 94):** NO se agrega. La página oficial [Categorías de estudiantes STM](http://montevideo.gub.uy/tipo/area-tematica/sistema-de-transporte-metropolitano/categorias-de-estudiantes-para-tarjetas-stm) (act. 01/12/2026) no publica requisito de distancia; el criterio «distancia superior a un kilómetro» solo aparece en el anuncio del piloto de recarga automática de boletos gratuitos de STM (setiembre 2026, redes sociales), no en la ficha oficial.
- **STM en pesos (msgs 91–94):** «un viaje común» = **$52** (dinero electrónico/pospago) o **$64** (efectivo) — fuente oficial: [Tarifas del transporte colectivo urbano](https://montevideo.gub.uy/tipo/area-tematica/sistema-de-transporte-metropolitano/tarifas-del-transporte-colectivo-urbano) (act. 31/08/2026).
- **TOS 2027 eléctricos (msg 5):** corte oficial — 3% «inferior a U$S 19.000», 4% «entre U$S 19.001 y U$S 25.000», 5% «superior a U$S 25.000»; se redactó sin hueco (el 4% desde USD 19.000 inclusive) — fuente oficial: [Texto Ordenado del Sucive 2027, Congreso de Intendentes](https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027).
- **Sellado 395 (msgs 1, 4, 67, 100):** sin monto confirmado en fuente oficial → «importe a consultar con el área responsable» (código 395 confirmado en la ficha de [habilitación de ambulancias](https://tramites.montevideo.gub.uy/tramites-y-tributos/habilitacion/ambulancias)).

### URLs oficiales confirmadas (pedido explícito)

- **1950 8780 — Centro de Gestión de Movilidad (msg 97):** [montevideo.gub.uy/institucional/dependencias/centro-de-gestion-de-movilidad](https://montevideo.gub.uy/institucional/dependencias/centro-de-gestion-de-movilidad) («Teléfono: 1950 8780»).
- **Art. D.554 — plazos de vigencia por edad (msg 85):** [normativa.montevideo.gub.uy/articulo/65474](http://normativa.montevideo.gub.uy/articulo/65474) (Digesto Departamental de Montevideo, Decreto JDM 36.530).
- **Decreto 295/026 — bonificación 50% multas (msg 104):** [Texto Ordenado del Sucive 2027, Congreso de Intendentes](https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027) — art. 23: «rebaja unificada del 50% del valor indicado para su código en el decreto 303/023» (pago al contado antes de la primera cuota de patente del año siguiente), «FUENTE: decreto 295/026».

- **Validación:** 116 mensajes; 116/116 con «Más información: https://...»; todo mensaje con `$` incluye «2026»; cero paréntesis desbalanceados; cero «Política Criminal»; `mensajes-completos.md` 116/116 idéntico a la página.

---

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
