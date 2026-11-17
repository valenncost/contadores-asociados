# Landing Contadores Asociados — copiar el template LAWYER

Armá la landing de un estudio contable de Paraguay **copiando igual** el template de Framer que eligió el cliente:

**Referencia: https://funny-meeting-939990.framer.app/**

Tiene que quedar idéntica en estructura, espaciados, tamaños, bordes redondeados, sombras, degradés, patrón de grilla, animaciones y botones. Lo único que cambia son **los colores** (los de la marca), **los textos** (los del cliente) y las partes que no aplican (fotos, equipo, testimonios, blog), que se reemplazan como se explica abajo.

Va alojada en **Hostinger**, así que tiene que ser estática: HTML + CSS + JS puro, sin frameworks y sin build. Creala en `sitios/contadores-asociados/`. Los logos ya están en `sitios/contadores-asociados/assets/`.

## Paso 1: estudiar la referencia (antes de escribir código)
- Abrí la referencia con Playwright a 1440px, 1280px, 810px y 390px de ancho. Sacá capturas de página completa y guardalas en `notas/contadores-asociados/referencia/`.
- Leé los estilos computados de cada sección (colores, degradés, `border-radius`, sombras, paddings, `gap`, tamaños y pesos de letra, `letter-spacing`) y el patrón de grilla del fondo. Copiá los valores reales, no los aproximes a ojo.
- Fijate en las animaciones: aparición al hacer scroll, hover de las cards y de los botones, la cinta de logos que se mueve sola y el acordeón de las preguntas frecuentes.

## Paso 2: colores (reemplazá los verdes del template por estos)
| Template (verde) | Usar (marca) | Para qué |
|---|---|---|
| `#0D2A1F` verde muy oscuro | `#001A3D` azul noche | hero, bloque de proceso, banner de contacto, header |
| `#1C4535` / `#143528` / `#18392C` | `#00295D` / `#0A3266` / `#0B2F5C` | degradés, cards sobre fondo oscuro, bordes |
| `#D5F57B` lima (acento) | `#7CC8FF` celeste vivo | botones sobre fondo oscuro, etiquetas, números, tildes |
| `#EEF9CF` lima clarito | `#E3F1FD` celeste muy claro | fondo de los íconos en las cards |
| `#F2F4F0` gris claro (fondo) | `#F3F6FA` | fondo general de la página |
| `#0F1B15` texto | `#0B1B2E` | títulos y texto principal |
| `#5C6862` texto apagado | `#5B6B7C` | párrafos |
| — | `#0089E7` azul brillante | links, hover y detalles (es el azul de "Asociados" en el logo) |
| — | rojo `#E5484D` | **solo** el puntito de las etiquetas tipo "• SOBRE EL ESTUDIO" y el punto dentro del círculo de los botones. Nada más. |

Mantené los mismos degradés y brillos del template (por ejemplo, el resplandor del banner de contacto y del hero) pero en estos azules.

## Paso 3: tipografía
Igual que el template: **General Sans** para títulos (de Fontshare: https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap) e **Inter** para el texto (Google Fonts). Mismos tamaños, pesos y espaciados que la referencia.

## Paso 4: secciones (mismo orden y diseño que el template, adaptadas)

**Header**: igual. A la izquierda el isotipo en su cuadradito más "Contadores Asociados". Menú en pastilla: Inicio, Nosotros, Servicios, Proceso, Preguntas, Contacto. A la derecha, el botón "Consultar por WhatsApp" con el circulito.

**1. Hero**: igual, con fondo azul noche, grilla y degradé.
- Etiqueta: "• 40 AÑOS DE EXPERIENCIA"
- Título: algo como "Tu contabilidad e impuestos, en orden." (podés mejorarlo, máximo 3 líneas como el template)
- Párrafo: "Consultoría impositiva, contable y administrativa para emprendedores, comercios, tiendas online y empresas en Encarnación y todo Paraguay."
- Botones: "Consultar por WhatsApp" y "Ver servicios"
- Tildes: "Atención presencial y online" · "Asesoramiento a medida" · "40 años de experiencia"
- **Sin foto** (el cliente no quiere fotos). En el lugar de la foto, una card del mismo tamaño y radio con un degradé azul (`#00295D` → `#0089E7`) y el isotipo grande en blanco. Encima, las mismas dos tarjetas flotantes del template: arriba a la derecha, la celeste: "Tus impuestos, explicados en simple."; abajo a la izquierda, la blanca: "Primera consulta · Por WhatsApp, sin compromiso".

