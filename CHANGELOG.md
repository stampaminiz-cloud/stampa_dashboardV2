# Cambios del panel y la landing

Formato: la versión más nueva arriba. El panel y el backend llevan el mismo número; cómo se numera está en `docs/versiones.md` del backend.

## 1.17.1 (22/12/2026) — El escáner avisa si la cámara no vuelve

La cámara se apaga al salir de la pestaña y se prende sola al volver. Si el celular no la devolvía, quedaba la pantalla en negro sin ningún aviso (Sentry 22/12, "Camera not found.").

**Arreglos**
- Escáner y pantalla del mostrador: si la cámara no prende, sale el aviso con un botón **Reintentar**, sin recargar la página.

Pruebas: `tests/ui/escaner-camara.spec.ts` (2, nuevas).

## 1.17.0 (10/12/2026) — Sumar un empleado con su link, sin QR

Cada empleado usa su propio celular. El QR del link, al escanearlo con la cámara, abría el link en Safari y no en el ícono de inicio, y confundía.

**Cambios**
- Equipo: **Sumar** abre directo el alta de la persona. Se va la elección entre persona y celular del local, y el QR del link.
- Al crear un empleado, la pantalla final trae su PIN y su link, con **Mandar por WhatsApp** y **Copiar link**. El PIN no va en el mensaje.
- Cada empleado que escanea tiene **Mandar link** en su fila, para reenviarlo.
- Los celulares ya vinculados siguen en la lista de Equipo con **Quitar**; la etiqueta pasa a "Celular vinculado".
- La ayuda y el paso de la guía inicial explican cómo sumar un empleado.
- La app de iPhone y su QR de vinculación quedan sin entrada hasta que se active.

Pruebas: `tests/ui/equipo-sumar-sin-qr.spec.ts` (3, con la API simulada). Backend sigue en 1.16.1.

## 1.16.0 (09/12/2026) — Link fijo del escáner, plan otorgado y nueva imagen del link

**Cambios**
- Escáner: link fijo del local (`/escaner/l/<negocio>`), el mismo para todos los empleados. En iPhone pide agregarlo a la pantalla de inicio antes de vincular, y el ícono se vincula solo al abrirlo (en iOS el acceso directo guarda sus datos aparte de Safari, por eso antes volvía a pedir elegir empleado o administrador).
- Equipo: el QR y el link del local están siempre a la vista, con WhatsApp, copiar y descargar QR. Invitar a alguien por WhatsApp manda el link fijo.
- Plan otorgado: selector en /admin y planes con precio promocional.
- Nueva imagen del preview del link (título de la landing y tarjeta, sin el monstruito).

Pruebas: `tests/ui/escaner-link-fijo.spec.ts` (5, con la API simulada). Backend en 1.16.0.

## 1.15.2 (25/11/2026) — Empresas con bloques distintos

**Cambios**
- Empresas: "Para cadenas, y para todo lo que se parece" es ahora un selector. Tocás un rubro (Eventos, Gimnasios, Tiendas, Gastronomía, Belleza u otro) y cambian el título, el texto, tres puntos y una tarjeta de ejemplo. Los textos son un primer borrador.
- Empresas: "Lo que necesita una empresa" pasa a una lista de dos columnas con tilde, sin tarjetas con íconos grandes.
- Empresas: "En marcha en semanas" es una línea de tiempo con Semana 1 a 4 (vertical en el celular).
- Arreglo: el logo STAMPA de la barra de Empresas heredaba el fondo gris de la etiqueta "Empresas" (un `span` dentro de `.l2-ebrand`); ahora la etiqueta tiene su propia clase.

## 1.15.1 (25/11/2026) — Empresas alineada con la landing

**Cambios**
- Empresas: la barra suma el botón de sol y luna, "Ingresar" como link discreto y el menú en el celular. En el celular se esconden el botón de demo (queda el del título) y la etiqueta "Empresas" para que no se desborde.
- Empresas: modo oscuro. Sigue el tema que elegiste en la landing; las barras, filas, tarjetas, formulario y chips usan los colores del sistema (antes tenían el blanco fijo).
- Empresas: "En marcha en semanas" sin los números 01 al 04; cada paso lleva un ícono.
- Empresas: sección "Para cadenas, y para todo lo que se parece" con productoras de eventos, gimnasios y clubes, tiendas y marcas, gastronomía, belleza y bienestar, y "¿Otro rubro?". Los textos son un primer borrador.
- Empresas: el pie tiene la estructura del de la landing (logo, frase, botón a la demo y tres columnas). "Ver planes" lleva a los precios; se fue "Stampa para negocios".
- El logo STAMPA es texto en la letra de la marca (`components/brand/Wordmark.tsx`) en la landing, Empresas, el ingreso, el registro y el onboarding. Se terminó la imagen `wordmark.png` con la M deformada.

