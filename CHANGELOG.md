# Changelogs — Mensajes de trámites · Intendencia de Montevideo

Historial de cambios del proyecto. La misma información (en formato resumido) se muestra
dentro de la página, en la sección **«Changelogs»** de la navegación.

Cada cambio incluye **qué** se hizo y **por qué**.

---

## v4.9.5 - 22/12/2026

**Cierre integral Fase 1: auditoría de las 116 fuentes oficiales + transición 2026→2027**

Verificación real contra fuentes oficiales (montevideo.gub.uy, tramites.montevideo.gub.uy, sucive.gub.uy, gub.uy) leídas esta sesión. Sin cambios de texto ni de link/fuente (los 26 reparados en v4.9.4 intactos).

1. **81 fichas cotejadas** (script `costos.ps1`): todos los importes 2026 de los mensajes coinciden con el «Costo» publicado en su ficha oficial (chapas, libreta, ITV, licencias, homologación, antecedente, duplicado, impacto, rebaje, baja de motor, timbre).
2. **TOS 2027 verificado** (gub.uy, publicado 09/12/2026): alícuotas de eléctricos 3/4/5% (U$S 19.000/25.000) y usados 3%/2,25% coinciden con msg 5; monto fijo por destino (taxi/remise/escolar) con msg 77.
3. **STM/estacionamiento verificados**: recarga $100/$8.000 (tarjeta-comun 26/10/2026); topes jubilados $24.024/$37.752 (29/01/2026); boleto estudiante A $28,50 / B $39,90 / 1h $52 (22/04/2026); horario estacionamiento 10–18 h y canales (WhatsApp/SMS/app).
4. **9 pendientes cerrados** (estado → ok): 2, 5, 23, 53, 66, 74, 75, 88, 101 (ficha 200 + contenido coincidente). Siguen 8: 62, 64, 65, 67, 68, 73 (sin ficha publicada) + T2, T5 (derivación a área).
5. **NO_CONFIRMADO (2):** 95 ($14/$23) y 102 ($52/h) — importes 2026 no figuran en la ficha leída; quedan con año explícito, sin cambio de texto.
6. **Transición 2026→2027:** sin resoluciones IM 2027 publicadas al 22/12/2026; msg 27 (mantenimiento SUCIVE hasta 09/01/2027) vigente; msg 104 (Decreto 295/026) encuadrado.
7. **VERSION 4.9.3→4.9.5** (corrige el desfase de v4.9.4).

### Verificación

- node --check 5/5; paridad index==principal; 116 mensajes; 0 colas «Más información» faltantes; 0 refs de operador; 0 `**`; linkcheck 0 rotos reales.
- Matriz completa en `AUDITORIA_V495.md`: VERIFICADO 100 / DERIVACION_VALIDA 14 / NO_CONFIRMADO 2 / BLOQUEADO 0.
- Prueba file://: 120 tarjetas, VERSION 4.9.5, sin errores propios.

### Archivos

- `index.html` / `Mensajes-Intendencia.html`: 1468426 B, SHA-256 `002fb5c3fdd92d459c36851394345decbf3ed4ba64f9060d2402b88a61c5847e`.
- `AUDITORIA_V495.md` (matriz 116), `BITACORA_V495.md` (proceso).

---

## v4.9.4 - 22/12/2026

**Reparación de enlaces rotos/truncados (21 mensajes) + linkcheck completo en 0 rotos**

El portal de trámites cambió slugs y una edición externa truncó 16 campos `fuente`. Se verificó cada reemplazo contra la web oficial (HTTP 200 + título/coincidencia de contenido) y se pasó un linkcheck de los 116 mensajes: **0 rotos**.

1. **Fuentes truncadas reparadas (16 msgs):** 60/61 (agenda examen práctico → licencia categoría A hasta 79), 70/71 (convenios → `tramite/convenios-de-patente-de-rodados-y-multas-de-transito`), 79-83 (licencias por categoría → slugs completos verificados), 84 (→ acu.com.uy), 85 (→ renovación hasta 74), 86/87 (→ homologación A/G1/G2), 88/89 (→ cambio de titularidad registrables), 94 (→ tarjeta-estudiantes STM).
2. **Slugs 404 reemplazados (5 msgs):** 76 antigüedad → portal (ya no existe ficha); 97 guinchados por estacionamiento → `pago/tramite-para-liberar-vehiculo-guinchado-por-infraccion-de-estacionamiento`; 98 escolar → portal (sin ficha); 99 taxímetro → `solicitud/empadronamiento-de-vehiculos-destinados-a-actividad-privada-de-interes-publico-taxi-remise`; 100 transferencia permiso → `autorizacion/transferencia-de-taxis-remises-transportes-de-escolares-y-ambulancias`.
3. **Sin cambios de contenido:** solo campos `link`/`fuente` del DATOS; textos, UI y versiones intactos.

### Verificación

- 26 campos modificados con asserts por mensaje; DATOS parsea (116 mensajes); 0 URLs truncadas/viejas restantes.
- 5 bloques `<script>` pasan `node --check`; `index.html` byte a byte idéntico.
- Linkcheck completo (116 msgs, links + fuentes): **0 rotos** (todos 200/301/302).

### Archivos

- `index.html` / `Mensajes-Intendencia.html`: 1468489 B, SHA-256 `c56024458f12b5c5a4762a39e66a598093ff580f9a84e7a87b2ab569f0e2201f`.
- Backup previo: `backup/Mensajes-Intendencia-pre-linkfix-2026-12-22.html`.

---

## v4.9.3 - 20/12/2026

**Barrido final: pulido (T10, Msg 89, T12, Msg 94, T7, Msg 83/85/86/87/17/71) y paridad 116/116**

Solo `globalThis.DATOS` y la versión (`VERSION: "4.9.3"`): sin cambios de UI ni del handler de copiado. Fecha del sistema 20/12/2026 → aviso de msg 27 intacto; sin tarifas 2027 publicadas por IM al 20/12/2026 → todo permanece «valor 2026» (bloque «Pendiente de publicación 2027» en `AUDITORIA.md`).

1. **T10:** bloque aparte «Reglas generales de convenios (patente y multas):» — primera cuota en 3 días hábiles (patente y multas); constancia de domicilio solo en patente.
2. **Msg 89:** CRA y certificado notarial de presuntos herederos presentados como alternativas («Según la etapa sucesoria (presentar una de estas dos opciones):»); último bullet → «Formulario de transferencia completo.»; fotocopias de cédulas unificadas.
3. **T12:** fuera la línea en blanco extra antes de «Otros trámites».
4. **Msg 94:** «Centro de Atención Integral (CAI)» → «Centro de Atención Integral STM».
5. **T7:** prefijo «- » en los 4 sub-ítems del punto 2.
6. **Ortografía:** «septiembre» → «setiembre» (msg 103; 0 mezclas en los 116).
7. **Msg 71:** consecuencia literal de la guía de convenios 08/10/2026 («si no se abona, deberá agendarse nuevamente y rehacer el convenio»).
8. **Msg 83:** escala de renovación profesional según vigencia otorgada ($3.032 hasta 10 años / $1.082 hasta 5 / $593 diabetes) — tabla única 2026.
9. **Msg 85:** tramos de arancel explícitos (6–10 años $3.032; 1–5 años $1.082); los 4 slugs por franja verificados abriéndolos (16/12, 05/10, 18/09 y 29/09/2026), ninguna intercambiada ni rota.
10. **Msg 86:** agregado control de deudas + excepción 3.1.1 (ficha de homologación). **Msg 87:** fuera «en ningún departamento», excepción 3.1.1 y constancia de domicilio remitida al área (no consta en la ficha).
11. **App Sucive precisada** en msgs 62/79/80/81/85/86/87 («antes de concurrir al examen médico en clínica habilitada», con «cuando corresponda» donde el examen puede ser en la IM).
12. **Msg 17 sin cambio:** la ficha de ambulancias (09/11/2026) dice «$1675» sin mencionar IVA → no se unifica «IVA incluido».

### Verificación

- Script de edición con asserts de conteo (todos pasaron); validación: 116 mensajes, colas «Más información» 116/116, `$`→«2026», paréntesis balanceados, cero asteriscos, cero «Política Criminal», cero «septiembre», cero referencias de operador (`mensaje \d+` / `msg \d+` / `los mensajes de`), exactamente 1 triple salto por mensaje (separator de apertura), cero bullets duplicados, 17 `pendiente` intactos.
- `mensajes-completos.md` regenerado (versión 9): **116/116** idénticos a la página; ambos HTML byte a byte idénticos.

### Archivos

- `index.html` / `Mensajes-Intendencia.html`: 1467760 B, SHA-256 `4f26b045ad3db9b3dcccf1d5b7dee107092d7a681205b4c57bbf9908a20c184f`.
- `mensajes-completos.md`: regenerado (versión 9).
- `AUDITORIA.md`: sección «Cierre v4.9.3» + bloque «Pendiente de publicación 2027».
- Backup previo: `backup/…-pre-final-2026-12-20.*` (6 archivos).

---

## v4.9.2 - 20/12/2026

**Cierre: micro-ajustes finales (msgs 60, 63, 71, 73, 89, T5) y paridad 116/116**

Solo `globalThis.DATOS` y la versión (`VERSION: "4.9.2"`): sin cambios de UI ni del handler de copiado; los 17 mensajes `pendiente` quedan intactos.

1. **Msg 73:** fuera la referencia interna «(mensaje 74)» → «corresponde tramitar el permiso de obra en la vía pública».
2. **T5:** «los mensajes de examen práctico particular y de cada categoría» → «los requisitos del examen práctico particular y de la categoría correspondiente».
3. **Msg 63:** «certificado de resultancia de autos (el formulario lo firma uno de los herederos…) o certificado notarial de presuntos herederos (el formulario lo firman todos)» — quienes firman es el formulario (criterio msg 89; fichas SCRV 03/11/2026).
4. **Msg 71 unificado con msg 70:** la guía de convenios (08/10/2026) fija una regla única —«pagar la primera cuota dentro de los 3 días hábiles siguientes a la suscripción»— sin distinguir patente/multas → «Abonar la primera cuota dentro de los 3 días hábiles siguientes a la suscripción del convenio» (antes: «al momento de formalizar»).
5. **Msgs 71/89:** línea en blanco entre bullets (espaciado uniforme).
6. **Msg 60:** fuera «y descargar previamente la aplicación Sucive» del día del examen práctico — la ficha de categoría A (21/10/2026) ata la app al examen médico en clínica habilitada («Antes de ir a la clínica médica deberás descargar la app de Sucive»), etapa ya superada en el práctico; el alcance queda en T8.

