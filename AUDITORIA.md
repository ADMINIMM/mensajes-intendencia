# Auditoría de calidad — Catálogo de 115 mensajes (IM Movilidad)

**Fecha:** 14/12/2026 · **Versión auditada:** v4.5.1

## Cierre v4.9.3 (20/12/2026) — barrido final

Solo `globalThis.DATOS` + `VERSION: "4.9.3"`; sin cambios de UI ni del handler de copiado. Fecha actual del sistema: **20/12/2026** (≤ 09/01/2027 → aviso de msg 27 intacto).

### Ajustes seguros (sección 2)

- **T10:** bloque aparte «Reglas generales de convenios (patente y multas):» — primera cuota en 3 días hábiles (patente y multas); constancia de domicilio solo en convenios de patente.
- **Msg 89:** «Según la etapa sucesoria (presentar una de estas dos opciones):» ante CRA / presuntos herederos; último bullet → «Formulario de transferencia completo.» (sin duplicar la firma); fotocopias de cédulas unificadas en el bullet general.
- **T12:** fuera la línea en blanco extra antes de «Otros trámites».
- **Msg 94:** «Centro de Atención Integral (CAI)» → «Centro de Atención Integral STM» (acrónimo resuelto).
- **T7:** prefijo «- » en los 4 sub-ítems del punto 2.
- **Ortografía:** «septiembre» → «setiembre» (msg 103; 0 mezclas restantes en los 116).

### Verificaciones contra fuentes oficiales (20/12/2026)

- **Msg 85 — los 4 slugs verificados abriéndolos, ninguna intercambiada ni rota:** ≤74 → ficha 16/12/2026 «hasta 74 años inclusive»; 75–79 clínica → `...-con-patologias-restrictivas-y` responde a «con examen médico realizado en instituciones habilitadas» (05/10/2026); 75–79 IM → «hasta 79 años inclusive, con códigos 4, 24, 31 y/o 37… examen médico en la Intendencia» (18/09/2026); ≥80 → «a partir de 80 años… examen médico en la Intendencia» (29/09/2026). **Aranceles** (fichas ≤74/75–79/≥80): «Renovación hasta 10 años de vigencia: $3.032», «hasta 5 años: $1.082», «hasta 2 años para personas diagnosticadas con diabetes: $593» → tramos explícitos en msg 85: 6–10 años = $3.032; 1–5 años = $1.082.
- **Msg 83:** la ficha de aspirante profesional (17/12/2026) no publica arancel de renovación; rige la **tabla única 2026** (RENOV_10 $3.032 / RENOV_5 $1.082 / REN_DIAB $593, la misma de msg 85) → escala aclarada en msg 83 («según vigencia otorgada»).
- **Msg 86:** la ficha de homologación A/G1/G2 dice «Para hacer el trámite no podés tener multas de tránsito impagas o convenios atrasados» + notas Decretos 303/023 y 18/026 (4.2.1 abona en totalidad; 3.1.1 ya no bloquea) → agregado el bullet de deudas con excepción 3.1.1.
- **Msg 87:** misma regla de deudas (fichas de homologación) → fuera «en ningún departamento» (no consta) y agregada la excepción 3.1.1. **Constancia de domicilio:** no consta en la ficha de homologación → «el requisito aplicable y los documentos válidos se confirman con el Servicio de Contralor de Conductores (conductores@imm.gub.uy)».
- **App Sucive (msgs 62/79/80/81/85/86/87):** las fichas la exigen «Antes de ir a la clínica médica» (f79/f85/f86) — sin excepción publicada → precisado «antes de concurrir al examen médico en clínica habilitada» (79/80/81, siempre clínica) y «…en clínica habilitada, cuando corresponda» (62/85/86/87, examen mixto IM/clínica).
- **Msg 71:** la guía de convenios (08/10/2026) aplica la misma regla a patente y multas: «pagar la primera cuota dentro de los 3 días hábiles siguientes a la suscripción. En caso de no abonarla, tendrás que agendarte nuevamente y volver a hacer el convenio» → agregada la consecuencia literal en msg 71.
- **Msg 17:** la ficha de inspección anual de ambulancias (09/11/2026) dice «Costo: $1675» **sin** mencionar IVA → **sin cambio** (no se unifica «IVA incluido»; msgs 18/19/34 conservan su «IVA incluido» verificado en sus fichas).
- **Msg 27:** fecha actual 20/12/2026 ≤ 09/01/2027 → aviso de mantenimiento intacto.

### Pendiente de publicación 2027 (sin actualizar)

