Para poner en marcha el proyecto en tu equipo local, sigue estos pasos:

1.Instalar dependencias:
   ```bash
   npm install

    Arrancar el proyecto en modo desarrollo:
    Bash

    npm run dev


El proyecto se ha realizado siguiendo React, utilizando TypeScript para asegurar el correcto tipado de los datos obtenidos de la API. La aplicación permite visualizar los personajes en tarjetas.
Problemas encontrados y soluciones:

    Estructura de archivos: Al principio, la organización de carpetas y archivos era confusa y dificultaba encontrar los componentes.

        Solución: Se refactorizó el código moviendo los componentes a una carpeta components y las interfaces a types, mejorando la escalabilidad y limpieza del proyecto.

    Paginación acumulativa: El requisito de "no reemplazar" los personajes al cargar la siguiente página fue un reto técnico.

        Solución: Se utilizó el estado de React junto con el spread operator [...prev, ...nuevos] para añadir los nuevos personajes al array existente en lugar de sobrescribirlos.

    Diseño Responsivo (Grid): Mostrar los datos en una sola columna hacía que la página fuera demasiado larga y poco visual.

        Solución: Se implementó CSS Grid con grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)). Esto permite que el navegador calcule automáticamente cuántas columnas caben según el tamaño de la pantalla.

    Consumo de la API: Adaptar la lógica de una API anterior (Rick and Morty) a la de Star Wars (SWAPI).

        Solución: Se ajustaron los mapeos de datos para mostrar los campos específicos solicitados: Nombre, Género y Año de nacimiento, y se configuró el botón de "Cargar más" para usar la URL next que proporciona la propia API.

Nota: El diseño utiliza un tema oscuro con colores temáticos (Rojo Sith y Amarillo Star Wars) para mejorar la inmersión del usuario.