## 1.15.0 (20/11/2026) — Tarjeta del local

**Cambios**
- Diseño: la opción de Nueva tarjeta se llama "Tarjeta del local" y arranca con el nombre del negocio.
- Clientes: en la ficha de un socio, "Dar de baja" y "Eliminar" (para siempre, con confirmación en rojo). La ficha se cierra al eliminar. "Volver a sumarlo" también anda para quien se agregó directo.
- Diálogos propios con el estilo de Stampa en lugar de los del navegador (`lib/confirmar.tsx`): 11 lugares entre el panel y la web app del escáner.
- Los ejemplos de los campos siguen el rubro del negocio (`lib/ejemplos.tsx`): un gimnasio ve "Clase gratis" y "Día de invitado", no café. En Premios, Diseño, Notificaciones y el onboarding.

## 1.14.1 (20/11/2026) — Pase único (Club VIP)

**Cambios**
- Diseño: "Nueva tarjeta" tiene la opción Club VIP (pase único, por invitación). Premios y Diseño quedan simples, sin interruptores: nombre del pase, beneficio permanente y beneficio mensual; el color sigue al de la tarjeta.
- La vista previa del pase muestra el beneficio del mes dentro de la franja, debajo de "Socio Nº", y deja solo TITULAR y MIEMBRO DESDE abajo.

## 1.14.0 (20/11/2026) — El Club VIP como carnet

**Cambios**
- Clientes: la ficha tiene una fila por tarjeta ("Sellos 7 de 8", "Puntos 120 pts", "Club VIP · Socio Nº 001") y se abre solo la que tocás; arranca abierta la primera con algo para hacer. Botón "Agregar cliente" (nombre, email y tarjeta).
- Club VIP en la ficha: número de socio, beneficio del mes con "Entregar café del mes", "Sacar del Club" (da de baja) y "Volver a sumarlo".
- Premios, Niveles: "Beneficio una vez por mes" (con nombre) cuando la tarjeta es solo por invitación, y la sugerencia "Llamarlo Club VIP" al quedar un solo nivel.
- Diseño: la vista previa del Club no lleva QR y muestra MIEMBRO DESDE y el beneficio del mes.
- Web app del escáner: STAMPA en texto (sin el recorte con la M estirada), sin el aro azul de Safari alrededor del PIN, el PIN entra solo al completar los 4 números y el acceso de dueño es un renglón sobre el teclado; busca por número de socio y muestra el carnet del Club con "Entregar" el beneficio del mes.

## 1.13.1 (19/11/2026) — El color de las tarjetas nuevas y de los niveles

**Arreglos**
- Diseño, tarjeta nueva: ya no manda un color inválido; arranca con el color, los textos y el logo de la primera tarjeta (lo resuelve el backend).
- Membresía: los niveles siguen al color de la tarjeta mientras no se hayan editado a mano, en Diseño (vista previa, chips y miniatura) y en el onboarding (antes mostraban un Bronce fijo, beige).

## 1.13.0 (19/11/2026) — Últimos arreglos

**Arreglos**
- Inicio: las tarjetas "Nuevos este mes" y "Premios entregados" perdían el fondo de color del ícono.
- Los selectores de tarjeta tenían dos flechas encimadas.
- Sucursales: el nombre de la principal sigue al del negocio (backend).