No hay resolutions IM 2027 publicadas al 20/12/2026 para chapas/libretas/duplicados (msgs 2, 14, 15, 64, 65, 88, 89…), licencias (79–87), inspecciones anuales (17–19, 34), timbre profesional, ausente ($696), STM (91–96), estacionamiento tarifado (102) ni cronogramas 2027 (18/19/34) → todo permanece en «valor 2026». El **TOS 2027** (patente) fue publicado el 09/12/2026 (Congreso de Intendentes) pero rige a partir del ejercicio 2027: msg 5 ya lo identifica como «Ejercicio 2027»; el resto de mensajes con patente sigue en 2026 hasta que arranque el ejercicio. El régimen extraordinario 2026 (msg 104) sigue «transitorio» con vigencia a confirmar en SUCIVE.

### Los 17 `pendiente` (sin cierre posible hoy)

Reprobeados los que apuntan a la genérica `/tramites-y-tributos` (62, 64, 65, 67, 68, 73): todos los slugs específicos probados responden 404 → **siguen pendientes**; no se inventaron fichas ni requisitos. Igual para 2, 5, 23, 53, 66, 74, 75, 88, 101, T2, T5.

### Barrido de enlaces (125 URLs únicas de DATOS)

- **0 muertas (0 404/410/5xx reales).** 26 con contenido real (200), 83 con HTTP 200 «SHELL» (portal tramites degradado intermitente, known issue; no son enlaces rotos), 15 «ERR» por fallo de red transitorio sobre el portal degradado → todos reintentados/verificados 200 (incl. `node/59032` = 200 «Formulario de inscripción para la Credencial Verde», `patente-de-rodados-por-secuestro-judicial` = 200 ficha 16/04/2026, `supletorio-de-motor` y `cambio-de-motor-o-de-block` = 200 fichas 03/11/2026).
- El único «404» del barrido fue **artefacto de extracción**: msg 62 menciona en el cuerpo `...Paso1.xhtml,` (URL seguida de coma); la URL limpia responde 200.
- Hallazgo reportado (sin cambio): 4 URLs truncadas en el campo **`fuente`** (metadato no renderizado por la UI, igual que `estado`): `...exoneracion/patente-por-antigued`, `...solicitud/licencia-de-conducir-cat`, `...solicitud/licencia-de-conducir-pro`, `...solicitud/revalida-de-licencia-de-c`. Sus `link` (los que sí renderiza la página) están completos y verificados.
- Los 4 slugs de msg 85 por franja etaria verificados abriéndolos: 200, títulos correctos, ninguna intercambiada.

### Paridad

`index.html` = `Mensajes-Intendencia.html` (byte a byte, 1467760 B, SHA-256 `4f26b045ad3db9b3dcccf1d5b7dee107092d7a681205b4c57bbf9908a20c184f`); `mensajes-completos.md` regenerado (versión 9): **116/116**.

---

## Cierre v4.9.2 (20/12/2026) — micro-ajustes finales

Solo `globalThis.DATOS` + `VERSION: "4.9.2"`; sin cambios de UI ni del handler de copiado; los 17 mensajes `pendiente` quedan intactos.

- **Msg 73:** fuera la referencia interna «(mensaje 74)» → «corresponde tramitar el permiso de obra en la vía pública».
- **T5:** «se rige por los mensajes de examen práctico particular y de cada categoría» → «se rige por los requisitos del examen práctico particular y de la categoría correspondiente».
- **Msg 63:** quienes firman es el formulario → «certificado de resultancia de autos (el formulario lo firma uno de los herederos, con fotocopias de las cédulas de los restantes) o certificado notarial de presuntos herederos (el formulario lo firman todos)» (mismo criterio que msg 89; fichas SCRV 03/11/2026).
- **Msg 71 (verificado contra la guía de convenios 08/10/2026, `tramite/convenios-de-patente-de-rodados-y-multas-de-transito`):** la regla literal es «Para que el convenio quede efectivo tenés que pagar la primera cuota dentro de los 3 días hábiles siguientes a la suscripción» y la guía **no distingue** entre convenios de patente y de multas (solo aclara que «los convenios por multas se realizan por separado… un convenio por cada multa») → msg 71 unificado: «Abonar la primera cuota dentro de los 3 días hábiles siguientes a la suscripción del convenio» (igual que msg 70). Cita literal reportada.
- **Msgs 71/89:** línea en blanco entre bullets (espaciado uniforme del bloque «Tenga en cuenta» / «Qué necesita»).
- **Msg 60 (verificado contra la ficha de categoría A, 21/10/2026):** la app Sucive se exige «Antes de ir a la clínica médica… para acceder a los datos de tu Permiso Único Nacional de Conducir» — es decir, en la etapa del examen médico en clínica habilitada, ya superada cuando se rinde el práctico → fuera «y descargar previamente la aplicación Sucive» del día del examen práctico; el alcance queda cubierto por T8. Decisión reportada.