### Verificación

- Script de edición con asserts de conteo (todos pasaron); validación: 116 mensajes, colas «Más información» 116/116, `$`→«2026», paréntesis balanceados, cero asteriscos, cero «Política Criminal», **0 referencias de operador** (`mensaje \d+` / `msg \d+` / `los mensajes de`), 17 `pendiente` intactos, espaciado 71/89 OK.
- `mensajes-completos.md` regenerado (versión 8): **116/116** idénticos a la página; ambos HTML byte a byte idénticos.

### Archivos

- `index.html` / `Mensajes-Intendencia.html`: 1466886 B, SHA-256 `40be58ab7e28814eda9cd745f302c28bec1579b1bfc867e339a2b8e89f46c099`.
- `mensajes-completos.md`: regenerado (versión 8).
- `AUDITORIA.md`: sección «Cierre v4.9.2».
- Backup previo: `backup/…-pre-v492-2026-12-20.*`.

---

## v4.9.1 - 20/12/2026

**Parche puntual: correcciones seguras + unificaciones verificadas contra ficha/norma oficial (20/12/2026)**

Solo `globalThis.DATOS` y la versión (`VERSION: "4.9.1"`): sin cambios de estilos, lógica ni interfaz.

1. **Correcciones seguras:** msg 101 (MIDES = Ministerio de Desarrollo Social; «la tarjeta de descuentos»); msg 77 («estén vigentes» + título/apertura «tratamiento tributario»); msg 74 («Unidades Reajustables (UR)» / «TOTID»); msg 56 («acérquese» + 15 horas categoría A, particulares o por academia, desde la solicitud); msg 89 (CRA lo firma un heredero / presuntos herederos firman todos); msgs 27 y 71 (bloque «Tenga en cuenta» único); msg 73 (1950 3870 / ingenieria.transito@imm.gub.uy + puntero a obra del msg 74); msg 66 (excepción convenios 3.1.1); T3 (URL `tramites.montevideo.gub.uy/tramites-y-tributos`); portada del md (versión 7 / 4.9.1).
2. **Verificado contra fuente oficial (sin adivinar):** escalas TGS vs STM son distintas por fuente (ficha TGS 21/10/2026: 1/2/4/6 vs tabla STM: 1/2/2/4/4/6) → msg 96 agrega «el importe del boleto común de referencia se confirma en el Centro STM»; acompañante «mayor de 21 años» confirmado solo en fichas A (21/10/2026) y discapacidad (18/09/2026) → msgs 41/83 (fichas sin ese requisito) sin cambio; SDI+fallecimiento → primero desafectación (MEF <5 años Ley 13.102 / certificado notarial Dec. 22.515) y luego entrega transitoria (ficha 03/11/2026) → msgs 16/90 alineados; TOS 2027: franjas 0 km «VM sin IVA», usados 2026 «valor 0km sin IVA», usados ≤2025 «valor de mercado» (art. 7, sin IVA) → msg 5 alineado + título «Régimen de patente»; Dec. 295/026 art. 23 confirma códigos **4.2.2** (no 4.2.1) → msg 104 correcto; fecha de cierre del régimen extraordinario 2026 **no publicada** (TOS 2027 y home SUCIVE, 20/12/2026) → msg 104 agrega «la vigencia se confirma en www.sucive.gub.uy»; slug 75–79 del msg 85 verificado abriéndolo (act. 05/10/2026, «instituciones habilitadas») → sin cambio; señalización 10 UR por única vez (ficha 05/12/2025) → msg 36 alineado con msg 35; 90 días msg 11 (Art. 20 Dec. 31.688) vs msg 33 (art. 411 TOTID, multa = un año de patente) conviven como trámites distintos → sin cambio; msg 27: el trámite «vuelve a estar disponible el 9 de enero de 2027» (ficha 16/12/2026) y el plazo IM es «10 días» sin calificación de hábiles; msg 70 primera cuota «dentro de los 3 días hábiles siguientes a la suscripción» (ficha convenios); msg 94 «constancia de domicilio expedida por su centro de estudio» correcto + «CAI» desarrollado; app Sucive = requisito solo para examen en clínica habilitada (f79/f85/f86) → fuera el paréntesis de msgs 56/61/82/83 (examen en IM, ficha sin mención); T12 + mención TGS.
3. **Asteriscos markdown fuera:** la página renderiza verbatim y el botón «Copiar» copia sin transformar → los `**`/`*` (19 msgs: 11, 12, 21, 28, 37, 50, 51, 78, T1–T11) se eliminaron para que el copiado a WhatsApp quede limpio.

### Verificación

- Script de edición con asserts de conteo (todos pasaron); validación: 116 mensajes, colas «Más información» 116/116, `$`→«2026», paréntesis balanceados, cero asteriscos, cero «Política Criminal».
- `mensajes-completos.md` regenerado: **116/116** idénticos a la página; ambos HTML byte a byte idénticos.

### Archivos

- `index.html` / `Mensajes-Intendencia.html`: 1466855 B, SHA-256 `89938c1ef08f3fc07c83776b73d7299b696ef7df31c65ba432312a5bbd30aa10`.
- `mensajes-completos.md`: regenerado (versión 7).
- `AUDITORIA.md`: sección «Parche v4.9.1» con URLs, fechas y citas literales.
- Backup previo: `backup/…-pre-v491-2026-12-20.*`.

---

## v4.9.0 - 20/12/2026

**Capa de auditoría del Documento Maestro v6: reescrituras y correcciones verificadas contra fuentes oficiales (20/12/2026)**

Solo `globalThis.DATOS` y la versión (`VERSION: "4.9.0"`): sin cambios de estilos, lógica ni interfaz. El campo `estado` (ok/pendiente/bloqueado) es metadato: no se renderiza en la página.

1. **Reescrituras contra ficha oficial verificada:** msg 5 (eléctricos, TOS 2027 literal; hueco U$S 19.000 → derivar), 63 (cambio de motor o de block, act. 03/11/2026), 66 (cambio de nombre persona trans, act. 08/10/2026), 74 (obra en la vía pública, act. 18/12/2026), 75 (guinche, act. 04/12/2025), 77 (taxímetro/remise sin exención 100%), 90 (desafectación SDI, act. 03/11/2026), 93 (STM sin bloqueo telefónico), 96 (Tarjeta de Gestión Social TGS, act. 21/10/2026), 101 (Credencial Verde, act. 01/06/2026).
2. **Decreto 295/026 (msg 104):** exclusiones con códigos literales (2.6, 3.1.2, 4.3.1, 4.2.2, 4.8, 4.9.1, 4.9.2, 13.3D, 21.3.1) + exceso con respaldo fotográfico + siniestros con lesionados/fallecidos; fuera la afirmación de msg 26 de que 3.1.1 «no accede a descuentos».
3. **Plazos no respaldados fuera:** «180 días corridos» (msgs 60, 61, 79, T4) y «5 días corridos» del permiso (msgs 15, 69 → 96 h, una sola vez, sin prórroga, TOS 2027 art. 41). Clases: «se aprueban a partir de la fecha de la solicitud del trámite; las tomadas antes no se validan».
4. **SOA (msgs 88, 89, T9):** «con los datos del vehículo» (Art. 27 Ley 18.412); fuera «a nombre del nuevo titular/herederos». Msg 88: fuera «30 días» → «se confirma con el área responsable».
5. **Licencias:** msg 83 antigüedades por tabla oficial node/97154 (C=1, D=3, E=2, F/G3=3 años; B/H sin) y antecedentes → confirmar; msg 56 teórico se agenda tras el pago con comprobante; msg 39 fuera comprobante de reserva DNIC; msg 41 fuera «mayor de 21 años» del acompañante; msg 8 «ciudadano natural o residente legal con más de 3 años» y fuera el correo de registro; msgs 14/54/T12 representación de menores por trámite.
6. **Convenios (msgs 70, 71, T10):** convenios de multas separados de los de patente; un convenio por cada multa.
7. **STM:** msg 92 fuera «(excepto pensiones por invalidez)»; msg 93 denuncia en Local de Atención al Usuario + saldo a 72 h; msg 94 combinación metropolitana/urbana (dos tarjetas, CAI); msg 102 fuera «sin costo adicional de gestión» (mensaje/llamada según plan) y tiempo contado desde la confirmación del sistema; T5 listado de academias (octubre 2025) → confirmar con Contralor.
8. **Varios:** msg 9/75 datos del guinche solo nombre/CI/dirección + «no garantiza retiro inmediato»; msg 11 plazo 90 días alineado (Art. 20 Dec. 31.688); msg 27 interrupción 31/12/2026–09/01/2027; msg 52 «titular 1»; msg 26 coherencia; T1 horarios Contralor de Conductores (L–V 08:15–15:00; Despacho 08:15–14:00); T2 cancelación SAE → confirmar; T8 app Sucive = requisito antes del examen médico (PUNC); T11 fuera correo de academias.
9. **Enlaces muertos (≥4 intentos, coincidente con REVISION-mensajes.md):** reemplazados por ficha verificada (63, 66, 69→sucive.gub.uy, 74, 75→guinche, 77→TOS 2027, 78→auto-al-dia, 96→TGS, 101→credencial-verde) o portal general con PENDIENTE (62, 64, 65, 67, 68, 73).

### Verificación

- Script de edición con asserts de conteo sobre textos exactos (todos pasaron); validación: 116 mensajes, 116/116 con «Más información: https://...», todo mensaje con `$` incluye «2026», cero paréntesis desbalanceados, cero «Política Criminal», cero restos de «180 días corridos»/«5 días corridos»/«1950 5050»/correo de academias.
- `mensajes-completos.md` regenerado desde DATOS: **116/116** coinciden texto a texto con la página; ambos HTML idénticos.

### Archivos

