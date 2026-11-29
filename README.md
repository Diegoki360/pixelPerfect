\# Game Vault



\## Descripción



Game Vault es una landing page de una tienda ficticia de videojuegos físicos desarrollada mediante React, Vite y Tailwind CSS v4.



El objetivo es crear una página responsive que se adapte a diferentes tamaños de pantalla, utilizando un sistema de diseño personalizado y permitiendo al usuario alternar entre el modo claro y el modo oscuro.



¿Preparado para comenzar tu próxima aventura?



\## Cómo ejecutar el proyecto



1\. Clonar o descargar el repositorio.

2\. Abrir la carpeta del proyecto.

3\. Instalar las dependencias mediante `npm install`.

4\. Ejecutar el proyecto mediante `npm run dev`.

5\. Abrir en el navegador la dirección proporcionada por Vite.



\## Funcionamiento



\- La página presenta una tienda ficticia de videojuegos físicos.

\- La barra de navegación permite desplazarse entre las diferentes secciones.

\- Los videojuegos se almacenan en un array de objetos.

\- Las tarjetas se generan dinámicamente mediante `map()`.

\- Cada videojuego muestra su imagen, nombre, plataforma y precio.

\- El catálogo utiliza Grid para distribuir las tarjetas.

\- En dispositivos móviles se muestra una columna.

\- A partir de 768px se muestran dos columnas.

\- A partir de 1280px se muestran tres columnas.

\- La sección principal adapta su distribución mediante Flexbox.

\- El usuario puede activar o desactivar el modo oscuro mediante un botón.

\- Los colores de los elementos se modifican mediante las variantes `dark:` de Tailwind.



\## Decisiones tomadas



\- Se utiliza Tailwind CSS v4 con una configuración CSS-first.

\- Los colores principales se definen mediante `@theme`.

\- Se utiliza un enfoque mobile-first para adaptar la página a diferentes resoluciones.

\- Flexbox se utiliza para organizar la barra de navegación, la sección principal y el footer.

\- Grid se utiliza para distribuir las tarjetas del catálogo.

\- Los videojuegos se almacenan en un array local en lugar de utilizar una API.

\- Las tarjetas se generan mediante un componente reutilizable llamado `VideojuegoCard`.

\- El desplazamiento entre secciones se realiza mediante enlaces de anclaje de HTML.

\- El modo oscuro se controla mediante `useState`, añadiendo o eliminando la clase `dark` del contenedor principal.



\## Uso de IA



Durante el desarrollo he utilizado ChatGPT como herramienta de apoyo para resolver dudas concretas sobre React y Tailwind CSS. La IA se ha utilizado principalmente para organizar el desarrollo, generar ejemplos de código, comprender las clases de utilidad, detectar errores, estudiar alternativas para implementar algunas partes del proyecto y ayudar en la redacción y organización del README.



Dos prompts reales relevantes realizados durante el desarrollo fueron:



\- "explica las reglas de tailwind que has puesto"

\- "como funciona exactamente lo del darkmode"



Las respuestas de la IA se han utilizado como apoyo para implementar y comprender las diferentes funcionalidades del proyecto.



Para verificar el código sugerido, he probado la página directamente en el navegador, comprobando la carga de las imágenes, la generación de las tarjetas y el cambio entre el modo claro y el modo oscuro.



La temática de la tienda ha sido elegida por mí. La IA ha participado en la generación de código, la propuesta de estilos y la resolución de errores durante el desarrollo. También he solicitado explicaciones sobre el código utilizado para comprender su funcionamiento.



\## Autopsia



\### 1. Colores personalizados limitados



Una decisión discutible ha sido definir únicamente dos colores personalizados, `primary` y `secondary`, utilizando los colores predeterminados de Tailwind para el resto de los elementos de la página.



La alternativa que descarté fue utilizar exclusivamente los colores predeterminados de Tailwind. Elegí definir dos colores personalizados porque permite mantener una identidad visual propia y modificar los colores principales de la tienda desde un único archivo, sin tener que cambiar las clases de cada componente individualmente. Sin embargo, el resto de los colores continúa dependiendo de la paleta predeterminada de Tailwind.



\### 2. Control del modo oscuro mediante `useState`



Para implementar el modo oscuro decidí utilizar un estado booleano mediante `useState` en el componente `App`. Este estado permite añadir o eliminar la clase `dark` del contenedor principal. Mediante `@custom-variant`, Tailwind detecta esta clase y aplica los estilos correspondientes a los elementos descendientes.



La alternativa que descarté fue utilizar el estado de React para modificar individualmente las clases de cada componente mediante operadores ternarios. Elegí modificar únicamente la clase del contenedor principal porque permite que React se limite a controlar el estado de la página y que Tailwind se encargue de su apariencia, evitando tener que pasar el estado a todos los componentes.