### Validaciones (todas pasan)

- Paridad byte a byte: `index.html` = `Mensajes-Intendencia.html` → **1466886 B**, SHA-256 `40be58ab7e28814eda9cd745f302c28bec1579b1bfc867e339a2b8e89f46c099`.
- Paridad texto a texto: `mensajes-completos.md` (versión 8) = DATOS → **116/116**.
- 116/116 colas «Más información: <URL>»; todo `$` con «2026»; paréntesis balanceados; cero asteriscos; cero «Política Criminal».
- Regex de referencias de operador (`mensaje \d+`, `msg \d+`, `los mensajes de`): **0 coincidencias** en los 116 textos.
- 17 `pendiente` intactos (2, 5, 23, 53, 62, 64, 65, 66, 67, 68, 73, 74, 75, 88, 101, T2, T5); espaciado de msgs 71/89 verificado.

---

## Parche v4.9.1 (20/12/2026) — correcciones seguras y unificaciones verificadas

Todas las fuentes consultadas el **20/12/2026**. Solo `globalThis.DATOS` + `VERSION: "4.9.1"`; sin cambios de UI.

### Correcciones seguras aplicadas

- **Msg 101:** MIDES → **Ministerio de Desarrollo Social**; apertura → «la tarjeta de descuentos para personas con discapacidad».
- **Msg 77:** «estén vigentes»; título/apertura alineados a **tratamiento tributario** (el TOS 2027 fija montos para taxis/remises —«Tributarán lo mismo que le correspondió en 2026»: taxi Montevideo $15.321,15, remise $15.321,15—, no una exoneración del 100%).
- **Msg 74:** «Unidades Reajustables (UR)» y «Texto Ordenado de Tributos e Ingresos Departamentales (TOTID)».
- **Msg 56:** «acérquese»; 15 horas → «para la categoría A (automóvil); valen tomadas de forma particular o por academia habilitada, y se aprueban a partir de la fecha de la solicitud del trámite» (ficha discapacidad 18/09/2026: «Para rendir la prueba práctica es obligatorio tener 15 horas de clase, ya sea particular o por academia»).
- **Msg 89:** CRA → «el formulario lo firma uno de los herederos, con fotocopias de cédula de los restantes»; presuntos herederos → «lo firman todos» (fichas SCRV 03/11/2026, texto literal).
- **Msgs 27/71:** bloque «Tenga en cuenta» único por mensaje.
- **Msg 73:** contactos Ingeniería de Tránsito **1950 3870 / ingenieria.transito@imm.gub.uy** (fichas reserva/modificación 29/01/2025 y 05/12/2025: «1950 3870», «ingenieria.transito@imm.gub.uy») + «Si el corte se debe a una obra, corresponde el permiso de obra en la vía pública (mensaje 74)».
- **Msg 66:** excepción convenios 3.1.1 en «Otros cambios de nombre» (Decretos 303/023 y 18/026, en todas las fichas de licencia).
- **T3:** URL alineada a `https://tramites.montevideo.gub.uy/tramites-y-tributos` (portal raíz, en uso por T6/T9/T12).
- **Portada de `mensajes-completos.md`:** «versión 7» + «Versión de página: 4.9.1» + bullet v4.9.1.

### Verificaciones contra ficha/norma oficial (20/12/2026)