**2. Cinta que se mueve** (en el template, "Trusted By" con logos): igual, pero con rubros e íconos de línea: Emprendedores · Comercios · Tiendas online · Pymes · Empresas · Facturación electrónica · RUC · IVA. Nada de logos de empresas inventadas.

**3. Sobre el estudio** (About Preview): igual. Etiqueta "• SOBRE EL ESTUDIO", título "Un estudio que te acompaña en cada decisión." y el texto de presentación:
"Contadores Asociados es un estudio contable en Encarnación, Paraguay. Brindamos consultoría impositiva, contable y administrativa a emprendedores, comercios, tiendas online y empresas. Ayudamos a ordenar la contabilidad, entender las obligaciones tributarias y mejorar la gestión administrativa del negocio."
- Tildes: "Asesoramiento adaptado a tu negocio" · "Comunicación clara en cada paso" · "Desde que abrís tu negocio hasta que crece"
- Botón "Hablar con el estudio" (va a WhatsApp).
- **Sin foto**: en vez de la foto, un panel azul con degradé y un "40" gigante con "años de experiencia" abajo, y el isotipo como marca de agua. La tarjetita oscura que se superpone queda igual: "PRIMERO ESCUCHAMOS / Después ordenamos los números y armamos un plan claro."

**4. Servicios** (Practice Areas): misma grilla de cards blancas de 3 columnas, con ícono en cuadradito celeste, título, descripción y botón con circulito. Etiqueta "• SERVICIOS", título "Todo lo que tu negocio necesita, en un solo estudio."
Son 15. Mostrá los primeros 9 y un botón "Ver todos los servicios" que despliega los otros 6 con animación. El botón de cada card dice "Consultar" y abre WhatsApp con el mensaje "Hola, quisiera consultar por: <servicio>".
1. Asesoramiento impositivo: revisamos qué impuestos aplican a tu negocio y organizamos un calendario de obligaciones.
2. Declaraciones juradas: calculamos los impuestos y preparamos las declaraciones mensuales y anuales.
3. Inscripción y actualización del RUC: te acompañamos en el alta y en los cambios de actividad, domicilio o datos.
4. Contabilidad mensual para empresas: registramos operaciones, conciliamos cuentas bancarias y mantenemos los registros al día.
5. Facturación electrónica: te ayudamos a implementar la emisión de comprobantes y a ordenar la facturación.
6. Liquidación de sueldos: salarios, vacaciones, aguinaldos y otros conceptos de nómina.
7. Abrir un negocio: formalización, trámites iniciales y organización contable desde el primer día.
8. Contabilidad para tiendas online: conciliamos ventas, cobros, comisiones y devoluciones de tiendas online y medios de pago.
9. Regularización tributaria: revisamos declaraciones pendientes, inconsistencias y deudas, y definimos cómo ponerte al día.
10. Cierres contables y estados financieros: cierre del ejercicio, balance y estado de resultados.
11. Organización administrativa: procesos para compras, pagos, cobranzas y archivo de documentación.
12. Cuentas por cobrar y por pagar: vencimientos, saldos de clientes y compromisos con proveedores, en orden.
13. Presupuestos y flujo de caja: proyectamos ingresos, gastos y necesidades de efectivo para anticipar faltantes.
14. Análisis de costos y precios: calculamos el costo real de cada producto o servicio y revisamos su margen.
15. Informes de gestión: indicadores de ventas, gastos y rentabilidad para tomar mejores decisiones.

**5. Proceso** (Our Process): igual, con el bloque oscuro redondeado, la grilla y las 4 cards numeradas. Etiqueta "• CÓMO TRABAJAMOS", título "Un proceso claro. Un negocio más ordenado.", bajada "Cuatro pasos para que siempre sepas en qué está tu contabilidad."
01 Escuchamos: nos contás tu situación, tu negocio y lo que más te preocupa.
02 Analizamos: revisamos tus papeles e impuestos y te explicamos las opciones.
03 Planificamos: definimos juntos qué hacer, cuándo y quién se encarga de cada cosa.
04 Acompañamos: lo llevamos adelante y te mantenemos al tanto todos los meses.