**Cambios**
- Analítica: el selector de tarjeta pasa a chips chicos en su propia fila. "Comparación entre tarjetas" es una columna por tarjeta, con su número y sus barras. "Respuestas del formulario" muestra el reparto en una barra y, al tocar una respuesta, su detalle con el botón de avisar.
- Premios: pestañas de tarjeta (como Programa / Clientes) y un gráfico de premios por semana.
- Formulario: Nombre y Email vienen puestos y se editan como los demás (texto, ayuda y, en el nombre, si se pide o se muestra). El email se pide siempre.
- Membresía: 1 a 6 niveles, "Solo por invitación" (no sale en el QR; se suma desde la ficha del cliente en Clientes) y foto de fondo opcional. Sin puntitos: el pase muestra el nivel y el siguiente.
- Equipo: una sola lista con personas y celulares, y un solo botón "Sumar" que pregunta si es una persona o un celular.
- Configuración: Mis alertas y Plan, lado a lado; el WhatsApp rotula "Tipo" y "Texto en la tarjeta"; las pantallas muestran su dirección fija.
- Pantalla del mostrador: con la tarjeta de sellos completa, muestra el premio con el botón "Entregar premio" (si nadie toca en 15 segundos vuelve a esperar) y después "¡Entregado!" con la tarjeta de nuevo en 0. En Configuración, "Cómo suman tus clientes", el interruptor "Entregar el premio al apoyar el pase" (apagado de fábrica) lo entrega solo. Solo sellos.
- Onboarding: al subir el logo, la tarjeta toma el color con más presencia del logo (en un tono más oscuro si es muy claro para el texto blanco), salvo que ya hayas elegido otro. Lo avisa debajo de los colores. Con un logo sin color (blanco y negro) pide que elijas uno. Sin logo, queda el color que elijas (o el verde de fábrica).
- Diseño: al subir un logo nuevo, si tiene un color distinto al de la tarjeta, aparece "Usar el color de tu logo". El color no cambia solo.
- Logo: solo "STAMPA" en la letra de la marca, sin mascota, en el menú y en todos lados. Carga sin texto: el nombre con una línea al abrir el panel y la forma de la sección al pasar de una pestaña a otra.

## 1.12.1 (19/11/2026) — Ya sumaste y reglas más claras

**Arreglos**
- Pantalla del mostrador: si el cliente volvía a apoyar el pase enseguida, mostraba "¡Sumaste!" y el sello nuevo aunque no sumaba nada. Ahora dice "Ya sumaste", sin festejo ni "+N". Con regla de frecuencia, avisa el límite ("Hoy ya sumaste, volvé mañana").

**Cambios**
- Configuración, reglas: con "1 por día" el tiempo mínimo entre sumas se deshabilita (no tiene efecto) y queda en "Sin mínimo". Aclara que el día cambia a medianoche, hora del local.

## 1.12.0 (19/11/2026) — La pantalla con la marca del negocio

**Cambios**
- La Pantalla Stampa se viste con lo que el negocio configuró en la tarjeta: colores, logo, íconos de sello e imagen del premio. Stampa queda en un renglón al pie. Si un color no se lee sobre el fondo, se cae a blanco o negro.
- Visor de cámara cuadrado con las esquinas marcadas, y un estado "Leyendo tu pase" con barra de carga.
- Sellos: la tira muestra los íconos del negocio y el sello nuevo se anima. El premio usa el mensaje y la imagen que el negocio cargó en Diseño, y el nombre del premio.
- Puntos: avisa qué premio se desbloqueó y muestra el catálogo (hasta cuatro filas, lo canjeable primero).
- Niveles: barra hacia el próximo nivel, y al subir se ve la insignia con los colores del nivel y su beneficio.
- La última marca se guarda en el navegador para que la pantalla no arranque con colores genéricos.
- Configuración: se quita el selector "Cómo se entrega el premio" (siempre lo entrega un empleado) y su frase de la ayuda.

## 1.11.0 (19/11/2026) — Extender la prueba desde /admin

**Cambios**
- En el detalle de una cuenta en prueba (o con la prueba vencida y sin haber pagado nunca) hay una tarjeta "Prueba gratis" con botones +7, +14 y +30 días. El cambio queda en el historial del negocio ("Prueba extendida N días"). Necesita el backend 1.11.0.

## 1.10.3 (18/11/2026) — Cámara de la pantalla

**Arreglos**
- La pantalla del mostrador (`/pantalla`) no podía usar la cámara: el encabezado `Permissions-Policy` general la bloqueaba y solo `/escaner` tenía permiso. Ahora `/pantalla` también puede pedir la cámara (solo del propio sitio, nunca en un iframe).

## 1.10.2 (18/11/2026) — Menos texto, Configuración compacta

**Cambios**
- Menos texto explicativo en todas las pestañas: se quitaron los subtítulos y las notas que repetían lo obvio, y la tarjeta "Consejos" de Notificaciones. Las filas de "Para atender" en Inicio llenan su tarjeta.
- Configuración: "Cómo suman tus clientes" y "Reglas del programa" en dos columnas parejas; "Cancelar" de Vincular una pantalla con el mismo tamaño que los demás controles; las opciones de "Quién suma" se acomodan en pantalla angosta.
- Centro de ayuda de Configuración: se quitan zona horaria, cliente inactivo, máximo por día, tiempo mínimo, saltear la regla, días dobles y cumpleaños.
- Se quita "Sumar igual" del escáner web y el interruptor de saltear la regla (nadie puede saltearla). Necesita el backend 1.10.2.