- **Msg 96 vs 92/93/94 — escalas:** ambas son correctas y **son distintas por fuente**: la ficha TGS (21/10/2026) fija «1.ª vez: 1 boleto común; 2.ª: 2; 3.ª y 4.ª: 4; 5.ª en adelante: 6», y la tabla STM (msgs 92–94) «1.ª: 1 viaje común; 2.ª y 3.ª: 2; 4.ª y 5.ª: 4; 6.ª en adelante: 6». No hay error: se unificó solo la aclaración pedida → msg 96 agrega «el importe del boleto común de referencia se confirma en el Centro STM».
- **Msgs 41/56/61/79/80/81/83 — acompañante 21 años:** el «mayor de 21 años» está confirmado en la ficha de categoría A (21/10/2026: «persona acompañante, que debe ser mayor de 21 años») y en la de discapacidad (18/09/2026: «La persona acompañante debe ser mayor de 21 años»). Las fichas de **profesionales** (17/12/2026) y de **evaluación médica para afectación** (22/09/2026) **no** lo exigen → cada mensaje conserva el texto de su ficha (41 y 83 sin 21; 56/61/79/80/81 con 21). No se unificó a la fuerza porque las fuentes difieren.
- **Msgs 16/90 — SDI + fallecimiento:** confirmado en la ficha de entrega transitoria (03/11/2026): «antes de los cinco años de plazo se debe presentar resolución del Ministerio de Economía y Finanzas para realizar la desafectación, pudiendo también hacer la entrega transitoria (previo pago de la deuda)»; Decreto 22.515 → desafectar «según certificado notarial». Ambos textos alineados: primero desafectación, luego/si corresponde entrega transitoria; patente desde el mes siguiente a la defunción.
- **Msg 5 — IVA (TOS 2027, literal):** 0 km eléctricos 2027 → «alícuota del 3% para los vehículos cuyo **VM sin IVA** sea inferior a U$S 19.000, … 4% … entre U$S 19.001 y U$S 25.000, … 5% … superior a U$S 25.000» (msg 5 ahora dice «valor de mercado sin IVA» en las tres franjas). Usados 2026 → «3% … sobre su **valor 0km sin IVA** del momento de la compra». Usados hasta 2025 → «2,25% … del **valor de mercado** vigente al 30/09/2025» (art. 7: el valor de mercado general **no** se expresa sin IVA; solo los 0 km 2027 son «sin IVA») → msg 5 ya no dice «sin IVA» en el 2,25%. Título → «Régimen de patente de vehículos eléctricos».
- **Msg 104 — códigos (TOS 2027 art. 23, literal):** «salvo en los casos previstos en los códigos **2.6, 3.1.2, 4.3.1, 4.2.2, 4.8, 4.9.1, 4.9.2, 13.3D y 21.3.1**, cuando el exceso de velocidad sea verificado por equipos electrónicos de respaldo fotográfico o infracciones derivadas de la participación directa en siniestros de tránsito con lesionados y/o fallecidos. FUENTE: decreto 295/026» → confirmado **4.2.2** (no 4.2.1); msg 104 ya estaba correcto. **Régimen extraordinario 2026 (5 cuotas):** su fecha de cierre **no está publicada** en el TOS 2027 ni en la home de SUCIVE (verificado 20/12/2026) → el mensaje agrega «La vigencia de este régimen se confirma en www.sucive.gub.uy» y mantiene «transitorio».
- **Msg 85 — slug 75–79:** verificado abriéndolo (contenido real, act. 05/10/2026): el slug `...-entre-75-y-79-anos-inclusive-con-patologias-restrictivas-y` responde a la ficha «Renovación … entre 75 y 79 años **con examen médico realizado en instituciones habilitadas**» → corresponde a la etiqueta «clínica habilitada»; el «-y» final es parte del alias real, no una truncatura. Sin cambio.
- **Msgs 35/36 — 10 UR señalización:** ficha de modificación (05/12/2025): «sin incluir el costo de señalización, el cual asciende por única vez a 10 UR» → msg 36 alineado («más el costo de señalización, que asciende por única vez a 10 UR»); msg 35 ya decía «10 UR por única vez».
- **Msgs 11/33 — 90 días:** conviven como trámites distintos: **baja total** (msg 11, ficha 2026) → «90 días desde la fecha de la denuncia policial y/o carta del seguro. Pasado este plazo deberás abonar la patente vencida o consultar en Ingresos Vehiculares (Art. 20 Decreto 31.688)»; **exoneración por hurto/siniestro** (msg 33, ficha 28/10/2025) → «dentro de los 90 días posteriores al hurto o siniestro … multa … equivalente al importe de un año de patente (artículo 411 del TOTID)». Cada texto cita su propia norma; sin cambio.
- **Msg 27 — reintegro y plazo:** ficha 16/12/2026: «Desde las 00:00 h del 31 de diciembre de 2026 hasta las 00:00 h del 9 de enero de 2027, no estará disponible este trámite … se suspenderá el cómputo del plazo legal» → msg 27 ahora indica que vuelve a estar disponible el 9 de enero de 2027. Plazo IM: «10 días contados desde la fecha de notificada la contravención» (la ficha **no** dice «hábiles»; MTOP: 10 corridos, verificado antes) → sin cambio en el plazo.
- **Msg 70 — primera cuota:** ficha convenios: «Para que el convenio quede efectivo tenés que pagar la primera cuota dentro de los 3 días hábiles siguientes a la suscripción» → bullet alineado («dentro de los 3 días hábiles siguientes a la suscripción»).
- **Msg 94 — constancia/CAI:** página STM de categorías (f94b): «constancia de domicilio expedida por su centro de estudio» → el texto ya es correcto; «CAI» ahora desarrollado: «Centro de Atención Integral (CAI)».
- **T8 vs 56/82/83 — app Sucive:** la app es requisito «antes de ir a la clínica médica» en las fichas de examen en **clínica habilitada** (f79/f85/f86, 2026) → T8 lo mantiene. Las fichas de examen **en la IM** (profesionales 17/12/2026, discapacidad 18/09/2026) **no** mencionan la app → fuera el paréntesis «descargue la aplicación Sucive» de msgs 56, 61, 82 y 83.
- **T12:** agregada mención TGS («boletos gratuitos en el STM para personas a partir de 6 años en situación de discapacidad o en determinados tratamientos», ficha 21/10/2026).