- `index.html` / `Mensajes-Intendencia.html`: 1465963 B, SHA-256 `5fac773567d8bb00a6e651f20a157a2df7f2a41487b6a22987f9b1945af433d3`.
- `mensajes-completos.md`: regenerado (versión 6 del documento).
- `AUDITORIA.md`: sección v4.9.0 con URLs, fecha de consulta y citas literales; lista PENDIENTE (17) y correcciones de v6 descartadas.
- Backup previo: `backup/…-pre-v490-2026-12-20.*`.

---

## v4.8.2 - 20/12/2026

**Cierre puntual: enlace 75–79 verificado, importe del viaje común STM, «80 años o más», paréntesis msg 18**

Solo `globalThis.DATOS` y la versión (`VERSION: "4.8.2"`): sin cambios de estilos, lógica ni interfaz.

1. **Msg 85 — enlace 75–79 verificado abriéndolo:** la URL `...entre-75-y-79-anos-inclusive-con-patologias-restrictivas-y` responde OK y su ficha oficial es «Renovación de licencia de conducir categorías A, G1 y G2, entre 75 y 79 años **con examen médico realizado en instituciones habilitadas**» (act. 05/10/2026) — corresponde a la etiqueta «con examen médico en clínica habilitada»; no se cambió. Agregado el renglón en blanco faltante entre esa viñeta y la siguiente. La propia ficha confirma el art. D.554 enlazando a normativa.montevideo.gub.uy/articulo/65474.
2. **Msgs 91–94 — importe del viaje común de referencia:** las fichas oficiales STM ([tarjeta-jubilados](https://montevideo.gub.uy/areas-tematicas/sistema-de-transporte-metropolitano/tarjetas-stm/tarjeta-jubilados), [tarjeta-estudiantes](https://montevideo.gub.uy/areas-tematicas/sistema-de-transporte-metropolitano/tarjetas-stm/tarjeta-estudiantes)) y la página de tarifas solo dicen «el precio de un viaje común» **sin fijar en pesos** el costo de la emisión/reposición ($52 electrónico vs $64 efectivo) → fuera ambos montos; quedó la aclaración «el importe exacto del viaje común de referencia se confirma en el Centro STM». (El dato «$52 = viaje de 1 hora pago con dinero electrónico» sí está confirmado, pero es para el viaje/pospago, no para el costo de la tarjeta.)
3. **Msgs 85, 86, 87:** «mayores de 80 años» → «80 años o más» (coincide con msgs 79, 80, 81, T4 y la escala del 85).
4. **Msg 18:** paréntesis anidado fuera en el párrafo del cronograma 2026 («láminas de seguridad homologadas según Res. 2489/25, con un plazo de 24 horas para remitirla»).

### Verificación

- Script de edición con asserts de conteo (todos pasaron); `node --check` en los 5 scripts inline.
- Validación: 116 mensajes; 116/116 con «Más información: https://...»; todo mensaje con `$` incluye «2026»; cero paréntesis desbalanceados; cero «Política Criminal».
- `mensajes-completos.md` regenerado desde DATOS: 116/116 coinciden texto a texto con la página; ambos HTML idénticos (1462625 B).

### Archivos

- `index.html` / `Mensajes-Intendencia.html`: 1462625 B, SHA-256 `ea1120b758531ffb93eefe0a69cb6d80a24622c709cf4e80091be23de261ce23`.
- `mensajes-completos.md`: regenerado (versión 5 del documento).
- Backup previo: `backup/…-pre-v482-2026-12-20.*`.

---

## v4.8.1 - 20/12/2026

**Parche editorial puntual: DNPC, paréntesis, STM en pesos, importes 2026 y Res. 4377/26**

Solo `globalThis.DATOS` y la versión (`VERSION: "4.8.1"`): sin cambios de estilos, lógica ni interfaz.

1. **DNPC corregida (msg 83):** el Certificado de Antecedentes Judiciales se tramita ante la **Dirección Nacional de Policía Científica** (fuente oficial: gub.uy/ministerio-interior y gub.uy/tramites), no «Política Criminal». Fuera también los paréntesis anidados de msgs 39 (DNIC), 54 (VUCE) y 83 (DNPC).
2. **T12:** el punto de Tarjeta STM Estudiante se alinea con msg 94 (liceos públicos y UTU no exigen beca para la gratuidad; los privados, beca del 100%); el último punto aclara «(en categoría A se mantienen las 15 horas de clase obligatorias, particulares o por academia)».
3. **Msg 95:** fuera la tercera viñeta («Quienes sean estudiantes menores de 20 años con beca de 100%...»).
4. **Msg 94:** viñeta propia para cupos de estudiantes pagos categorías A y B (hasta 100 cupos pagos por mes; mínimo 20 por recarga; validez de 1 año). **Distancia >1 km para becas: NO se agrega** — la página oficial de categorías STM (act. 01/12/2026) no publica requisito de distancia; el criterio «>1 km» solo aparece en el anuncio del piloto de recarga automática de boletos gratuitos (STM, setiembre 2026, redes sociales), no en la ficha oficial.
5. **Msg 80:** corregido el paréntesis sin cerrar de la viñeta del examen práctico (reestructurada sin anidar).
6. **Suspensión de academias (Res. 4377/26):** T11 agrega la nota de que el correo no está habilitado mientras dure la suspensión; msg 8 agrega el plazo verificado en el PDF oficial: **un año a partir del 02/07/2026** («Suspender el otorgamiento de nuevas habilitaciones para Academias de Conducir, por el plazo inicial de un año, a partir del 2 de julio de 2026»).
7. **Importes 2026:** «valor/valores 2026» en msgs 2, 12, 15 (con ajuste en enero), 21, 28, 29, 30, 31, 32, 37, 40, 46, 47, 48, 49, 50, 51, 53, 63, 64, 65, 88, 89, T2 y T4; unificados en msgs 14 y 57; $760/$696 con año en msgs 79, 80, 81, 86 y 87.
8. **Menores:** msg 5 — corte TOS 2027 sin hueco (3% «de menos de USD 19.000»; 4% «entre USD 19.000 y 25.000»; 5% «más de 25.000») y «del valor de mercado sin IVA» en el 2,25%; msgs 91–94 — «un viaje común» equivale a **$52 electrónico/pospago o $64 en efectivo** (página oficial de tarifas STM, act. 31/08/2026); msg 85 — «80 o más: 1»; msg 18 — «Por consultas» fusionado en una sola línea; T5 — «quien rinde de forma particular»; msgs 1, 4, 67 y 100 — sellado 395 sin monto confirmado → «importe a consultar con el área responsable».
9. **URLs oficiales confirmadas** (detalle en `AUDITORIA.md`): CGM 1950 8780, art. D.554 y Decreto 295/026.

### Verificación

- Script de edición con asserts de conteo (todos pasaron); `node --check` en los 5 scripts inline.
- Validación: 116 mensajes; 116/116 terminan con «Más información: https://...»; todo mensaje con `$` incluye «2026»; cero paréntesis desbalanceados; cero «Política Criminal».
- `mensajes-completos.md` regenerado desde DATOS: 116/116 coinciden texto a texto con la página; ambos HTML idénticos (1462619 B).

### Archivos

- `index.html` / `Mensajes-Intendencia.html`: 1462619 B, SHA-256 `30cfad836ce77d320156370a224d5feca08e905d0c1b33a070275b30115c0cf1`.
- `mensajes-completos.md`: regenerado (versión 4 del documento).
- Backup previo: `backup/…-pre-v481-2026-12-20.*`.

---

## v4.8.0 - 20/12/2026

**Edición editorial mayor verificada en la web oficial + «Más información» en los 116 mensajes**

Solo `globalThis.DATOS` y la versión (`VERSION: "4.8.0"`): sin cambios de estilos, lógica ni interfaz.

### Reescrituras completas (5)

- **Msg 5 (exoneración eléctricos):** TOS 2026/2027 — 0 km 3% (<USD 19.000) / 4% (19.001–25.000) / 5% (>25.000) desde enero 2027; empadronados 2026 mantienen 3% sobre valor 0 km sin IVA; hasta 2025, 2,25%.
- **Msg 85 (renovación de licencia):** escala de vigencia por edad del art. D.554 completa (amateur y profesional, tope de los 75 años); convenios 3.1.1 no bloquean, 4.2.1 se abonan completos.
- **Msg 92 (STM Jubilado):** pasividades BPS / Fuerzas Armadas / Policial, topes $24.024 / $37.752 (2026), escala oficial STM de emisión y reposición, tarifas $14 / $23 (ajuste del 05/01/2026).
- **Msg 94 (STM Estudiante):** gratuidad solo en líneas urbanas, categorías A/B por edad y beca, cupos mensuales, escolares (túnica y moña públicas / uniforme + distintivo «escolar» privados), escala STM.
- **Msg 104 (multas):** descargo 10 días desde la notificación (IM) / 10 corridos (MTOP); Decreto 295/026 (25/11/2026, modifica art. 7 del Decreto 303/023): 50% al contado antes de la 1.ª cuota de patente del año siguiente, excluidas faltas graves de seguridad vial; régimen extraordinario Sucive 2026 (50% / 30%, 5 cuotas bimestrales sin interés y sin entrega inicial).

### Correcciones puntuales (~40 mensajes)

- Plazos: descargos «10 días» sin «hábiles» (msgs 27, 72, 104); permiso SOA «5 días corridos» (msg 15).
- Taxímetros (msg 18): cronograma 2026 cerrado el 24/07/2026; consultas a administracion.transporte@imm.gub.uy y 1950 internos 9280/9276/9272; LATU desarrollado.
- Ingreso a Atención a la Ciudadanía: por Soriano 1372 (msgs 10, 38).
- Guinche (msg 97): teléfono oficial del Centro de Gestión de Movilidad 1950 8780 (era 5100); consulta de multas en Sucive / consultainfracciones.
- Año de vigencia en importes: $362, $336, $329, $1.271,09, $760, $270, $1.301, $2.393, $2.627, $3.032/$1.082/$593, $5.084,34, $3.304,82 + $41.826, $1.675 (msgs 1, 4, 6, 7, 11, 18, 19, 23, 24, 34, 39, 41, 42, 56, 57, 62, 66, 79–83, 86, 87, 90, T7).
- Siglas desarrolladas: SUCTA, TOTID, DNIC, DNPC, VUCE, STX/STU/SES, DIV.
- Trato «usted» en msgs 79 y 81 (quedaba voseo); requisitos del práctico con vehículo particular (msgs 79, 80: acompañante mayor de 21 años, licencia de igual o superior categoría con 2 años de antigüedad).
- STM: msg 93 escala oficial de reposición; msg 95 «e ingresos por debajo de los topes» + fecha de tarifas; msg 102 fecha de tarifas.
- Msg 8: el correo de registro de academias no está habilitado durante la suspensión (Res. 4377/26).
- Encabezados «Importante» fuera (msgs 33, 71, T5).
- Costos no publicados por la fuente oficial → «consultar con el área responsable» (msgs 68, 74, 78).
- T5: la academia no es obligatoria en A (15 horas también particulares) ni en G1/G2; T12: refrendo G1 por patria potestad (padre y madre) o tutela (tutor), fuera línea de escolares y «Registro de Conductores».

### «Más información» en los 116

- Los 116 mensajes terminan ahora dentro de su texto con `Más información: <URL oficial>` (el enlace específico del trámite, campo `link`/`fuente` de DATOS).

### Verificación

- Edición por script con reemplazos exactos y assertion de conteo (falla si algún texto difiere del esperado); `node --check` en los 5 scripts inline; DATOS re-parseado como JSON válido.
- `mensajes-completos.md` regenerado desde DATOS: 116/116 mensajes coinciden texto a texto con la página; `index.html` y `Mensajes-Intendencia.html` idénticos byte a byte (1461309 B).

### Archivos

- `index.html` / `Mensajes-Intendencia.html`: 1461309 B, SHA-256 `9dd7271a5b7596c82853e24c1f4430df6832b2fe8f5de2a57af5ba451452a28a`.
- `mensajes-completos.md`: regenerado (versión 3 del documento).
- Backup previo: `backup/…-pre-v480-2026-12-20.*` (index, Mensajes-Intendencia, md, AUDITORIA, CHANGELOG).

---

## v4.7.3 - 20/12/2026

**Auditoría de contenido trámite por trámite + `mensajes-completos.md` regenerado**

- Verificación de los 98 URLs únicas de los 116 mensajes: **95 respondieron HTTP 200**; las 3 restantes (`habilitacion/ambulancias`, `exoneracion/patente-vehiculos-electricos`, `solicitud/rebaje-de-cordon`) devolvieron la página de error temporal del sitio al fetch directo, pero están confirmadas como fichas oficiales vigentes vía índice de búsqueda. **Ninguna URL muerta.** Los links del md viejo ya coincidían 100% con la página.
- `mensajes-completos.md` **regenerado desde los datos de la página** (fuente única de verdad): 116 mensajes (104 + T1–T12; el T12 faltaba en el md), textos exactos, títulos realineados a la v4.7.0 (23 títulos viejos corregidos), auto-verificación: re-parse 116/116 secciones coinciden con la página.
- Contenido: nada cambiado en la página (su contenido ya venía verificado contra fichas oficiales el 17/12, v4.7.0). El TOS 2026 (PDF oficial) re-confirma las alícuotas de elétricos del msg 5 (3% 0 km / 2,25% usados al 31/12/2025).

### Archivos

- `mensajes-completos.md`: regenerado (v2). `index.html`/`Mensajes-Intendencia.html`: sin cambios (SHA v4.7.2 `c262064c.`).

---

## v4.7.2 - 20/12/2026

**Limpieza de código muerto + reglas endurecidas**

- Borrado `faq.js` completo (481 líneas): la sección «Preguntas frecuentes» fue reemplazada por «Guía rápida» (v4.x) y su UI no existe en el HTML; el script quedaba inerte. Arranque movido a un script propio de 4 líneas (`initApp()`), que además pasa a ejecutarse DESPUÉS de sync.js (los wrappers de sync quedan activos desde el inicio).
- Borrada la sección 11 «Respaldo JSON» (~160 líneas): exportar/importar/restaurar-todo/intentarCargarRespaldo — sus botones no existen en el HTML (dead). `wireRespaldos` queda solo con los botones vivos (Eliminados, PDF multas). Se fue el fetch 404 de `ediciones-mensajes.json` en cada carga.
- `firestore.rules`: `delete` de `perfiles` bloqueado (la página nunca borra docs remotos — `eliminarPerfil` es solo local; abierto permitía borrar el perfil de otro si se conocía su id). Desplegado y verificado por REST: delete → 403, get/create → 200. Queda un doc `perfiles/p_auditcheck` con placeholder inofensivo (no borrable por diseño).

### Verificación

- `node --check` 5 scripts; Playwright: 116 tarjetas, overlay/initApp OK, panel Eliminados OK, crear perfil + favorito + renombrar/cambio de pass conservando datos. Consola: solo favicon 404 (el 404 de ediciones-mensajes.json desapareció).

### Archivos

- `Mensajes-Intendencia.html` / `index.html`: 1441636 B, SHA-256 `c262064c24e4361f16e474db54f85ec47f121add02ad713001e0c46f400daf5f`.
- Backup previo: `backup/…-pre-audit-2026-12-20.html` (v4.7.1 incluido en el mismo día).

---

## v4.7.1 - 20/12/2026

**Auditoría de código: 5 correcciones (pérdida de datos, sesión rota, eliminación, importación)**

### Correcciones

1. **`eliminarPerfil` borraba la clave equivocada** (`"perfil-activo"` en vez de `im-perfil-activo`): al borrar el perfil activo, el nombre viejo quedaba activo y al recrear un perfil con el mismo nombre reaparecían datos fantasma. El toast además se perdía tras el `reload()`.
2. **Renombrar + cambiar contraseña del perfil activo perdía todos sus datos**: `persistir()` re-cifraba al prefijo viejo y los datos movidos quedaban cifrados con la clave vieja; al desbloquear, `entry.s === det.s` quitaba el fallback `keyVieja` y los envelopes no se descifraban (descarte silencioso de favoritos/votos/ediciones). Fix: cambiar el prefijo activo ANTES de re-cifrar, y bloquear renombrar a un nombre ya existente.
3. **Sesión persistente (v3.1.1) rota — eliminada la auto-entrada**: re-entrar sin contraseña dejaba `MEM`/`KEY_PERFIL` vacíos; la página mostraba datos por defecto y cualquier cambio pisaba EN CLARO los datos cifrados reales. AES-GCM no se puede re-derivar sin la contraseña: ahora entrar siempre la pide.
4. **`importarPerfil` escribía claves arbitrarias del archivo** (podía pisar claves globales: `im-perfiles`, `im-pines`, sesión…): restringido a claves con prefijo `p:` (las del propio perfil).
5. **Textos que prometían funciones inexistentes**: la "Info" de respaldo instruía exportar/importar unos botones que ya no existen (ahora explica el sync de perfiles); nav «Preguntas» → «Guía» (la sección es «Guía rápida»).

### Verificación

- `node --check` en los 5 scripts; Playwright (aislado): 116 tarjetas, favorito cifrado (envelope `__e`), recarga pide contraseña (fix 3), desbloqueo OK, **renombrar + cambiar contraseña conserva los datos (fix 2)**, eliminar deja estado limpio con `im-perfil-activo` borrado (fix 1). Consola: solo los 404 conocidos (favicon, `ediciones-mensajes.json`).
- **Incidente durante la prueba**: la página alcanzó el Firestore de producción (reglas abiertas, sin auth): se crearon docs `perfiles` de prueba (borrados vía REST, verificado 404) y escrituras a `lista/global`; la lista real quedó intacta (`yo, Japon, 3`, verificada por REST). Quedan entradas de prueba en `global_log` (append-only, no borrables). Refuerza el riesgo ya documentado de las reglas abiertas.

### Archivos

- `Mensajes-Intendencia.html` / `index.html`: 1467842 B, SHA-256 `64D8A007AFC031A4E4A50BA5E4F5086ECE3763FDADB118A3BD4561FA568EBC65`.
- Backup previo: `backup/…-pre-audit-2026-12-20.html` (v4.7.0, SHA `fc474ed3.`).

---

## v4.7.0 - 17/12/2026

**Correcciones de contenido (REVISION 14/12) + realineación de 23 títulos + nuevo T12**

### Contenido (verificado contra fichas oficiales el 17/12/2026)

- 🔴 Msg 79 (licencia A): «15 horas de clase, de forma particular o por academia», válidas desde la fecha de la solicitud (las clases tomadas antes no se computan) + exoneración del teórico con licencia vigente (G1, G2 o H). Fuente: ficha oficial cat. A (act. 21/10/2026).
- 🔴 Msg 81 (G2): no se exige academia (particular o academia); acompañante mayor de 21 con licencia de igual o superior categoría y 2 años de antigüedad; exoneración del teórico con licencia vigente. Fuente: ficha G1/G2 (act. 21/10/2026).
- Msg 8: suspensión vigente = Resolución 4377/26 (reemplaza a 2069/24); alcanza solo a academias nuevas. Fuente: ficha academias (act. 17/12/2026).
- Msg 5: tope USD 100.000 para la exoneración total 2018–2019 (Acta 48/2018 SUCIVE).
- Msg 4: costos de chapas particulares ($5.084,34 / $3.304,82).
- Msg 85: la vigencia la determina el examen médico (no a voluntad) + entregar todas las licencias al renovar. Fuente: ficha renovación (act. 16/12/2026).
- Msg 60: unificado «180 días corridos desde el inicio del trámite» (coherente con 61 y 79).
- Msg 2: «Los importes se ajustan en enero de cada año».
- Msg 3: eliminado párrafo duplicado de la agenda telefónica.
- STM (tarifas oficiales, ajuste 05/01/2026, página act. 31/08/2026): msgs 91/92/94 agregan valores de viaje (1 hora $52, 2 horas $78, metropolitano $80; efectivo $64/$97; jubilado A $14 / B $23; estudiante A $28,50 / B $39,90; devolución $2 por boleto a frecuentes). Msg 94: becas 100% (menores de 18 1.er ciclo / menores de 20 2.º ciclo) + escolares gratis lun–sáb 6–19 con uniforme. Msg 93: recuperación de saldo pasadas 72 h de la denuncia (FAQ oficial). Msg 95 reescrito: no existe tarjeta STM exclusiva para mayores de 70 (requisitos de jubilado 55/60 + topes $24.024/$37.752). Msg 102: $52 la hora + recordatorio 5 min antes + compra hasta 5 días antes + AncaPuntos SMS 6006. Msg 97: guía al buscador de multas para el monto.

### Integridad de datos (bug encontrado en esta pasada)

- 23 tarjetas (91–104 y T1–T10) tenían el campo `tramite`/`titulo` desalineado respecto de su texto/link (títulos de otros trámites) → realineados con los temas correctos (coinciden con texto+link+REVISION) y `fuente` alineada con `link` (el pie de tarjeta enlaza `fuente`).
- Nuevo **T12 «Trámites para personas de 16 y 17 años»** (armado solo con datos ya verificados del catálogo: G1 desde 16 con autorización parental, STM Estudiante, escolares gratis, representación legal de menores).
- Contadores estáticos 112 → 116 (hero + píldora).

### Verificación

- `node --check` en los 5 scripts (ambos archivos).
- Navegador (http://localhost:8791): 116 tarjetas de catálogo (+4 paneles UI con clase .card), títulos y textos de 79/81/8/95/102/T12 correctos, hero «116 trámites», fuente del 91 = tarjeta-comun. Sin errores de consola (solo 404 de favicon y del JSON opcional de ediciones, comportamiento previo).

### Archivos

- `Mensajes-Intendencia.html` / `index.html`: 1466929 B, SHA-256 `fc474ed3a64b07d6bd27e47c34317ed06842906db4af78f04e08e820e0edcef1`.
- Backup previo: `backup/Mensajes-Intendencia-pre-revision-2026-12-17.html` (v4.6.0, SHA `d927fe40…`).

---

## Infra — 17/12/2026

**Reglas de Firestore simplificadas y desplegadas**

- `firestore.rules` reescrito con comentarios: permissions mínimas por colección
  (`perfiles`: get/create/update/delete, sin list · `errores`: solo escritura ·
  `lista`: get/create/update del doc único, sin list/delete · `global_log`: append +
  lectura para revisión, sin update/delete).
- Desplegadas con Firebase CLI (`firebase deploy --only firestore:rules --project
  mensajes-intendencia`) y verificadas por REST con la API key web: create/get/delete
  de `perfiles` → 200; `list` de `perfiles` y lectura de `errores` → 403 (bloqueado
  como está diseñado); `list` de `global_log` y get de `lista/global` → 200.
- *Por qué:* reglas coherentes con lo que la página realmente usa (sync.js: getDoc/
  setDoc/onSnapshot de un solo doc, addDoc a global_log), sin permisos de más.

---

## v4.6.0 — 14/12/2026

**Consolidación sin Respuesta breve + viñetas "-" + precio verificado**

- Se adopta la consolidación de 115 mensajes SIN bloques "Respuesta breve" (según indicación).
- Viñetas cambiadas de "*" a "-" en la página web (639 viñetas).
- Precio verificado en la web oficial: Aspirante $2.393, Ausente $696, Examen médico $760 (fichas IM actualizadas 21/10/2026 y 25/09/2026). El $2.360/$686 del PDF viejo estaba desactualizado.
- Enlaces: 116 URLs únicas verificadas, todas resuelven (200/301/302).

### Archivos
- `Mensajes-Intendencia.html` / `index.html`: 1467261 B, SHA-256 `d927fe402847c3e4e6de31dbb78699f8648dc77d6072c3c58891805b42f4e74b`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` actualizados.

## v4.5.1 — 14/12/2026

**Segunda auditoría: corrección de enlaces 404**

- T1/T11: `areas-tematicas/movilidad` → `area-tematica/movilidad` (resuelve 200).
- T5: enlace de tránsito inexistente → listado oficial de academias habilitadas (PDF 08/2025).
- Verificación de enlaces: muestra representativa resuelve 200; precios consistentes.

### Archivos
- `Mensajes-Intendencia.html` / `index.html`: 1487712 B, SHA-256 `4899055fff79af1dbdb54ebd7883d0736f58ad1604aa83caaa956202d64cf95b`.
- `AUDITORIA.md` generado con hallazgos y pendientes.

## v4.5.0 — 14/12/2026

**Reestructuración call-center + verificación de fuentes oficiales**

- Versión breve ("Respuesta breve") agregada a los 115 mensajes para respuesta rápida del operador.
- G1 (msg 80): autorización de menores de 18 precisada según normativa 65170 (patria potestad/tutoría, libreta de matrimonio, partida o tutela).
- Msg 104: agregado régimen extraordinario 2026 de Sucive (bonificación de multas hasta 50%/30%).
- Verificación contra fuentes oficiales (IM, Sucive, normativa vigente).

### Archivos
- `Mensajes-Intendencia.html` / `index.html`: 1487559 B, SHA-256 `fd9eddfde0227c273b18519e95c2791d2d37f3d3bcc8068e3d3e19fbe4a81431`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` actualizados.

## v4.4.1 — 14/12/2026

**Corrección de escape de `$`**

- 9 mensajes: `\$` → `\$` (6, 46, 56, 62, 82, 83, 91, 92, T7).
- Msg 85: escape de ambos `$` en `(\$1.082, o \$593 con diabetes)`.

### Archivos
- `Mensajes-Intendencia.html` / `index.html`: 1461779 B, SHA-256 `bf98e2e527e85d6d086e8d42e51b87557546c36709d60907ecec7432364c4dda`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` actualizados.

## v4.4.0 — 14/12/2026

**5 correcciones puntuales sobre v11**

1. Etiquetas de categoría: `$$` → `[Categoría]` en los 115 mensajes.
2. Escape de `$` en mensajes 6, 46, 56, 62, 82, 83, 85, 91, 92, T7.
3. Msg 85: URLs oficiales 75–79 años (dos enlaces, no uno truncado).
4. Msg 23: "hiles" → "hábiles".
5. Msg 89: precisión firma CRA vs certificado presuntos herederos.

### Archivos
- `Mensajes-Intendencia.html` / `index.html`: 1461799 B, SHA-256 `dc0ffd61b8985ea9883b67c2252f5e94f434f8fb4d777e78ce5383a99c51b9ef`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` actualizados.

## v4.3.0 — 14/12/2026

**Catálogo completo v11 adoptado**

- Se adopta `cat_logo_completo_im_movilidad_115_mensajes_v11.md` como versión del proyecto.
- 115 mensajes (104 numerados + T1–T11), 0 duplicados, 0 etiquetas internas, 0 contenido tras "Más información:", 0 corchetes huérfanos.
- Categorías actualizadas en formato `$$` del markdown maestro; HTML conserva categoría en texto plano.

### Archivos
- `Mensajes-Intendencia.html` / `index.html`: 1461425 B, SHA-256 `b1f8b666fce18a9177d55049d00a056ddd6e8518afa5b72e9e226f859b3332b6`.
- `mensajes-completos.md` (maestro) y `mensajes-para-reescribir.md` actualizados.

## v4.2.0 — 14/12/2026

**Archivo Reparador Maestro v9→v10**

- Parte 1: 18 (plazo 24h láminas), 45 (eliminada viñeta deuda), 70 (constancia domicilio + 3 días hábiles).
- Parte 2: 82–96 reconstruidos (G3prof enlace, profesional $2.393, ACU 1 foto, renovación 56/75/80, embajada/consulado, homologación 1 año, título inscripto, STM común/jubilado/estudiante/mayor 70/pase libre); 102 con vías oficiales + Día del Centro.
- 97–101, 103, 104 intactos.
- Parte 3: T10 con constancia domicilio + 3 días hábiles.

### Archivos
- `Mensajes-Intendencia.html` / `index.html`: 1459496 B, SHA-256 `088e3fe2ec7facb2e067e76fbc448d5ee98038689d41e4465ca71f841cd74a01`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` actualizados.

## v4.1.0 — 14/12/2026

**Correcciones v9: restauración de trámites 82–104 y enlaces T4/T5**

- Mensajes 1–81 intactos.
- 82 (G3): eliminado teórico y acompañante; examen médico IM + práctico.
- 83 (profesionales): edades/antigüedades reales por categoría + Certificado de Antecedentes Judiciales (DNPC); costos $2.627/$3.032 + $760.
- 84: restaurado Permiso Internacional de Conducir (ACU).
- 85: eliminada tarifa inexistente $456.
- 86: eliminada mención a Italia (solo España); costos $2.393/$2.627.
- 87: URL oficial de reválida del interior.
- 88: ITV obligatoria ≥5 años; costo $1.779,52.
- 89–104: restaurada secuencia original (sucesión, desafectación SDI, STM común/jubilado/extravío/estudiante/mayor 70/pase libre, liberación guinche, habilitación escolar/taxímetro, transferencia permiso, cartón discapacidad, estacionamiento tarifado, patente, multas).
- T4/T5: enlaces oficiales (sin URLs inventadas).

### Archivos
- `Mensajes-Intendencia.html` / `index.html`: 1456369 B, SHA-256 `c3917c4bf2b06d2dab064ee3c6c2ffcae5d90d1fed420c14fa7c2b673dbe9b22`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` actualizados.

## v4.0.0 — 14/12/2026

**Catálogo definitivo v8 adoptado como versión de producción**

Se adopta `cat_logo_definitivo_de_115_mensajes_v8` como versión final: 115 mensajes (104 numerados + 11 transversales T1–T11), verificados sin duplicados, sin etiquetas internas, sin contenido después de `Más información:`, sin corchetes huérfanos ni URLs partidos.

### Archivos
- `Mensajes-Intendencia.html` / `index.html`: 1461464 B, SHA-256 `e43ba64dcb42a933ebc49070c7ebca408de24cc02a18ca9eb986712b53add361`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` actualizados al catálogo definitivo.

## v3.9.0 — 14/12/2026

**Reparación final según guía de errores residuales v6**

- 6 correcciones de contenido (41, 82, 83, 86, 88, 93): duplicados eliminados, requisitos de edad/antigüedad G3 y profesional corregidos, regla de países sin convenio completada, requisitos de transferencia reincorporados, texto repetido de STM eliminado.
- Aperturas estándar homogeneizadas en 10 mensajes (5, 62, 82, 83, 85, 86, 87, 88, 91, 94).
- Los demás 105 mensajes quedan intactos.

### Archivos
- `Mensajes-Intendencia.html` / `index.html`: 1454487 B, SHA-256 `228fd48905a972a4c4c84fea7a83b50ecc8e6fde4cd0dd10f7fb9a48c09528d8`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` regenerados.

## v3.8.0 — 14/12/2026

**Reparación final según guía de errores residuales v5**

- 11 mensajes reescritos limpios (5, 41, 62, 82, 83, 85, 86, 87, 88, 91, 93, 94): sin contradicciones ni párrafos repetidos al pie.
- Saltos de línea partidos unidos en 19 mensajes; salto faltante agregado en el mensaje 81.
- Los otros 104 mensajes quedan intactos.

### Archivos
- `Mensajes-Intendencia.html` / `index.html`: 1452605 B, SHA-256 `ed5896d80d4d26bef2243ae0e1b6824c4c42f472022c2d324489ad9fcbee80fe`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` regenerados.

## v3.7.0 — 14/12/2026

**Reparación final según guía de errores residuales v4**

### Cambio

- Bloque A: eliminados bloques duplicados al pie en 14 mensajes (2, 3, 5, 18, 37, 61, 62, 82, 83, 85, 88, 91, 93, 94).
- Bloque B: removidos corchetes huérfanos en 10 URLs SAE (63, 64, 67, 70, 71, 88, 89, 90, 101, 102).
- Bloque C: corregidos errores tipográficos y URLs desactualizadas en 41, 70, 71, 86, 87, T1.

### Archivos

- `Mensajes-Intendencia.html` / `index.html`: 1463690 B, SHA-256 `c2cd291b59995d7a...`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` regenerados.

## v3.6.0 — 14/12/2026

**Reparación final según guía de errores residuales**

### Cambio

- Bloque A: fusionadas 14 notas del pie dentro del cuerpo (mensajes 2, 3, 5, 18, 37, 61, 62, 82, 83, 85, 88, 91, 93, 94).
- Bloque B: reparadas 12 URLs rotas o duplicadas (mensajes 63, 64, 67, 70, 71, 79, 88, 89, 90, 101, 102, T1).
- Bloque C: incorporados 5 ajustes normativos pendientes (mensajes 41, 79, 80, 86, 87).
- Eliminadas todas las etiquetas internas (**Corrección:**, **Tenga en cuenta:**, etc.).

### Archivos

- `Mensajes-Intendencia.html` / `index.html`: 1468674 B, SHA-256 `776fb6ae640a70de51fd6a7bf680812f24fdb463cf2bd4b0263be2b5d8351e1d`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` regenerados.

## v3.5.0 — 14/12/2026

**Aplicación de la Súper Guía de Corrección y Validación (115 trámites)**

### Cambio

- Se aplicaron las 7 reglas de calidad de la Súper Guía:
  1. Reparación total de enlaces (todos en una sola línea continua).
  2. Cero notas internas o metadatos.
  3. Omnicanalidad en trámites con agenda IM (WhatsApp 099 019 500, 1950 4000 opción 2, agenda web).
  4. Regla de multas y convenios en licencias (3.1.1 no bloquea, 4.2.1 se abona al 100%).
  5. Distinción exacta del examen médico (clínica privada vs IM $760).
  6. Requisitos previos (app Sucive, lentes de armazón).
  7. Lenguaje claro con siglas explicadas.
- Se aplicaron las correcciones normativas de la Sección 2 a los mensajes 2, 3, 5, 18, 37, 41, 61, 62, 79, 80, 82, 83, 85, 86, 88, 91, 93 y 94.
- Se reemplazaron todos los enlaces rotos o partidos usando las URLs exactas de la Tabla Maestra (Sección 3) y los enlaces de agenda SAE limpios (Sección 4).

### Archivos

- `Mensajes-Intendencia.html` / `index.html`: 1.463.737 B, SHA-256 `4a990ad10100320fb023f9355b967f9d62a9457bcb4339fae978244bfa48c27d`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` regenerados (115 mensajes, 181.557 B).

## v3.4.0 — 14/12/2026

**Reemplazo del catálogo 60–104 y transversales por la Parte 2**

### Cambio

- Se reemplazaron los trámites **60–104** y los **transversales** por los de la auditoría Parte 2 (PDF): el catálogo ahora tiene **104 numerados + 11 transversales (T1–T11) = 115 mensajes**.
- Los trámites **1–59** se mantienen (coinciden con la Parte 1 y quedan con sus textos «final aprobado»).

### Archivos

- `Mensajes-Intendencia.html` / `index.html`: 1.462.803 B, SHA-256 `914e3f4c71753475014fb9b8617821247dcf9ebc3dfacacd71df38011796303b`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` regenerados (115 mensajes).

---

## v3.3.0 — 14/12/2026

**Reescritura final según la auditoría Parte 1 + Parte 2 y los 6 criterios de calidad**

### Cambio

- Se aplicaron los **6 criterios de calidad** de la nueva auditoría (Base de Conocimiento — Parte 1, y Auditoría — Parte 2):
  1. **Cero notas internas** o metadatos de auditoría en los mensajes al ciudadano.
  2. **Omnicanalidad** explícita (WhatsApp 099 019 500, teléfono 1950 4000 opción 2 y agenda web) en los trámites con agenda del Registro Vehicular y de Conductores, aclarando que los cupos se habilitan diariamente a las 8:00 h.
  3. **Regla de convenios actualizada** (Decretos 303/023 y 18/026): los convenios por circular sin libreta (3.1.1) no bloquean licencias; la alcoholemia/drogas (4.2.1) se abona en su totalidad.
  4. **Siglas explicadas** en su primera mención (DIV, SOA, UAT, e-Notificaciones, VUCE, STU/STP, etc.).
  5. **App Sucive y edad mínima** recordadas en los trámites de licencias.
  6. **Coherencia** de categoría, enlace de agenda y enlace de información.
- Los trámites **1–59** adoptan los textos «final aprobado» de la Parte 1; los **60–104 y los transversales** se limpiaron con los mismos criterios manteniendo el catálogo vigente.

### Archivos

- `Mensajes-Intendencia.html` / `index.html`: 1.475.559 B, SHA-256 `d8c8f770198fd2af5233d2ed1a58370054b85d795d5d02bf400520e5bf1eeb9f`.
- `mensajes-completos.md` y `mensajes-para-reescribir.md` regenerados.

---

## v3.2.0 — 14/12/2026

**Reescritura de los 112 mensajes según la auditoría de diciembre de 2026**

### Cambio

- Se reescribieron los **104 mensajes numerados y los 8 transversales** aplicando las correcciones y recomendaciones de la auditoría (`auditoria_112_mensajes_dic2026.md`).

### Correcciones prioritarias

- **T1:** código excluido 3.1.2 (no 3.1.1); se agregan 21.3.1 (equipos electrónicos con respaldo fotográfico) y siniestros con lesionados/fallecidos; se retiró la regularización automática no confirmada.
- **#5:** TOS SUCIVE 2027 distingue 0 km y usados; no hay tasa única del 2,25%.
- **#21:** casos de hurto (Rec. 4332/16) y reparación de chasis. **#26:** atención sin agenda; cambio de artículo solo con licencia vigente. **#34:** cronograma 2026 vencido. **#36:** señalización aparte (importe no publicado). **#37:** casos especiales (remate, aseguradoras/BSE/OSE, no municipal, menores, fallecido). **#60:** formato $1.525,30. **#64:** ajuste cuatrimestral. **#74:** Contralor de Conductores. **#99:** hurto/extravío vs deterioro Mercosur.
- **T2:** hasta 36 cuotas en UR o 60 en UI (DNT); Av. 18 de Julio 1360, piso 1½. **T3:** art. 32 Ley 19.824; no automática. **T5:** sin monto único; TOS 2027 (6 cuotas impares, 10%+10%). **T8:** IRAE/IMEBA + inmobiliaria/patente; SOA y representación. **T9:** plantas no universales. **T11:** umbral de fiscalización electrónica.

### Transversal

- Se neutralizó el bloque de agenda genérico copiado (67 mensajes + T2/T3/T8) y las agendas de licencias pasan a «todos los días 8:00» (#82, #94, #95, #96, #100, #102, #103).
- Se completaron representación/terceros, titulares no municipales, menores, fallecidos y vendedor particular/leasing; se suavizaron afirmaciones no respaldadas por la ficha (confidencialidad, GPS, gratuidad, horarios).

### Verificado

- node --check en los 5 scripts; navegador carga la página (126 tarjetas); DATOS coincide con los rewrites; backup en `backup/…-pre-rewrit-2026-12-14`.

---

## v3.1.3 — 13/12/2026

**Perfiles: iconos, video, contraseña, sesión, eliminación + limpieza de Firestore**

### Nuevo

- **Icono del perfil:** subir imagen o elegir entre **38 logos** predefinidos; **color del logo** y **color de fondo del círculo** personalizables (swatches en vivo); avatar por perfil (topbar + grilla).
- **Video «Guía rápida»** (`guia-rapida.mp4`) en modal, abierto por «Ver guía rápida» (abajo a la izquierda + menú de perfiles).
- **Sesión persistente:** tras recargar sigue abierto (TTL 30 min).
- **Eliminar perfil** con advertencia.

### Fix / seguridad

- **Avatar por perfil** (antes se leía del activo → se compartía entre perfiles).
- **Editor exige la contraseña actual** para cambiar logo/nombre/contraseña.
- **Contraseña libre** (sin mínimo) reemplaza al PIN numérico.
- **Sync tiempo real** (onSnapshot) + lista compartida LWW REPLACE.

### Limpieza (13/12/2026)

- **Borrados todos los perfiles de Firestore** (23 docs) + `lista/global`; reglas: `delete` permitido en `perfiles`/`lista` (list temporal para la limpieza, luego revertido a false). La página arranca de cero.

---

## v2.9.0 — 12/12/2026

**Log global de cambios (revisión general sin PIN)**

### Nuevo

- **Colección `global_log`**: cada cambio que hace cualquier perfil (fav, voto, edición, eliminación, orden, depto, error) se sube en claro con `{ts, perfil, tipo, detalle}`. Reglas: create desde la página, read para revisión (el asistente puede ver el historial general de todos los perfiles sin necesidad de los PIN). *Por qué:* pedido del usuario — que se pueda ver el historial general, no el de cada perfil.
- Los **datos de cada perfil** (favoritos, ediciones, votos) siguen cifrados por perfil; solo el *registro de cambios* es el canal de revisión general.

### Fix

- **`window_FB` no exponía `addDoc`/`collection`**: el log global y los errores públicos nunca se enviaban (fallsilencioso). Corregido; ahora ambos sí llegan a Firestore.

### Verificado

- node --check 5 scripts; navegador: fav → documento en `global_log` leído por REST sin PIN (`{tipo:'fav', detalle:'Favorito agregado: Rebaje de cordón', perfil:'yo'}`); reglas desplegadas (global_log create/read).

---

## v2.8.0 — 12/12/2026

**Cambios completos en la nube + UI más profesional**

### Cambio

- **Todo lo que hace el perfil se registra en «Cambios»**: eliminaciones, restauraciones, mover arriba/abajo, ediciones de mensajes de departamentos, errores reportados (además de favoritos, votos y ediciones de trámite). *Por qué:* pedido del usuario — que nada se registre "en otro lado".
- **«Cambios» nunca se borra**: se quitó el tope de 80 entradas. «Descartar» ya no elimina la entrada: la marca como descartada (atenuada) y ofrece «Recuperar» para revertirla. *Por qué:* que cualquier acción pueda recuperarse.
- **Sync en la nube de cambios y errores**: el snapshot cifrado del perfil ahora incluye `im-cambios` e `im-errores`; se sincronizan entre dispositivos por perfil (aislado por perfil). *Por qué:* que el usuario y el asistente puedan ver la historia de cualquier perfil desde la nube.

### Nuevo

- **Hero simplificado**: fuera el badge "Atención al público" y la grilla de 6 métricas; queda título + bajada + botones + una línea de métricas. *Por qué:* pedido del usuario (menos info, más profesional).
- **«Errores» rediseñado**: formulario con tipo+trámite en fila, textarea más grande, botón «Enviar para revisión», listado con badge de tipo, trámite y fecha.
- **Guía rápida reescrita** en 6 pasos simples.

### Fix

- **Topbar**: el texto de la marca ya no se trunca ("M."/"I..."); debajo de 900px se oculta y queda solo el logo IM.
- **Tag "Pendiente de validar"** eliminado (tarjetas y licencias).
- **Sección Changelogs eliminada** de la página (sección, nav, footer, datos y render); la historia queda en `CHANGELOG.md`.
- **Tema claro** con fondos y bordes refinados.

### Verificado

- node --check 5 scripts; navegador: eliminar→Cambios, descartar→marcado+restaurado, recuperar→re-aplicado, fav→Cambios, 102 entradas sin tope; hero sin eyebrow/grid; guía 6 pasos; errores con fila+badge+botón; brand-text oculto a 764px; vars del tema claro; snapshot incluye im-cambios/im-errores; "Pendiente de validar" 0 ocurrencias.

---

## v2.7.0 — 12/12/2026

**Protección real: cifrado en reposo + botón de perfil con avatar**

### Nuevo

- **Cifrado en reposo**: los datos del perfil se guardan cifrados (AES-GCM 256, clave derivada del PIN con PBKDF2 100.000 iteraciones y salts determinísticos de nombre+PIN); el localStorage queda solo con ciphertext y los valores claros viven en memoria mientras el perfil está desbloqueado. El PIN se guarda **hasheado**, nunca en claro. *Por qué:* el candado blando dejaba los datos legibles para quien tuviera acceso al dispositivo.
- **Sync cifrada**: el snapshot que sube a Firestore va cifrado (`datosC`); al bajar se descifra con la clave del PIN (los documentos viejos en claro aún se bajan por compatibilidad y se re-suben cifrados). *Por qué:* que el sync no exponga datos en la base.
- **Botón de perfil con avatar** reemplaza al dropdown de la barra superior (iniciales + color del perfil); el click abre la pantalla de perfiles, que pide el PIN del destino. *Por qué:* pedido del usuario (fuera la flecha fea).

### Cambio

- Renombrar un perfil ahora **mueve sus datos** del prefijo viejo al nuevo; cambiar el PIN **re-cifra** todo y exige estar dentro del perfil.

### Fix

- **Migración automática** al desbloquear: datos y PIN en claro se cifran/hashean; salts aleatorios de versiones intermedias se normalizan a determinísticos re-cifrandose. Sin `crypto.subtle` (navegador muy viejo) la página sigue funcionando en modo legacy plano.

### Verificado

- node --check 5 scripts; navegador: perfil nuevo (PIN hasheado, envelope en localStorage), recarga bloqueada → PIN malo rechaza → PIN bueno desbloquea; migración legacy; sync A→B cifrada (B descifra con mismo nombre+PIN); Firestore solo guarda `datosC`; docs de prueba borrados.

---

## v2.6.1 — 12/12/2026

**El dropdown de perfiles ya pide el PIN**

### Fix

- **Cambiar de perfil desde el dropdown de la barra superior ahora pide el PIN del perfil destino** (igual que la pantalla de entrada); si se cancela o el PIN falla, se vuelve al perfil anterior. *Por qué:* el dropdown era una ruta legacy que saltaba el candado del PIN (se cambiaba de perfil sin contraseña). Verificado en navegador: PIN correcto cambia, PIN malo muestra error y revierte.

---

## v2.6.0 — 12/12/2026

**Sync online (Firebase): perfiles cross-device y errores sin cuenta**

### Nuevo

- **Sincronización de perfiles entre dispositivos** con Firebase Firestore (proyecto `mensajes-intendencia`, plan Spark): el mismo nombre + PIN deriva el mismo documento (`perfiles/p_<hash>`); al activar el perfil se baja lo más reciente (gana el último cambio por timestamp, clave `im-sync-ts`) y cada cambio local se sube con debounce de 1,5 s. *Por qué:* GitHub Pages es estático (sin servidor), así que los perfiles eran solo por dispositivo.
- **Errores sin cuenta de GitHub**: el formulario de «Errores» guarda en el perfil y además envía solo a la colección `errores` de Firestore (tipo, trámite, descripción, ts, perfil, UA) para revisión. «Publicar en GitHub» queda como opción adicional. *Por qué:* cualquiera puede reportar.
- **Offline garantizado**: si el CDN de Firebase no carga, `window_FB` queda null y todo el sync es no-op; la página funciona 100% con localStorage como antes.

### Verificado

- Push A→Firestore (doc con fav/votos/edits), pull B (sesión nueva, mismos nombre+PIN) baja el favorito; error de prueba llegó a `errores` y se borró. `node --check` en los 5 scripts OK.
- **Pendiente del lado del usuario:** el modo de prueba de Firestore expira a los 30 días; después hay que definir reglas en la consola (o migrar a Firebase Auth).

---

## v2.5.0 — 12/12/2026

**Mensajes estructurados: bloques con títulos**

### Mejora

- **Los 112 mensajes adoptan el estilo estructurado aprobado** (bloques con títulos contextuales: «Qué necesita:», «Costos:», «Dónde:», «Tenga en cuenta:», etc.), con viñetas y líneas en blanco entre bloques. El trámite de licencias G1/G2 (#95) usa la versión «mensaje 1» aprobada por el usuario. *Por qué:* pedido del usuario; lectura más clara sin perder que cada texto quede listo para copiar y enviar.

### Fix

- **Datos verificados 1 a 1 antes de integrar**: montos, URLs, teléfonos y emails conservados en los 112 textos (validación automática); node --check en los 4 scripts; navegador: tarjetas, copiado, favoritos y perfiles operativos.
- **Changelog de la página completado**: faltaba la entrada v2.4.0 en la sección «Changelogs» del HTML (existía solo en CHANGELOG.md); agregada junto a la nueva v2.5.0.

---

## v2.4.0 — 12/12/2026

**Perfiles, cambios automáticos, sección de errores y guía rápida**

### Nuevo

- **Pantalla de selección de perfiles** (estilo streaming): al abrir la página se elige el perfil con avatar circular, lápiz para editar, «Nuevo perfil» y «Listo»; cada perfil tiene **PIN de 1 a 8 números** (se pide al entrar, se crea al crear el perfil). Colores adaptados al tema de la página.
- **Perfiles con datos independientes**: cada perfil tiene sus propios favoritos, ediciones y votos (clave `im-perfiles` / `im-perfil-activo`, datos bajo prefijo `p:<perfil>`). Se crean, cambian y exportan/importan desde la barra superior. *Por qué:* pedido del usuario; cada perfil conserva su estado.
- **Registro automático de cambios por perfil**: cada acción (favorito, voto, edición, pregunta, restauración) se guarda con hora; notificación abajo a la derecha y botón «Cambios» abajo a la izquierda con botón «Descartar» 1 a 1. *Por qué:* el usuario quería ver y deshacer lo que hizo el perfil.
- **Sección «Errores»** (junto a Changelogs): cualquiera registra un error (tipo, trámite, descripción); se guarda en el perfil y puede publicarse en GitHub para revisión. *Por qué:* canal para reportar datos rotos.
- **«Guía rápida»** reemplaza a «Preguntas frecuentes»: pasos para buscar, copiar, votar, usar favoritos, perfiles, cambios y errores. *Por qué:* el usuario no le veía utilidad al buscador de preguntas.

### Cambio

- **Botones de respaldo quitados del panel** (Guardar/Cargar/Restaurar): ahora viven en el menú de perfiles (exportar/importar perfil). *Por qué:* con perfiles y cambios automáticos, el respaldo manual sobra en el panel.
- **Comparativo «Página original → actual»** agregado como primera entrada de Changelogs.

---

## v2.3.0 — 12/12/2026

**Mensajes listos para enviar: principio, agenda propia, filtros y votos**

### Mejora

- **Los 112 mensajes vuelven a abrir con «Referente a su consulta le comunico:»** (como en la versión original): cada texto queda listo para copiar y enviar como respuesta completa, sin agregar nada. *Por qué:* el mensaje es el único contexto que recibe el lector.
- **Los 112 mensajes se reescribieron como respuesta natural a la consulta del vecino**: fuera las etiquetas rígidas «Qué es / Costo / Requisitos / Cómo hacerlo»; cada texto se lee como una contestación completa, con viñetas solo donde hay una lista real. Versión final: reescritura del usuario, validada contra los datos auditados (URLs, montos y teléfonos intactos). *Por qué:* pedido del usuario.
- **Se quitaron todos los símbolos `****`**: eran marcadores internos que no aportan nada a quien los lee.
- **«Enlace oficial» → «Más información»**: el enlace final de cada mensaje ahora se presenta con un nombre claro para el lector.
- **Frase de reserva en los 74 trámites con agenda**: turnos liberados de lunes a viernes desde las 8:00, teléfono 1950 4000 opción 2 y el enlace de la agenda propia de cada trámite; los 3 trámites sin agenda electrónica quedaron solo con teléfono.
- **Mensajes separados en bloques** con líneas en blanco (Qué es / Costo / Requisitos / Cómo hacerlo) — sin texto amontonado (ej.: #44).
- **Mensajes autocontenidos**: fuera las referencias a «la fuente oficial», «la página oficial» o «la respuesta anterior»; el lector solo tiene el mensaje, así que cada dato se explica dentro de él.
- **Botón «Ocultar filtros» adentro del panel**: al ocultarlo, el panel desaparece y queda una píldora flotante «▲ Filtros» para volver a mostrarlo en cualquier momento.
- **Botones y chips del panel más grandes** (44 px y 40 px), más fáciles de tocar en PC y celular.

### Fix

- **Erratas corregidas** («concurar» → «concurrir» en #95, «paga» → «pagada» en #33, monto $1.525,30 en #60) y **detalles del original restaurados** donde la versión nueva los había omitido (ej.: #11).
- **Verificado en navegador**: los votos «Me gusta» / «No me gusta» se guardan automáticamente (clave `im-votos`), persisten tras recargar y viajan en el respaldo JSON.

---

## v2.2.0 — 12/12/2026

**Rediseño de los 112 mensajes auditados + panel unificado y votos**

### Mejora

- **Los 112 mensajes reescritos** con estructura clara (Qué es / Requisitos / Costo / Cómo hacerlo / Enlace oficial), auditados uno por uno contra la fuente oficial de la Intendencia (tramites.montevideo.gub.uy) y Sucive.
  *Por qué:* información clara, completa y entendible para personas desde 16 años (pedido del usuario).
- **Panel de filtros unificado**: buscador, los 3 botones de respaldo y chips en un solo panel con más aire; se quitó el dropdown de categoría.
  *Por qué:* menos elementos sueltos y todo a la vista en una fila.
- **Hero rediseñado**: degradé nuevo, título más grande y métricas en tarjetas con hover.

### Nuevo

- **Votos «Me gusta» / «No me gusta»** en cada trámite; se guardan en el navegador (im-votos) y viajan en el respaldo JSON.
  *Por qué:* sirve para detectar qué mensajes conviene perfeccionar primero.

### Fix

- **Precios y datos corregidos** tras la auditoría: ITV $ 1.675, academias de conducir temporalmente no habilitadas (Res. 2069/24), constancia de matrículas anteriores vía Sucive; reglas no confirmadas en fuente oficial quedaron marcadas «verificar».
- **Typo CSS** del desplegable de respaldo (.repaldo-det nunca aplicaba).

### Limpieza

- Se quitaron el filtro de código, la barra de Favoritos y el modo lectura.
- Corrección de datos: se conserva la referencia original de cada mensaje para «Restablecer» y el respaldo.

---

## v2.1.0 — 10/12/2026

**Ajustes pedidos: filtros en una sola fila, categoría Favoritos, ocultar buscador y sin relacionados**

- Panel de filtros en una sola fila horizontal; categoría «★ Favoritos» con contador; botón «Ocultar filtros» con estado guardado; se quitó «Trámites relacionados»; se corrigió la visibilidad de elementos con atributo hidden.

---

## v2.0.0 — 10/12/2026

**Rediseño completo: nuevo diseño, nuevas herramientas y limpieza del proyecto**

### Nuevo

- **Favoritos de trámites**: estrella en cada tarjeta y barra «Favoritos» arriba del catálogo.
  *Por qué:* el mismo trámite se repite todos los días; ahora se llega a él en un toque.
- **Historial de búsquedas** del catálogo y de mensajes copiados (con «Limpiar historial»).
  *Por qué:* permite repetir una búsqueda o volver a copiar el último mensaje sin reescribirlo.
- **Trámites relacionados** dentro de cada tarjeta abierta (misma categoría/código/palabras clave).
  *Por qué:* al resolver un trámite, el hermano suele hacer falta sin buscar de nuevo.
- **Tema claro/oscuro** con botón en la barra superior; respeta la preferencia del sistema.
  *Por qué:* comodidad en oficinas con poca luz; la elección queda guardada.
- **Sección «Changelogs»**: registro de cambios con el porqué de cada uno.
  *Por qué:* cualquiera que use la página puede ver qué cambió y por qué, sin leer código.
- **Modo impresión**: al imprimir se expanden todas las tarjetas y se ocultan botones.
  *Por qué:* se puede imprimir el catálogo completo para consulta fuera de la PC.
- **Respaldo de copia**: si el navegador bloquea la copia automática (portapapeles y execCommand),
  el texto se muestra en un cuadro seleccionable con instrucciones.
  *Por qué:* garantiza que el mensaje siempre se pueda obtener, en cualquier navegador o WebView.
- **Desplazamiento determinista e instantáneo** al abrir trámites o navegar: el destino queda
  siempre visible bajo las barras fijas (topbar y filtros pegajosos).
  *Por qué:* no depende de animaciones ni timers; funciona igual en cualquier dispositivo,
  pestaña en segundo plano o WebView.

### Mejora

- **Diseño visual renovado**: tarjetas, filtros fijos, chips con contadores, tablas de multas,
  hero con métricas dinámicas y pie.
  *Por qué:* lectura más clara y aspecto profesional sin perder ninguna información.
- **Layout responsive** auditado en móvil (360px), tablet (768px) y escritorio (1440px):
  overflow horizontal 0 en los tres; áreas táctiles ≥ 34px (la mayoría ≥ 44px); métricas en
  2/3/6 columnas según el viewport; botón «volver arriba» solo-icono en móvil.
  *Por qué:* la página se usa también en celular y tablet del servicio.
- **Contraste reforzado** tras auditoría visual: etiquetas de métricas en blanco, tarjetas de
  métricas con fondo más oscuro en tema oscuro, botón secundario del hero con borde blanco
  de 2px, eyebrow con borde firme.
  *Por qué:* legibilidad AA en los dos temas y en los tres tamaños de pantalla.
- **Etiqueta «Pendiente de validar»** visible en los 8 trámites transversales.
  *Por qué:* ese estado ya existía en los datos pero no se mostraba; evita responder con texto sin validar.
- **Modo lectura y tema** quedan guardados entre sesiones.
  *Por qué:* no hay que reconfigurar la vista cada vez que se abre la página.

### Correcciones

- **Ediciones de trámites transversales (T1–T11)** ahora se reflejan en el catálogo y en
  Preguntas frecuentes.
  *Por qué:* en v1 el catálogo usaba copias internas de los transversales y las ediciones no se veían.
- **Categorías de los transversales**: T5, T9 y T10 (Vehículos) y T8 (Discapacidad) se muestran
  en la categoría que sus propios datos declaran; en v1 se forzaba «Multas» para todos.
  *Por qué:* cada trámite aparece donde el usuario lo buscaría, según el dataset.
- **Barra de favoritos y contadores** se sincronizan al eliminar/restaurar trámites.
  *Por qué:* evita favoritos fantasma de trámites eliminados.

### Limpieza

- **Proyecto depurado**: duplicados byte-a-byte eliminados (`Mensajes-Intendencia-copia-de-seguridad.html`
  y `Mensajes-Intendencia-dev.html`, ambos con SHA-256 idéntico al de la v1 estable);
  versiones anteriores respaldadas en la carpeta `backup/` con hashes SHA-256.
  *Por qué:* sin archivos de sobra y con trazabilidad completa de cada versión.

---

## v1.1.0 — 05/12/2026

**Versión estable con correcciones de accesibilidad táctil**

- **Fix:** área táctil del enlace «Fuente oficial» ampliada (se detectó un objetivo de 68×18px en móvil).
  *Por qué:* facilita tocar la fuente sin ampliar la página.
- **Limpieza:** registro de integridad con SHA-256 del archivo estable, el original y la copia.
  *Por qué:* garantiza que ningún archivo fue alterado sin registro.

---

## v1.0.0 — 26/11/2026

**Versión original del catálogo**

- **Nuevo:** catálogo de 112 trámites con mensajes verbatim, buscador difuso, FAQ pregunta→trámite,
  costos de multas (Resolución 68/2022) con PDF, categorías de licencias (Manual 2025),
  departamentos y persistencia local.
  *Por qué:* herramienta inicial para responder al público sin reescribir mensajes.


## v10 — Auditoría completa del catálogo (22/12/2026)

- Auditoría de los 116 mensajes (1-104 + T1-T12) contra fuentes oficiales consultadas en vivo (86 URLs, HTTP 200) + TOS 2027 (Congreso de Intendentes, pub. 09/12/2026).
- Resultado: 105 VERIFICADOS, 6 CORREGIDOS (7, 76, 97, 100, T11, T12), 5 NO CONFIRMADOS (17, 64, 65, 73, 75), 0 bloqueados.
- Correcciones: msg 7 (copropietarios), msg 76 (URL 404), msg 97 (playa Cuareim 2314 + teléfonos + URL 404), msg 98/99/100 (URLs de cierre 404 → fichas vigentes), msg 100 (planillas MTSS), T11 (correos/fecha no respaldados), T12 (STM Estudiante alineada con msg 94: públicos y UTU sin beca; privados, beca 100%).
- DATOS: estado "pendiente"→"ok" en 62, 67, 68, T5. VERSION y VIGENCIA sin cambios.
- Entregables: Documento_Maestro_Call_Center_IM_v10.md, AUDITORIA_V10.md, DIFF_v10_vs_v495.md.