## 1.10.0 (18/11/2026) — Pantalla Stampa

**Nuevo**
- `/pantalla`: una tablet o un celular fijo en el mostrador, con la cámara mirando al cliente, que lee el QR del pase y suma sin empleado. Muestra el resultado según el tipo de tarjeta: sellos (con la barra y el premio al completar), puntos (con lo que suma, el saldo y el aviso cuando ya alcanza para canjear) y niveles (con la visita, el nivel y cuánto falta para el siguiente). Si la regla del local frena la suma, dice cuándo vuelve a poder. Con una tarjeta de puntos por monto pide que un empleado sume la compra.
- Se queda prendida sola (la pantalla no se apaga), la cámara no se reinicia entre un cliente y otro y avisa si el dueño la desactivó o la quitó.
- Configuración, Cómo suman tus clientes: "Quién suma" pasa a opciones para elegir (Escanear con el equipo, Pantalla en el mostrador, Con cada cobro y Cajita Stampa; las dos últimas dicen Próximamente). Desde Growth. Si hay una tarjeta por monto, avisa que la pantalla no puede sumarla sola.
- "Pantallas del local": vincular una pantalla con un link de un solo uso (24 horas) y un QR para abrirlo en la tablet, ver cuándo se usó por última vez y quitarla.
- Modo oscuro en el panel, el escáner web, la pantalla del mostrador y la ayuda. Se elige en Configuración, Apariencia (Claro, Oscuro o Automático, que sigue al dispositivo) o con "Modo oscuro" en el menú de tu usuario. Se guarda en cada navegador y cambia al instante, sin recargar. La landing, el ingreso, el alta, los formularios públicos de cada negocio, los pases y el panel de administración de Stampa quedan claros. Las vistas previas de lo que ve el cliente (formulario y pedido) también quedan claras.

Necesita el backend 1.10.0.

## 1.9.0 (14/11/2026) — Web, onboarding y guía inicial

**Cambios**
- Landing: ocupa todo el ancho (con 24 px de margen; antes se frenaba en 1.240 px), header más alto con el logo de 18 a 34 px, título del hero más grande y un iPhone que flota solo, sin recuadro gris, con el pase real: suma un sello y le cae un aviso. El gráfico de "Sabés quién volvió" llena su bloque (sin huecos). Vuelve el cierre naranja, ahora grande y con una pila de tarjetas, y el pie lleva el logo.
- Las tarjetas de la landing usan el diseño real del pase: el logo solo arriba a la izquierda y "Powered by Stampa" bajo el QR. Sin logo, círculo con la inicial y el nombre.
- Ingresar, Crear cuenta y Recuperar contraseña: logo de 46 px centrado sobre el formulario, campos y botón más grandes, y los enlaces juntos debajo del botón.
- Onboarding: la tarjeta de al lado es el pase real desde el primer paso, en sellos, puntos y membresía. Pide al servidor las mismas imágenes que la pantalla final (logo y franja) y se actualiza 0,45 s después de cada cambio.

**Nuevo**
- Guía inicial: al terminar el onboarding se oscurece la pantalla y se resalta de a una cosa (formulario, empleado, celular del local y primer escaneo). Se puede saltar con "Saltar guía" o Esc, y se retoma con "Seguir guía".
- Primeros pasos pasa a una sola línea en Inicio: barra de avance, "x de 4", "Seguir guía" y, si falta, "Sumar WhatsApp". Se va solo al llegar a 4 de 4.
- Menos texto: un solo botón "Ayuda" en la barra de arriba, con las preguntas de la pantalla abierta (Clientes, Premios, Pedidos, Diseño, Equipo, Sucursales y Configuración). Las explicaciones largas pasaron ahí y se sacaron los íconos (i). Lo que hace falta para no equivocarse (una pérdida, algo que no se puede deshacer, una regla que ven los clientes) sigue escrito en la pantalla, en una línea. En el celular el botón queda solo con el ícono.

## 1.8.1 (14/11/2026) — Sesión del PIN