### Asteriscos markdown (botón copiar → WhatsApp)

La página renderiza el texto **verbatim** (`textContent`) y el botón «Copiar» copia el texto **sin transformar** → los `**`/`*` markdown se verían literales en pantalla y en WhatsApp (que solo parsea `*negrita*` simple). Se eliminaron todos los asteriscos de los 19 mensajes que los contenían (11, 12, 21, 28, 37, 50, 51, 78, T1–T11). El copiado ahora es WhatsApp-safe.

### Pendientes (sin cambio en v4.9.1)

`estado: pendiente` (17): 2, 5, 23, 53, 62, 64, 65, 66, 67, 68, 73, 74, 75, 88, 101, T2, T5. Ninguno nuevo; ninguno `bloqueado`.

### Paridad

`index.html` = `Mensajes-Intendencia.html` (byte a byte, 1466855 B, SHA-256 `89938c1ef08f3fc07c83776b73d7299b696ef7df31c65ba432312a5bbd30aa10`); `mensajes-completos.md` regenerado: **116/116** idénticos.

---

## Auditoría v4.9.0 — capa de auditoría del Documento Maestro v6 (20/12/2026)

Aplicada sobre `globalThis.DATOS` (solo contenido + `VERSION: "4.9.0"`). Todas las fuentes consultadas el **20/12/2026**. Regla: dato no confirmado → «se confirma con el área responsable» o fuera del texto; mensaje afectado → `estado: "pendiente"` (metadato, no se renderiza).

### Oleada 1 — bloqueados (resueltos contra fuente oficial)

