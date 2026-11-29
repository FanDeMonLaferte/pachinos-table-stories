# Pachinos Table Stories

Crea una aplicación web moderna, responsiva y atractiva en español para el negocio real "Pachinos Restaurante", ubicado en Zapotlanejo, Jalisco. Usa React, Vite y Tailwind CSS con una paleta de colores cálida y elegante (tonos madera oscura, terracota/vino, crema y acentos dorados) que refleje un restaurante familiar acogedor.

Incluye las siguientes secciones en una sola página con navegación fluida (navbar fijo):

1. Hero Section:

- Título principal: "Pachinos Restaurante"

- Subtítulo: "Tradición y sabor familiar en Zapotlanejo desde 1996"

- Botones de acción (CTA): "Ver Menú" y "Reservar Mesa"

- Imagen de fondo de alta calidad de un restaurante acogedor / cortes y platillos gourmet.

2. Sobre Nosotros:

- Breve historia mencionando que fue fundado el 20 de septiembre de 1996 en Zapotlanejo, Jalisco, destacando su ambiente familiar con acabados en madera y excelente servicio.

3. Menú Destacado (con filtro interactivo por categorías: Todos, Desayunos, Cortes y Mariscos, Pizzas y Hamburguesas, Postres y Coctelería):

- Incluye tarjetas con nombre del platillo, descripción breve, precio en MXN y una imagen ilustrativa. Ejemplos:

  * Pizza Especial Pachinos ($244 MXN)

  * Pizza Pepperoni Classic ($229 MXN)

  * Pizza Parrillada ($299 MXN)

  * Corte Arrachera de la Casa ($320 MXN)

  * Hamburguesa Artesanal Pachinos ($185 MXN)

  * Brownie con Helado y Tiramisú ($110 MXN)

  * Coctelería de Autor ($125 MXN)

4. Formulario Funcional de Reservaciones ("Reserva tu Mesa"):

- Debe ser 100% funcional en el frontend con validación de campos y estado de confirmación interactivo.

- Campos: Nombre completo, Teléfono (10 dígitos), Fecha, Hora, Número de personas (1 a 12), Zona preferida (Interior / Terraza) y Comentarios o alergias.

- Al enviar el formulario: valida que los campos obligatorios estén llenos, muestra un mensaje visual de confirmación con un folio aleatorio generado (ej. #PACH-4829) y un resumen de la reserva, además de permitir guardar la reserva en un historial visible debajo del formulario (usando localStorage) o hacer otra reserva.

5. Ubicación y Contacto:

- Dirección: Av. Pedro García Salcedo #279, Residencial Del Parque, 45430 Zapotlanejo, Jalisco, México.

- Teléfono: (373) 734-0980

- Horario: Lunes a Domingo hasta las 11:00 PM.

- Botón para abrir en Google Maps.

6. Pie de página (Footer) personalizado:

- Incluye una sección académica claramente visible con los siguientes datos exactos:

  * Alumno: Moisés Alejandro Fernández

  * Materia: Desarrollo de Aplicaciones Web en la Nube y Móviles

  * Profesor: Zeus Emanuel Gutiérrez Cobián

  * Calendario: 2026B

  * Un espacio/imagen para el Logo de CUCEI (usa un placeholder limpio con id="logo-cucei" para que pueda reemplazarlo fácilmente con el archivo oficial logo-cucei.png).

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/89bdc44e-1c70-5053-9ddb-8bb69624f188).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