**Arreglos**
- Escáner web: la sesión del empleado se renueva con el uso. Guarda el token nuevo que manda el servidor cuando el actual tiene más de un día, y la sesión no vence mientras se use. Necesita el backend 1.8.1.

## 1.8.0 (13/11/2026) — Escáner web y nueva web

**Nuevo**
- `/escaner`: la app de escaneo en el navegador, para iPhone, Android y la compu de la caja. Copia la app pantalla por pantalla (mismos colores, textos y medidas, sin íconos ni emojis): bienvenida, vincular, PIN, dueño o administrador con email, bienvenida de 5 páginas, escáner, tarjeta del cliente, buscar y ayuda. Tiene todo lo de la app (sucursales, sellos, puntos por visita y por monto, canjes, membresía, cumpleaños, días dobles, aviso de doble escaneo, deshacer) y suma:
  - pestaña Hoy, con lo que sumó cada empleado y Deshacer hasta 10 minutos;
  - búsqueda por los últimos dígitos del teléfono;
  - aviso de la regla de frecuencia del local, con "Sumar igual" si el dueño lo permite.
- Al vincular el celular no se muestra ningún cartel: el consejo de agregarlo a la pantalla de inicio sale una sola vez, como ventana, ya adentro y después de la bienvenida.
- Equipo, en dos bloques:
  - **Personas**: el dueño, los encargados y los empleados, con un solo botón "Sumar a alguien". Primero se elige qué va a hacer (escanear en el mostrador, con un PIN; o manejar el panel, con su email) y después se piden sus datos. Al crear un empleado, el PIN se muestra una sola vez, junto con "Mandar link por WhatsApp" (el PIN nunca va en el mensaje).
  - **Celulares del local**: mandar el link por WhatsApp, copiarlo o mostrarlo como QR (un solo uso, 24 h), la lista de celulares vinculados con "Quitar", y la app de iPhone y su QR en una línea aparte.
- "Nuevo PIN" para cada empleado: el PIN anterior deja de servir y el nuevo se muestra una sola vez.
- Se puede agregar a la pantalla de inicio (`public/escaner.webmanifest`). No se indexa.
- Configuración → "Cómo suman tus clientes", con el mismo diseño que "Reglas del programa" (a la izquierda lo del negocio, a la derecha una fila por tarjeta, y cada toque se guarda solo): máximo por día, horas entre una y otra y si el empleado puede saltear la regla. Lo que todavía no existe (modo automático, pago conectado, premio sin personas) aparece como "Próximamente". Starter: solo "1 por día" (`customLimits` en `data/plans.ts`).
- Ayuda: escáner web, Deshacer desde Hoy, búsqueda por teléfono y la regla de cada cuánto suma.

**Cambios**
- Nombres: "Scanner" pasa a "Empleado" y "Administrador" a "Encargado" en Equipo, la barra lateral, el escáner web, la ayuda y los alertas. En el backend siguen siendo los roles `scanner` y `manager`.
- Primeros pasos: los textos de crear un empleado y de activar el celular apuntan al link por WhatsApp.
- Configuración: "Seguridad" pasa a estar debajo de "Mi cuenta"; "Reglas del programa" y "Cómo suman tus clientes" quedan juntas.
- La cámara se permite solo en `/escaner` (Permissions-Policy); el resto del sitio la sigue bloqueando.
- Lector de QR: `qr-scanner` 1.4.2 (usa el lector del navegador donde existe y el propio en Safari de iPhone).
- Landing: el hero lleva el producto al lado (una tarjeta que suma sellos), sin etiquetas sobre los títulos ni secciones que entran con fundido, sin animaciones con rebote, y sin los tres pasos numerados ni los números gigantes. "Elegí tu rubro" reemplaza a la frase del rubro y a "Probala". El caso de Surge Málaga reemplaza al carrusel de negocios, con la fuente del dato (su panel). Las preguntas frecuentes pasan de 8 a 5 y el cierre naranja se une al pie.
- Las tarjetas de la landing, de Empresas y del onboarding son copia de las reales del Wallet: sellos sin íconos, puntos con barra y membresía con escalera de niveles.
- Ingresar y Crear cuenta: sin la mascota ni los pasos; mismo marco, colores y botones que la landing, con la frase del rubro a la derecha. El plan elegido queda en una línea.
- Recuperar contraseña (pedir el link y elegir la nueva): mismo marco que Ingresar. La nueva contraseña lleva "Mostrar/Ocultar" y ya no pide repetirla.
- Onboarding: sin "Tip de Stampy" ni mascota. Barra de avance arriba y la tarjeta se va armando mientras completás (nombre, rubro, programa, color y logo).
- Celular: la página ya no se corre sola al ver los planes (el bloque "La tarjeta escribe por vos" no cambia de pestaña solo en pantallas chicas) y los planes se ven de a uno.

