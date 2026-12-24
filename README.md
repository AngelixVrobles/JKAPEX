<picture><source media="(max-width: 999px)" srcset=".github/readme/portada-movil.svg"><img src=".github/readme/portada.svg" width="100%" alt="JK APEX Supply Group. El sitio de un proveedor de Florida que vende suministros a agencias públicas y a empresas. Escrito a mano, sin frameworks. Hecho con HTML, CSS y JavaScript. En la imagen, la portada del sitio en la computadora y, delante, un teléfono donde se abre el menú y se llega a los clientes que atiende."></picture>

Quien compra para una agencia pública revisa códigos, registros y formas de pago antes de pedir un precio. Este sitio le deja todo eso a la vista, y además en una hoja que puede descargar y guardar en su expediente.

Está en vivo en [apexsupplygroupcom.com](https://apexsupplygroupcom.com). Todo lo que se ve aquí es información pública de la empresa, y [el código completo está en este repositorio](#mi-parte-y-el-código).

## Lo que revisa un comprador público

### Los códigos y las formas de contratar, a la vista

Las agencias clasifican cada compra con un código NAICS y otro PSC. Aquí están todos, al lado de lo que la empresa ya acepta y de lo que todavía tramita.

<picture><source media="(max-width: 999px)" srcset=".github/readme/escena-gobierno-movil.svg"><img src=".github/readme/escena-gobierno.svg" width="100%" alt="La sección para compras públicas del sitio, en tres fichas. Formas de contratar: mercado abierto, tarjeta de compra del gobierno y orden de compra disponibles; GSA y compra cooperativa, planificadas. Perfil de la empresa: St. Petersburg, Florida, distribuidor con cobertura nacional y registro en SAM.gov en proceso. Y la lista de códigos NAICS y PSC, con el 423850 marcado como principal."></picture>

### Diez categorías que se leen de un vistazo

Cada tarjeta dice qué es y qué incluye. Quien llega buscando guantes o tóner encuentra su categoría sin abrir un catálogo.

<picture><source media="(max-width: 999px)" srcset=".github/readme/escena-productos-movil.svg"><img src=".github/readme/escena-productos.svg" width="100%" alt="La sección de productos del sitio en la computadora: el titular «Ten consumable and operational categories» y las tarjetas de oficina, limpieza, mantenimiento, seguridad, cocina, papel, tinta y empaque, cada una con su icono y una frase."></picture>

### La hoja que piden las agencias

El *capability statement* resume a la empresa en una página tamaño carta. Está escrito en HTML, y el PDF que se descarga sale de imprimir esa misma página.

<picture><source media="(max-width: 999px)" srcset=".github/readme/escena-hoja-movil.svg"><img src=".github/readme/escena-hoja.svg" width="100%" alt="La hoja de capacidades de JK APEX en tamaño carta: encabezado con el logotipo, resumen de la empresa, las diez categorías que vende, lo que la distingue, y a la derecha sus datos de registro y sus códigos NAICS."></picture>

### En el teléfono, una sola columna

Las cuatro columnas de tarjetas se apilan, el menú se abre con un botón y los códigos se leen sin ampliar.

<picture><source media="(max-width: 999px)" srcset=".github/readme/escena-telefono-movil.svg"><img src=".github/readme/escena-telefono.svg" width="100%" alt="Tres teléfonos con el sitio: las categorías de productos en una columna, las formas de contratar con el gobierno y los pasos para comprar, desde enviar el pedido hasta recibirlo."></picture>

## Una letra para cada trabajo

El azul y el marino son los de la marca. Las letras se reparten el trabajo, y los códigos llevan una de ancho fijo para que un número no se confunda con otro.

<picture><source media="(max-width: 999px)" srcset=".github/readme/escena-identidad-movil.svg"><img src=".github/readme/escena-identidad.svg" width="100%" alt="La identidad del sitio: seis colores (marino, azul, azul claro, hielo, gris y oro) y tres letras. Libre Franklin para los titulares, IBM Plex Sans para el texto e IBM Plex Mono para los códigos."></picture>

## Decisiones técnicas

<details>
<summary><b>Sin framework y sin compilación</b></summary>
<br>

Es una página sin cuentas ni datos que guardar, así que no necesita más que HTML, CSS y JavaScript. Lo que hay en este repositorio es exactamente lo que está en vivo. La portada completa pesa 118 KB en nueve peticiones, contando las letras, y no deja ninguna cookie.

El coste es que no hay un panel para editarla: cada cambio de texto pasa por el código.
</details>

<details>
<summary><b>Un mismo HTML para la pantalla y para el papel</b></summary>
<br>

La hoja de capacidades tiene que caber en una página carta y cambiar cuando cambia la empresa. Como página web, unas reglas de impresión le fijan el tamaño y los márgenes, y el navegador la convierte en PDF.

El coste es que ese PDF se genera a mano: si la página cambia y nadie la imprime de nuevo, se queda atrás.
</details>

<details>
<summary><b>Lo que está en trámite se dice</b></summary>
<br>

El registro en SAM.gov está en proceso, y los contratos GSA y cooperativos están planificados. El sitio lo dice con esas palabras, porque en una compra pública ese dato se comprueba y uno falso deja fuera al proveedor.

El coste es que alguien tiene que acordarse de actualizarlo el día que cambie.
</details>

<details>
<summary><b>El movimiento se puede apagar</b></summary>
<br>

Las secciones entran con una transición corta y los números cuentan hasta su valor. Si el sistema del visitante pide menos movimiento, o si no hay JavaScript, todo aparece quieto y completo desde el principio.

El coste es un guion de una línea en la cabecera, que corre antes de dibujar nada: las tarjetas solo se esconden si el navegador puede volver a mostrarlas.
</details>

## Calidad y límites

- El menú y los enlaces se manejan con el teclado, y el primero de todos salta directo al contenido.
- Con las reglas WCAG A y AA de axe, la portada tiene un solo aviso en computadora y en teléfono: el azul del logotipo sobre el marino del pie.
- El formulario de cotización abre un correo ya redactado en el programa de quien pide. No hay servidor detrás, así que el sitio no sabe si llegó a enviarse.
- La hoja de capacidades está pensada para papel. En el teléfono conviene abrir el PDF.

## Mi parte y el código

Hice el diseño, el código y la publicación. El código está a la vista porque el sitio no guarda datos de nadie. Para verlo en tu computadora no hay nada que instalar: basta con abrir `index.html`.

[Angelix Vásquez R.](https://github.com/AngelixVrobles), desarrollador full-stack en República Dominicana.
