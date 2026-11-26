# \# M5 - Pixel Perfect | Game Vault

# 

# \## Descripción

# 

# Game Vault es una landing page de una tienda ficticia de

# videojuegos físicos desarrollada con React, Vite y Tailwind CSS v4.

# 

# El objetivo de esta práctica es crear una página responsive

# utilizando las clases de utilidad de Tailwind, un sistema de

# diseño personalizado y un modo oscuro.

# 

# \## Cómo ejecutar el proyecto

# 

# Instalar las dependencias:

# 

# npm install

# 

# Ejecutar el proyecto:

# 

# npm run dev

# 

# \## Funcionamiento

# 

# La página está dividida en cuatro secciones principales:

# 

# \- Barra de navegación con enlaces a las diferentes secciones

# &#x20; y un botón para cambiar entre el modo claro y oscuro.

# \- Sección principal de presentación de la tienda.

# \- Catálogo de videojuegos destacados.

# \- Footer con información de la tienda.

# 

# Los videojuegos se almacenan en un array de objetos y se

# muestran mediante el componente reutilizable VideojuegoCard.

# 

# La página utiliza un enfoque mobile-first, adaptando la

# distribución del contenido según el tamaño de la pantalla:

# 

# \- Móvil (360px): catálogo de una columna.

# \- Tablet (768px): catálogo de dos columnas.

# \- Escritorio (1280px): catálogo de tres columnas.

# 

# El modo oscuro se controla mediante un estado de React que

# añade o elimina la clase dark del contenedor principal.

# 

# \## Decisiones tomadas

# 

# \- Utilizar Tailwind CSS v4 con configuración CSS-first.

# \- Definir dos colores personalizados mediante @theme para

# &#x20; mantener una identidad visual coherente.

# \- Utilizar Flexbox para la barra de navegación, la sección

# &#x20; principal y el footer.

# \- Utilizar Grid para distribuir las tarjetas de videojuegos.

# \- Separar únicamente Navbar y VideojuegoCard en componentes

# &#x20; independientes para evitar complicar la estructura.

# \- Almacenar los videojuegos en un array local, ya que no es

# &#x20; necesario utilizar una API para esta práctica.

# \- Utilizar useState para controlar el modo oscuro y las

# &#x20; variantes dark: de Tailwind para modificar los estilos.

# 

# \## Uso de IA

# 

# Durante el desarrollo de la práctica se ha utilizado ChatGPT

# como herramienta de apoyo para comprender Tailwind CSS,

# organizar el desarrollo y resolver errores.

# 

# Algunos de los prompts utilizados han sido:

# 

# \- "vamos con la 5 para empezar que, hago un vite y que mas instalo?"

# \- "explica las reglas de tailwind que has puesto"

# \- "ahora que haz una checklist como la ultima vez"

# \- "que es text-primary"

# \- "no va la foto"

# \- "pasamelos completos y explica"

# 

# La IA ha ayudado a generar ejemplos de código, explicar las

# clases de utilidad, implementar el diseño responsive y

# desarrollar el modo oscuro.

# 

# También se ha utilizado para resolver errores relacionados

# con la importación de imágenes y su almacenamiento dentro

# del array de videojuegos.

# 

# \## Autopsia

# 

# \### Decisión 1: Utilizar colores personalizados con @theme

# 

# Inicialmente planteé utilizar únicamente los colores que

# Tailwind proporciona por defecto, ya que resultaba más

# sencillo y no necesitaba definir colores adicionales.

# 

# Finalmente decidí utilizar dos colores personalizados,

# primary y secondary, para mantener una identidad visual

# coherente y cumplir con el sistema de diseño solicitado.

# 

# Esto permite modificar los colores principales de toda la

# página desde un único archivo sin tener que modificar cada

# componente individualmente.

# 

# \### Decisión 2: Utilizar Flexbox y Grid según las necesidades

# 

# Para distribuir los elementos de la página decidí utilizar

# Flexbox en las secciones que necesitaban organizar elementos

# en una única dirección, como la barra de navegación o la

# sección principal.

# 

# Sin embargo, para el catálogo decidí utilizar Grid, ya que

# permite distribuir las tarjetas en diferentes filas y

# columnas de una manera más sencilla.

# 

# Gracias a los breakpoints de Tailwind, he podido adaptar

# el número de columnas al tamaño de la pantalla sin

# necesidad de escribir media queries manualmente.