**6. A quién atendemos** (va en el lugar de "Client Feedback", con el mismo diseño de 3 cards blancas centradas): **no inventes testimonios**, el cliente todavía no tiene. Etiqueta "• A QUIÉN ATENDEMOS", título "Para cada etapa de tu negocio." Hacé 4 cards en vez de 3, si queda bien en la grilla:
- Emprendedores: "Arrancás tu negocio y querés hacerlo en regla desde el primer día."
- Comercios: "Impuestos, facturación y sueldos al día, sin perder tiempo."
- Tiendas online: "Ventas, cobros y comisiones de cada plataforma, todo conciliado."
- Pymes y empresas: "Contabilidad mensual, cierres e informes para decidir mejor."
Donde el template pone las iniciales en el circulito, poné un ícono.

**7. El titular** (va en el lugar de "Meet the Team"): es una sola persona y sin foto. Mantené el encabezado del template (etiqueta "• QUIÉN TE ATIENDE", título "Experiencia y atención personal.") y abajo una sola card ancha, con el mismo estilo de las cards del equipo: un círculo grande con las iniciales "AF" en degradé azul, "CONTADOR TITULAR", "Lic. Augusto Nicolás Fernández Marinoni" y "40 años asesorando a personas, comercios y empresas." Botón "Escribile por WhatsApp".

**8. Por qué elegirnos** (Why Choose): igual. Título "Un estudio que pone la claridad primero." Las 4 cards:
- Comunicación clara: te explicamos todo en lenguaje simple y te mantenemos al tanto.
- Atención personal: entendemos tu negocio, tus objetivos y lo que te preocupa.
- 40 años de experiencia: conocemos el sistema tributario paraguayo y sus cambios.
- Presencial y online: atendemos en la oficina o a distancia, como te quede mejor.
**Sin la foto de los libros**: en su lugar, un panel azul con degradé y 3 datos grandes (40 años · 15 servicios · Presencial y online).

**9. Preguntas frecuentes** (FAQ): igual, con el acordeón de "+". Botón "Hacer una consulta" (WhatsApp).
- ¿Cómo hago la primera consulta? → Escribinos por WhatsApp contándonos brevemente tu situación y coordinamos una reunión presencial u online.
- ¿Atienden solo en Encarnación? → La oficina está en Encarnación, pero también atendemos de forma online.
- ¿Qué horario tienen? → De lunes a viernes, de 8 a 18 hs.
- ¿Me pueden ayudar a abrir mi negocio? → Sí. Te orientamos en la formalización, la inscripción en el RUC y la organización contable desde el primer día.
- ¿Llevan la contabilidad de tiendas online? → Sí. Conciliamos ventas, cobros, comisiones y devoluciones de tiendas online y medios de pago.
- ¿Cuánto cuestan sus servicios? → Depende del tipo de trabajo y del tamaño del negocio. Escribinos y te pasamos un presupuesto a medida.
Dejá un comentario `<!-- TODO: revisar preguntas con el cliente -->`.

**10. Blog** (Latest Insights): **sacalo**, el cliente no tiene.

**11. Banner de contacto** (Contact CTA): igual, con el mismo resplandor. "• HABLEMOS" / "Ordenemos los números de tu negocio." / "Contanos brevemente tu situación y te respondemos para ver cómo podemos ayudarte." / botón "Escribir por WhatsApp".

**12. Contacto** (Contact Form): igual, con las cards de datos a la izquierda y el formulario a la derecha.
- Cards: WhatsApp +595 985 486348 · Mail consultas@contadoresasociados.com.py · Oficina Encarnación, Paraguay · Horario Lunes a viernes, 8 a 18 hs.
- Formulario: Nombre, Teléfono (opcional), Servicio (select con los 15 servicios + "Todavía no sé"), Mensaje. **No hay servidor**: el botón "Enviar consulta" arma el mensaje con los datos y abre WhatsApp (`wa.me/595985486348?text=...`).
- Abajo, una card ancha con el mismo radio con el mapa de Google embebido. La ubicación está en https://share.google/n7S8SyVve4wCM8TU5: seguí la redirección (`curl -sIL`) para sacar el lugar o las coordenadas y armá el iframe con `https://www.google.com/maps?q=<lugar o lat,lng>&output=embed`. Si no podés resolverlo, usá "Encarnación, Paraguay" y dejá un TODO. Agregá un botón "Cómo llegar" que abra ese link.