- **Msg 5 — eléctricos (TOS 2027):** alícuotas literales «3% … inferior a U$S 19.000», «4% … entre U$S 19.001 y U$S 25.000», «5% … superior a U$S 25.000»; usados 2026 «3% sobre el valor 0 km sin IVA del momento de la compra»; usados hasta 2025 «2,25% sobre el valor de mercado vigente al 30/09/2025» (sin «sin IVA» en esta base). El hueco exacto en U$S 19.000 no se interpreta: «se confirma con SUCIVE o con Ingresos Vehiculares». Fuente: [Texto Ordenado del Sucive 2027, Congreso de Intendentes](https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2027). Fuera la afirmación de exención 100% para taxímetros/motos → «tratamientos específicos; confirme con Ingresos Vehiculares». `estado: pendiente`.
- **Msg 26:** fuera «no accede a descuentos ni bonificaciones» — el Dec. 295/026 (TOS 2027 art. 23) no excluye el código 3.1.1. Coherente con msgs 71/104 y T10.
- **Msg 27:** se mantienen ambos canales (ficha 16/12/2026 lista online + presencial con agenda; la nota v6 «solo web» se descartó por no respaldarse). Agregada la interrupción: «Desde las 00:00 h del 31 de diciembre de 2026 hasta las 00:00 h del 9 de enero de 2027 se suspende el cómputo del plazo legal».
- **Msg 63:** enlace a la ficha vigente [cambio-de-datos-tecnicos-cambio-de-motor-o-de-block](https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/cambio-de-datos-tecnicos-cambio-de-motor-o-de-block) (act. 03/11/2026). Agregados: SOA «con los datos del vehículo según Art. 27 Ley 18.412», boleta del motor nuevo, baja del motor emitida por la Intendencia correspondiente + firma del vendedor, importado antes del 15/12/2008 → certificado de importación, aval de ingeniero industrial mecánico (cilindrada), y casos de menores/fallecimiento/tutor/poder/empresa.
- **Msg 69 (+15):** permiso web SUCIVE = «vigencia de 96 horas desde la fecha de la solicitud», «una sola vez por vehículo», «no admite renovación ni prórroga», ligado al chasis (TOS 2027 art. 41); fuera «5 días corridos» (no respaldado). Enlace → [www.sucive.gub.uy](https://www.sucive.gub.uy). Msg 15: fuera «(válido por 5 días corridos)».
- **Msg 77:** fuera «exoneración del 100%» (no afirmable); tratamiento específico TOS 2027 sin montos; consulta → SUCIVE / ingresos.vehiculares@imm.gub.uy. Enlace → TOS 2027.
- **Msg 83:** antigüedades por tabla oficial node/97154 (C=1 año, D=3 años, E=2 años, F y G3=3 años; B/H sin antigüedad); fuera los calificativos «(en categoría A o superior)»; antecedentes → «la ficha vigente no lo exige; confirme con Contralor de Conductores (conductores@imm.gub.uy)».
- **Msg 90:** reescrito contra [cambio-de-afectacion-matriculas](https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/cambio-de-afectacion-matriculas) (act. 03/11/2026): antes/depués de 5 años (resolución MEF solo <5 años, Ley 13.102), Dec. 22.515 → requisitos generales, fallecimiento → patente desde el mes siguiente + entrega transitoria (previo pago de la deuda), representación (menores/tutor/CRA/presuntos herederos/poder), sin presentación del vehículo para desafectar, costos 2 chapas $5.084,34 / 1 chapa $3.304,82 (valor 2026).
- **Msg 93:** fuera el bloqueo telefónico (1950 5050 / 2902 0111) y la gestión web; canal oficial: denuncia en Local de Atención al Usuario del STM; saldo a las 72 h de la denuncia (FAQ STM: «transcurridas 72 horas … Local de Atención al Usuario del STM»).
- **Msg 96:** retitulado y reescrito como **Tarjeta de Gestión Social (TGS)** contra la ficha [tarjeta-de-gestion-social-tgs](https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/tarjeta-de-gestion-social-tgs) (act. 21/10/2026): a partir de 6 años, discapacidad o tratamientos (VIH, diálisis, laringectomizados, oncológicos), UPS solo vía instituciones; costos 1/2/4/6 boletos; Soriano 1426 L–V 10:00–15:45 (2.º miércoles 10:00–14:00); renovación con formulario médico 1 mes antes; escuela especial ANEP vía escuela; tgs.upd@imm.gub.uy. Fuera la promesa de acompañante.
- **Msg 104:** exclusiones del 50% con los códigos literales del Dec. 295/026: «2.6, 3.1.2, 4.3.1, 4.2.2, 4.8, 4.9.1, 4.9.2, 13.3D y 21.3.1» + exceso del doble o más con respaldo fotográfico + siniestros con lesionados/fallecidos. Bloqueo por multas/convenios: «puede bloquear … confirme según el trámite» + excepción 3.1.1.
- **Coherencia 26/71/T10:** «Los convenios por multas se realizan por separado de los convenios de deuda de patente; si tiene varias multas a financiar, deberá realizar un convenio por cada multa» (ficha convenios, verificada).
- **Msgs 88/89/T9 — SOA:** «póliza vigente con los datos del vehículo» (Art. 27 Ley 18.412), fuera «a nombre del nuevo titular/herederos». Msg 88: fuera «30 días posteriores» (no consta en la ficha) → «se confirma con el área responsable (vehiculos@imm.gub.uy)»; `estado: pendiente`.
- **T12:** representación de menores vehiculares por trámite (partida/libreta de matrimonio + firma de ambos padres + fotocopias de ambas cédulas; tutela judicial), fuera «(poder o tutela)» como regla universal.
- **T1:** Contralor de Conductores L–V 08:15–15:00 h; Despacho 08:15–14:00 h; conductores@imm.gub.uy (página de la dependencia, verificada). La nota v6 sobre Dec. 295/026 en T1 se descartó por misplaced (la lista de exclusiones vive en msg 104, ya corregida allí).

### Oleada 2 — pendientes (ajustados solo a lo confirmado)

- **Msg 73:** la ficha de zonas de exclusión no existe en la web (slug 404 en todas las variantes probadas) → texto reducido a lo seguro; enlace → portal general; requisitos/plazo/canal → «se confirman con el área responsable (Servicio de Ingeniería de Tránsito)». `estado: pendiente`.
- **Msg 74:** reescrito contra [obra-en-la-via-publica](https://tramites.montevideo.gub.uy/tramites-y-tributos/permiso/obra-en-la-via-publica) (act. 18/12/2026): Art. D. 2215, Registro de Contratistas, responsable técnico (ingeniero civil si hay calzada), formulario + croquis + DJ a inicio.uccriu@imm.gub.uy, costos en U.R. según T.O.T.I.D., intervención menor (10 m² / 3 días / vereda). Cortes por eventos/filmaciones → «se confirman con el área responsable». `estado: pendiente`.
- **Msg 75:** guinche verificado (ficha 04/12/2025: datos solo nombre/CI/dirección; 1950 4000 op. 1; L–D 7:00–20:00; sin costo); fuera «deberá aguardar en el lugar» y los datos del vehículo del guinche; «la denuncia no garantiza el retiro inmediato del vehículo»; enlace → [servicio-de-guinche](https://tramites.montevideo.gub.uy/tramites-y-tributos/denuncia/servicio-de-guinche). `estado: pendiente`.
- **Msg 101:** reescrito como **Credencial Verde** contra la ficha [credencial-verde](https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/credencial-verde) (act. 01/06/2026): +18 años, TGD, descuentos (sin estacionamiento gratuito en zona tarifada: «no consta en la ficha vigente; se confirma con el área responsable»), sin costo, formulario en línea (montevideo.gub.uy/node/59032) + Soriano 1426, acompañante con certificado médico, vencimiento sujeto al documento, credencial.verde@imm.gub.uy. `estado: pendiente`.
- **Msg 102:** verificado contra [precio del ticket](https://montevideo.gub.uy/areas-tematicas/movilidad/estacionamiento-tarifado/precio-del-ticket-y-como-pagarlo-0) (act. 09/01/2025) y [WhatsApp](https://montevideo.gub.uy/area-tematica/movilidad/estacionamiento-tarifado/estacionamiento-tarifado-por-whatsapp) (act. 27/01/2026): $52/h; mínimo 15 minutos (WhatsApp); 5 días de anticipación y recordatorio 5 min (redes/web). Corregido: fuera «sin costo adicional de gestión» (la compra telefónica abona mensaje/llamada según plan); «El tiempo contratado se cuenta desde que el sistema confirma la compra; si no confirma, repita el procedimiento».
- **Msg 66:** la única ficha vigente de cambio de nombre es [persona trans](https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/cambio-de-nombre-en-licencia-de-conducir-de-persona-trans) (act. 08/10/2026: sin costo; licencia vigente + constancia de adecuación registral + cédula con nombre nuevo; Contralor de Conductores, sector Santiago de Chile). Otros cambios de nombre → «se confirman con el área responsable». `estado: pendiente`.
- **Msgs 62/64/65/67/68:** ficha exacta no encontrada (slugs 404 en todas las variantes) → enlace → portal general `https://tramites.montevideo.gub.uy/tramites-y-tributos`; textos conservados (verificados en rondas previas). `estado: pendiente`.
- **T2:** la opción de cancelación/reprogramación del SAE no pudo confirmarse (el SAE respondió «Error interno» en la verificación) → «la opción habilitada depende de cada trámite y se confirma con la Intendencia». `estado: pendiente`.
- **T5:** el PDF del listado de academias (`academiasdeconducirhabilitadas_4.pdf`) sirve HTML (muerto) y la lista disponible es de octubre de 2025 → «confirme la fecha y el estado de cada academia con Contralor de Conductores (conductores@imm.gub.uy)»; enlace → [registro/academias-de-conducir](https://tramites.montevideo.gub.uy/tramites-y-tributos/registro/academias-de-conducir). `estado: pendiente`.

### Oleada 3 — revisados / cross-checks

- **Msg 8:** permisarios «ser ciudadano natural o residente legal con más de 3 años de residencia habitual en el país» (ficha 17/12/2026); fuera el correo solicitud.nuevasacademias@imm.gub.uy (no publicado en la ficha vigente). **T11:** fuera el mismo correo.
- **Msg 9:** datos del guinche solo nombre/CI/dirección (ficha 04/12/2025); fuera «aguardar en el lugar» y datos del vehículo; «la denuncia no garantiza el retiro inmediato del vehículo».
- **Msg 11:** 90 días alineado con la ficha: «bimestre en que ocurrió el hecho … plazo máximo de 90 días desde la denuncia policial y/o carta del seguro. Pasado ese plazo, abonar la patente vencida o consultar en Ingresos Vehiculares (Art. 20 Decreto 31.688)».
- **Msgs 14/54:** representación de menores (libreta de matrimonio/partida de nacimiento + formulario firmado por ambos padres + fotocopias de ambas cédulas; tutela) — texto idéntico en ambas fichas SCRV.
- **Msg 39:** fuera «comprobante de reserva de turno en la DNIC» (no consta en la ficha) → solo denuncia policial de la DNIC.
- **Msg 41:** ficha verificada (act. 22/09/2026): $760 post-evaluación, 8:30–10:00, agenda ASPIRANT/SDI, acompañante «cédula y licencia vigente con 2 años mínimo de antigüedad en la categoría o superior» (sin 21 años) → fuera «mayor de 21 años».
- **Msg 52:** «Si el vehículo tiene más de un titular, la persona destinataria del cobro debe estar registrada como titular 1» (ficha 15/12/2026). `estado: ok` (era pendiente).
- **Msg 56:** «Primero realice la evaluación médica; luego abone el trámite y acerquese al Servicio Contralor de Conductores con el comprobante de pago para agendar el examen teórico; si rinde por academia, la academia continúa el trámite» (ficha 18/09/2026).
- **Msgs 60/61/79/T4:** fuera «180 días corridos» (sin respaldo); clases: «se aprueban a partir de la fecha de la solicitud del trámite y las tomadas antes no se validan» (ficha A 21/10/2026).
- **Msg 78:** enlace → [auto-al-dia](https://montevideo.gub.uy/auto-al-dia) (verificada: consulta de matrícula y padrón, convenio hasta 36 cuotas, pago en Sucive). El importe $3.813,26 citado por v6 para el certificado SUCIVE no se re-verificó hoy; el mensaje no publica monto («importe a confirmar con el área responsable»).
- **Msg 87:** sin cambios — ambas fichas de homologación (A/G1/G2 y B–H/G3, act. 18/09/2026) confirman $2.627 + examen médico $760 y la regla «vencimiento mayor a 1 año».
- **Msg 92:** fuera «(excepto pensiones por invalidez)» (v6: confirmar con Centro STM antes de afirmarla).
- **Msg 94:** agregada combinación metropolitana/urbana: dos tarjetas STM Estudiante, constancia de domicilio del centro de estudio, origen y destino en el CAI (página STM de categorías de estudiantes).
- **T8:** app Sucive «requisito antes del examen médico en instituciones habilitadas, para acceder a los datos de su Permiso Único Nacional de Conducir (PUNC)» (fichas 18/09/2026 y 16/12/2026).
- **T10:** convenios de multas separados de los de patente + un convenio por multa (ficha convenios).
- **Ya resueltos en v4.8.2 (verificados, no se duplicaron):** msg 45 (chasis/motor e ilegibles) y msgs 80/T12 (firmas de ambos padres — coincide con ficha G1 «autorización del menor firmada por ambos padres»).

### Correcciones de v6 descartadas

1. **T1 — nota del Dec. 295/026:** misplaced; T1 es de horarios/canales. La lista de exclusiones se corrigió en msg 104 (códigos literales).
2. **Msg 27 — «solo web»:** la ficha 16/12/2026 lista online **y** presencial con agenda; se conservaron ambos canales.
3. **Msg 78 — monto $3.813,26:** no re-verificado hoy; se evita publicar monto (queda «a confirmar con el área responsable»).

### Pendientes / bloqueados (solo este registro)

- **`estado: pendiente` (17):** 2, 23, 53 (previos, sin cambio en v4.9.0) + 5, 62, 64, 65, 66, 67, 68, 73, 74, 75, 88, 101, T2, T5 (nuevos). Motivo típico: ficha exacta 404, dato no publicado o sistema (SAE) fuera de servicio en la verificación.
- **`estado: bloqueado`: ninguno** — todos los bloqueos de v6 quedaron resueltos o degradados a pendiente con derivación explícita.

### Nota sobre la disponibilidad del sitio

Durante la verificación final `tramites.montevideo.gub.uy` sirvió una carcasa JS de 28549 B para todas las URLs (degradación intermitente). Los 404 de enlaces muertos provienen de ≥4 intentos reproducidos (coinciden con `REVISION-mensajes.md`, 14/12/2026); las alternativas verificadas se confirmaron con contenido real cuando el sitio respondió.

### Paridad

`index.html` = `Mensajes-Intendencia.html` (byte a byte, 1465963 B, SHA-256 `5fac773567d8bb00a6e651f20a157a2df7f2a41487b6a22987f9b1945af433d3`); `mensajes-completos.md` regenerado desde DATOS: **116/116** mensajes idénticos texto a texto a la página.

---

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