## 1.7.0 (29/10/2026) — Sesiones

**Nuevo**
- Configuración → Seguridad: "Cerrar sesión en todos los dispositivos", con confirmación. Cierra el panel en todas las compus y celulares (también en este) y la app de escaneo de quien entró con email; la de PIN sigue.

**Cambios**
- La sesión dura 14 días y se renueva sola mientras se use el panel (antes duraba 30 días fijos).
- Cambiar la contraseña cierra la sesión en los otros dispositivos, y lo dice debajo del botón.
- Primeros pasos: cargar el WhatsApp pasa a ser opcional. No cuenta en el "x de 4" y la tarjeta desaparece al completar los 4 pasos aunque no lo carguen.
- Configuración → WhatsApp: el desplegable de botones muestra solo los del rubro del negocio (feedback de Surge).

## 1.6.3 (27/10/2026) — Seguridad

**Arreglos**
- Next.js 16.4.3: corrige dos fallas críticas y una alta publicadas para 16.3 (no usábamos las funciones afectadas, pero queda al día). `npm audit` sin avisos.
- Encabezados de seguridad en todo el sitio: el panel no se puede meter dentro de otra página (X-Frame-Options y frame-ancestors), el navegador no adivina tipos de archivo, no se piden cámara, micrófono ni ubicación, y ya no dice que está hecho con Next.js.

## 1.6.2 (24/10/2026) — Landing en el celular y aviso de Pedidos

**Arreglos**
- Negocios que lo usan: en el celular las tarjetas se superponían y la frase de Surge no entraba. Ahora se deslizan de costado, una por vez, sin la tarjetita encima de la foto.
- Lo que hace tu tarjeta sola: en el celular las pestañas se partían en dos renglones y la barra del tiempo quedaba corrida. Ahora son tres iguales en una fila ("Avisos", "Cercanía", "Pedidos") con la barra abajo, y en Pedidos primero va el texto y después el celular.
- Panel, Pedidos: el aviso amarillo con el link "Ir a Configuración" pasó a ser una franja arriba de las pestañas ("Tu página de pedido todavía no está en la tarjeta") con el botón "Activarla", que lleva directo al número de WhatsApp en Configuración.

## 1.6.1 (22/10/2026) — Ajustes de la landing

**Arreglos**
- Los botones verdes y naranjas de la landing y de Empresas mostraban el texto en negro ("Probar gratis", "Crear mi tarjeta gratis", "Empezar gratis"): una regla general de los links les ganaba. Ahora las reglas base no le ganan a ninguna pieza.
- Sin selector Argentina / España: los precios salen del país de la IP, como antes.
- Sin el STAMPA grande al final del pie de página.

## 1.6.0 (22/10/2026) — Pedidos, landing nueva y Empresas

**Landing nueva** (components/landing2)
- Una sola hoja con marco, menú en píldora y el mismo sistema en todas las secciones: títulos en dos tonos, etiqueta chica en brasa y tarjetas como las del Wallet de hoy, en los tres modelos (sellos, puntos y membresía).
- Inicio: maqueta blanca de un barrio que se va llenando de negocios con Stampa. Cada uno que se suma se pinta, cae su pin y aparece un chip; arriba, los negocios del barrio y las visitas del día.
- Cómo funciona con un celular que guarda la tarjeta y la escanean; "Lo que pasa después" con la analítica al frente, avisos, la app de escaneo, WhatsApp y locales.
- "Lo que hace tu tarjeta sola": pestañas de avisos automáticos (cumpleaños desde Growth; bienvenida, te extrañamos y reseñas en Pro), cercanía (desde Growth, iPhone) y pedidos (Pro).
- Vidriera de negocios con el caso de Surge; Probala con rubro y modelo y el QR del negocio demo; precios reales por país con selector Argentina / España; preguntas nuevas sobre WhatsApp y pedidos; pie de página completo.
- Se borró la landing anterior (StampaLanding y components/landing).

**Empresas** (/empresas)
- Página para marcas con 4 locales o más: maqueta con los locales de una marca y lo que pasa en vivo, Pro contra Enterprise, los tres modelos, el panel por local, lo que necesita una empresa y cómo arrancamos.
- El pedido de demo se manda por WhatsApp con los datos ya escritos.