**13. Footer**: igual, con el wordmark gigante abajo. Logo y la frase "Creando soluciones", los datos de contacto y la pastilla del horario, links a las secciones y a las categorías de servicios. Sin columna "Legal". En el wordmark gigante, "CONTADORES ASOCIADOS" ocupando todo el ancho (en dos líneas si hace falta), con el mismo color apagado del template pero en azul grisáceo. "© 2026 Contadores Asociados" y el crédito "Web hecha por Cono" con link a https://instagram.com/cono.agency, igual que en las otras webs del repo.

**Botón flotante de WhatsApp** abajo a la derecha, en todas las pantallas. No pongas el badge "Made in Framer".

## Animaciones (además de las del template)
Que se sienta viva y premium, pero sin exagerar:
- **Contadores que suben** al aparecer en pantalla: el "40" de años, los "15" servicios y cualquier número grande arrancan en 0 y suben con easing (unos 1,5 s, una sola vez).
- Títulos que aparecen palabra por palabra o línea por línea (fade + subida suave).
- Cards que entran escalonadas (stagger) al hacer scroll.
- Tarjetas flotantes del hero con un movimiento suave de "flotar" en loop.
- Leve parallax en los paneles con degradé y en la grilla de fondo.
- Hover de las cards: se elevan con sombra, y el circulito de los botones se mueve o crece.
- Los pasos del proceso se encienden uno tras otro al entrar en pantalla.
- Resplandor del banner de contacto que se mueve lento.
- Todo con IntersectionObserver y CSS (nada de librerías pesadas), fluido a 60 fps, y desactivado con `prefers-reduced-motion`.

## Datos del cliente
- Estudio: Contadores Asociados · slogan "Creando soluciones" · "Consultora impositiva administrativa contable"
- Titular: Lic. Augusto Nicolás Fernández Marinoni (40 años de experiencia)
- Encarnación, Paraguay · atiende presencial y online · lunes a viernes de 8 a 18 hs
- WhatsApp: +595 985 486348 → `https://wa.me/595985486348?text=Hola,%20quisiera%20hacer%20una%20consulta`
- Mail: consultas@contadoresasociados.com.py (**pendiente de confirmar**: ponelo en un solo lugar fácil de cambiar)
- Dominio: www.contadoresasociados.com.py
- No tiene redes: no pongas íconos de redes.
- Idioma: español de Paraguay, cercano pero profesional (voseo neutro está bien). Nada de argentinismos como "che" o "laburo".

## Logos (en `assets/`)
- `logo.png`: logo horizontal completo. `isotipo.png`: las letras "CA".
- Los dos tienen fondo blanco: quitáselo con Python + Pillow y guardá versiones transparentes, además de una versión blanca del isotipo para los fondos oscuros.
- El favicon sale del isotipo.

## Técnico
- Responsive igual que el template en todos sus breakpoints. En mobile, el menú hamburguesa como en la referencia.
- SEO: title, meta description, Open Graph, `lang="es-PY"` y JSON-LD tipo `AccountingService` (Encarnación, teléfono, mail, horario Mo-Fr 08:00-18:00).
- `.htaccess` para Hostinger: forzar HTTPS y redirigir sin www a www.contadoresasociados.com.py.
- Imágenes optimizadas, que cargue rápido. Respetá `prefers-reduced-motion`.
- Al final, generá `contadores-asociados.zip` con todo listo para subir a `public_html`.

## Control final
Sacá capturas de tu versión con los mismos anchos que la referencia y comparalas de a pares, sección por sección. Arreglá las diferencias de espaciado, tamaño, radio, sombra o animación hasta que quede igual (salvo los colores y textos que cambiamos). Cuando termines, pasame las capturas finales.