**Nuevo**
- Pestaña Pedidos (Pro):
  - productos con precio, por kilo (de a medio kilo) o por unidad, con pausa "sin stock" y hasta 30;
  - días de reparto, anticipación, pedido mínimo y formas de pago, con la página en vivo al lado;
  - pedidos recibidos, que se marcan como entregados.
- Página de pedido (`/p/[customerId]`): una sola página con la barra del total fija abajo. El botón dice qué falta. La dirección queda guardada; tiene aclaraciones y forma de pago. El pedido llega escrito al WhatsApp del negocio.
- Configuración → WhatsApp: cada botón puede ser "Directo a WhatsApp" o "Con pedido" (Pro).
- Inicio: "Pedidos esta semana" y "Pedidos para entregar hoy".
- Clientes: los pedidos y la dirección en la ficha; filtro "Pidieron por la tarjeta".
- Analítica: sección Pedidos (del botón al pedido, lo más pedido, días más elegidos, ticket promedio, clientes que repiten).
- Admin: plan especial de Mercado Pago por negocio (ej. Pro al precio de Growth).

**Mejoras de Pedidos**
- "Cómo se vende": por unidad, por kilo (de a ½ kg) o por 100 gramos. Con Enter se agrega otro producto.
- Zonas de reparto en Entregas; en Pedidos recibidos se ve la zona y se filtra por zona.
- Página de pedido: varios días en el mismo pedido, elegir la zona, "Sin stock" en lo pausado y el total por entrega y en total.
- Formas de pago según el país del negocio (en España, Bizum).
- Carga con Stampy en Pedidos, en la página de pedido y en WhatsApp de Configuración, que ahora se precarga con el panel.
- El selector de vistas de Pedidos es como el de Analítica, y todos los desplegables tienen la flecha con su margen.
- Vista previa de WhatsApp: los links del dorso dicen "Tocá para…" y el saludo lleva el nombre del negocio.

## 1.5.0 (21/10/2026) — WhatsApp en la tarjeta

**Nuevo**
- Configuración → WhatsApp en la tarjeta: número, hasta 2 botones sugeridos según el rubro (con el texto editable) y la línea del frente con vista previa. Todos los planes.
- Analítica → Clientes: Toques en WhatsApp, por botón.
- Inicio → Primeros pasos: "Cargá tu WhatsApp".
- Rubro nuevo en el onboarding y en Configuración: Carnicería / Almacén.
- Configuración → WhatsApp: dos columnas, con la vista en vivo de cómo lo ve el cliente (frente y dorso). Cada botón es una fila con su tipo y su texto; el título en la tarjeta sale del primer botón.
- Configuración → Reglas del programa en dos columnas: lo de todo el negocio a la izquierda y lo de cada tarjeta a la derecha.
- Analítica → Programa: "¿Cuándo viene tu gente?" pasa a ser un solo gráfico de líneas con visitas, canjes y registros por horario, con los colores de Stampa, sin las horas en que el local está cerrado y debajo de los destacados. Reemplaza el mapa de calor y las tarjetas de canjes y registros.
- Analítica → Clientes: empieza con los segmentos (activos, inactivos, nuevos, con Wallet), que antes estaban en Programa. "Clientes por nivel" pasa al final.
- Diseño (tarjetas de puntos): foto de fondo opcional.

**Arreglos**
- Formulario público: el desplegable mide y se ve igual que los campos de nombre y email (en el iPhone quedaba más chico).

## 1.4.0 (21/10/2026)

**Nuevo**
- Letras nuevas en todo el sistema: Red Hat Display (títulos) y Red Hat Text (texto), en lugar de Familjen Grotesk y Albert Sans.
- Analítica en dos secciones: **Programa** (lo que antes eran Resumen, Horarios y Tarjetas) y **Clientes**. La sección Pedidos se suma con Pedidos.
- Respuestas del formulario en tabla: por respuesta, clientes, % activos, visitas promedio y canjes. Con menos de 5 clientes no se muestran porcentajes ni promedios. La cantidad de clientes abre Notificaciones con esa audiencia ya elegida.

**Cambios**
- Barras de un solo color (verde de marca) en Analítica, Inicio, Premios y Clientes; sin degradés.
- Recorrido de clientes: el porcentaje va en gris y dice sobre quiénes se calcula ("97% de los registrados").
- Frecuencia de visita: la comparación con el período anterior va en una frase en gris.
- Mismo criterio en todo el sistema:
  - textos de apoyo en gris (el verde y el rojo quedan para estados: guardado, error, activo o inactivo, subió o bajó);
  - acciones sin flechas ("Ver clientes", "Mejorar plan");
  - textos sin rayas.
- Tarjetas del programa en Analítica con ícono del color de cada dato, igual que las de Inicio.
- Anillo de retención sin texto adentro: los números van en las tarjetas del costado.
- Grupos chicos: con menos de 5 clientes no se muestran porcentajes en Inicio (comparación con el período anterior), Analítica (programa y segmentos) ni en la comparación del anillo de retención.

**Arreglos**
- Botones, campos y menús toman la letra del sistema (algunos quedaban en Arial, por ejemplo "Cancelar suscripción").

## 1.3.1 (20/10/2026)

**Arreglos**
- Los estilos de marca y del sistema visual se importan directo en `app/layout.tsx` y no encadenados desde `globals.css`. El 20/10 un build de producción con caché vieja dejó el panel sin colores ni botones.

## 1.3.0 (20/10/2026) — sistema visual

**Nuevo**
- Letras propias: Familjen Grotesk (títulos) y Albert Sans (texto), cargadas una sola vez con next/font. Chau Inter, Plus Jakarta, Syne y DM Sans.
- Fondo salvia en todo el sistema (antes crema).
- Íconos de una sola familia (Tabler, un grosor), por nombre (`components/ui/Icon.tsx`): de 109 dibujados a mano quedan 3 que son dibujos (QR y gráfico). Sin emojis haciendo de ícono.
- Base del sistema (`styles/sistema.css`): 12 colores con nombre, botones, interruptor, avisos y chips únicos.
- Selectores propios de fecha y hora (`components/ui/DateTime.tsx`): programar envíos con horarios fuertes marcados, horarios de sucursal en 24 hs y cumpleaños con día, mes y año.
- Todas las pestañas del panel, landing, login, registro, onboarding y formulario público migrados al sistema.

**Arreglos**
- Onboarding: íconos de rubro correctos (gym y panadería tenían íconos equivocados).
- Login: textos en castellano (Bronce, Plata, Oro) e ícono de puntos correcto.
- Landing: en el plan destacado las tildes se ven.
- Clientes: las etiquetas no se parten en dos renglones.

## 1.2.0 (19/10/2026)

**Nuevo**
- Onboarding: el último paso muestra el pase real (Apple y Google).
- Premios → membresía: vista previa en vivo con los niveles que se están editando, y aviso si el logo no se ve sobre algún nivel (también en Diseño).

**Cambios**
- Inicio: el anillo muestra el período anterior en % (sin "pts").
- Notificaciones: "74 de 78" y a cuántos no les llega.

## 1.1.0 (15/10/2026)

**Nuevo**
- Notificaciones → Automáticas (Pro): bienvenida, a un sello del premio, te extrañamos y reseña en Google, con texto editable y cuántos salieron en el mes.
- Pro y Enterprise sin "Powered by Stampa" en la vista previa, el formulario y el cartel del QR.
- Premios → puntos: debajo de la regla, cuánto le cuesta al cliente llegar a cada premio del catálogo.
- Modal de nueva tarjeta: la regla de puntos completa (por visita o por monto).

**Cambios**
- Membresía: en Diseño queda "Color de la tarjeta" (Google Wallet, formulario y app) y los colores de cada nivel (Apple), sin texto ni etiquetas, que no cambiaban nada.
- Onboarding: más aire entre secciones, textos en castellano (Bronce, Plata, Oro), la opción recomendada ya no parece elegida y el selector de color nuevo con los colores del logo.
- Premios → vista previa: el logo deja el mismo margen que el pase real y el premio largo no se corta.

## 1.0.0 (14/10/2026)

Primera versión numerada: es lo que estaba en producción ese día.

- Panel: Inicio, Clientes, Analítica, Premios, Notificaciones, Formulario, Diseño, Equipo, Sucursales y Configuración.
- Premios con la regla de cada tarjeta y la tarjeta en vivo; Diseño solo para lo visual; Formulario para las preguntas y el QR.
- Selector de color con los colores del logo, paleta sugerida, color libre en todos los planes y aviso de contraste.
- Onboarding de 5 o 6 pasos, landing, centro de ayuda (`/ayuda`, con sesión) y panel de administración (`/admin`).
