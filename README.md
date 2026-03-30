# 🎬 Examen de JavaScript Frontend - TrailerFlix

## 📝 Introducción

**Objetivo:** Desarrollar las funcionalidades de un catálogo de películas y series (TrailerFlix) utilizando JavaScript, DOM, eventos, **fetch** para consumir una API REST, **URLSearchParams** para rutas con parámetros y **localStorage** para sesión de usuario.

El HTML y el CSS ya están implementados. Tu trabajo es **completar únicamente los archivos JavaScript** indicados, consumiendo la API backend proporcionada.

## 🖥️ API Backend (ya proporcionada – no evaluada)

El proyecto incluye un servidor API en la carpeta `server/`. Debes **levantarlo antes** de trabajar en el frontend.

### Cómo iniciar la API

```bash
cd server
npm install
npm start
```

El servidor quedará en **http://localhost:3001**.

### Endpoints que debes usar

| Método | URL | Descripción |
|--------|-----|-------------|
| GET | `http://localhost:3001/api/contenido` | Devuelve un **array** con todo el catálogo (películas y series) |
| GET | `http://localhost:3001/api/contenido/:id` | Devuelve un título por su `id`. Responde **404** si no existe |
| POST | `http://localhost:3001/api/login` | Body: `{ "username": "...", "password": "..." }`. Devuelve `{ "ok": true, "username": "..." }` si las credenciales son correctas; **401** si son incorrectas |

Cada ítem del catálogo tiene: `id`, `poster`, `titulo`, `categoria`, `gen` (género para filtrar), `resumen`, `reparto`, `trailer` (URL del iframe de YouTube).

**Importante:** La API tiene CORS habilitado. Si abres la web desde `http://localhost:3001`, puedes usar `API_BASE = ''`. Si abres los HTML por archivo, usa `API_BASE = 'http://localhost:3001'`.

## 📋 Temas evaluados

- **Manipulación del DOM** – Crear elementos dinámicamente, actualizar `innerHTML`
- **Eventos** – Formulario de login (submit), botón cerrar sesión
- **Arrays** – `filter`, `forEach` para agrupar contenido por género
- **Fetch** – GET para catálogo y detalle; POST para login
- **URLSearchParams** – Obtener el `id` desde la URL (ej. `movie.html?id=3`)
- **LocalStorage** – Guardar y recuperar usuario logueado
- **JSON** – Parsear respuestas de la API

## 📂 Archivos proporcionados

- **index.html** – Página principal con grid de contenido (ya funcional en estructura)
- **movie.html** – Página de detalle de una película/serie (ya funcional en estructura)
- **404.html** – Página de error (estática, no requiere JS)
- **css/style.css** – Estilos (no modificar)
- **server/** – Backend Express con la API (no modificar)
- **js/app.js** – Archivo con TODOs a completar (catálogo en index)
- **js/movie.js** – Archivo con TODOs a completar (detalle en movie.html)
- **js/login.js** – Archivo con TODOs a completar (login en header)

## 🎯 Tareas a realizar

### PARTE 1: Catálogo (index.html – app.js)

**1.1 Cargar contenido con fetch (10 puntos)**  
- Completar la lógica que usa **fetch** para obtener los datos desde `GET http://localhost:3001/api/contenido` (o `${API_BASE}/api/contenido`).
- La respuesta es un **array** de objetos. Guardar ese array y usarlo para armar el HTML por géneros.

**1.2 Funciones de retorno HTML (15 puntos)**  
- **retornoCard(contenido):** Debe devolver el HTML de una tarjeta con: imagen (`poster`), título (`titulo`), categoría (`categoria`) y un enlace a `movie.html?id=${id}`. Revisa las clases CSS existentes (`.card`, `.card-picture`, `.card-bottom`, etc.).
- **retornoError():** Debe devolver HTML de mensaje de error (por ejemplo “La función está demorada” o similar) para mostrar cuando falle el fetch.
- **retornoGenero(gen):** Debe devolver el HTML de una sección de género (por ejemplo `<article class="genero"><h2>${gen}</h2></article>`).

**1.3 Mostrar contenido agrupado por género (20 puntos)**  
- Completar la función que, tras obtener el array del API, recorra los géneros (array `generos` ya definido), filtre el contenido por `gen` con **filter**, y para cada género que tenga ítems, agregue al HTML la sección del género y las tarjetas de cada ítem.
- En caso de error (catch), mostrar el HTML de error en el contenedor.
- Asignar el HTML final al `innerHTML` del contenedor (`.container`).

### PARTE 2: Detalle de película (movie.html – movie.js)

**2.1 Obtener ID desde la URL (5 puntos)**  
- Usar **URLSearchParams** y `window.location.search` para leer el parámetro `id` de la URL (ej. `movie.html?id=3`). Convertir a número con `parseInt` si es necesario.

**2.2 Cargar detalle con fetch (15 puntos)**  
- Completar la función que haga **fetch** a `GET http://localhost:3001/api/contenido/:id` (o `${API_BASE}/api/contenido/${id}`).
- Si la respuesta es **404**, mostrar en el contenedor un mensaje de error (ej. “Película no encontrada”).
- Si la respuesta es correcta, mostrar en el contenedor: poster, título, resumen, iframe del trailer (`movie.trailer`), reparto. Usar las clases CSS existentes (`.movie-poster`, `.movie-info`, etc.).

### PARTE 3: Login (login.js – index.html y movie.html)

**3.1 Estado inicial según localStorage (10 puntos)**  
- Al cargar la página, leer de **localStorage** la clave `usuario`. Si existe, ocultar el formulario de login y mostrar el mensaje “Bienvenido, {usuario}” y el botón “Cerrar sesión”. Si no existe, mostrar el formulario.

**3.2 Validar usuario con POST /api/login (15 puntos)**  
- Completar la función que envíe **fetch** con método **POST** a `/api/login`, con header `Content-Type: application/json` y body `JSON.stringify({ username, password })`.
- Si la respuesta es correcta (`response.ok` y `data.ok === true`), devolver un objeto con el `username` (para guardarlo en localStorage y actualizar la UI).
- Si la respuesta es 401, devolver `null` (credenciales incorrectas).
- Manejar errores de red (ej. “No se pudo conectar con el servidor”).

**3.3 Envío del formulario y cerrar sesión (10 puntos)**  
- En el evento **submit** del formulario: evitar el envío por defecto (`preventDefault`), leer usuario y contraseña, llamar a la función de validación y, si es correcto, guardar el usuario en **localStorage** y actualizar la vista (ocultar formulario, mostrar “Bienvenido, …”).
- En el click del botón “Cerrar sesión”: eliminar `usuario` del **localStorage** y volver a mostrar el formulario.

## ✅ Funcionalidades mínimas requeridas

1. ✅ Cargar el catálogo desde la API (GET /api/contenido) con fetch
2. ✅ Mostrar contenido agrupado por género con tarjetas (imagen, título, categoría, enlace a detalle)
3. ✅ En movie.html, leer el `id` de la URL y cargar el detalle con GET /api/contenido/:id
4. ✅ Mostrar detalle con poster, título, resumen, trailer (iframe) y reparto
5. ✅ Manejar error 404 en detalle (mensaje “Película no encontrada”)
6. ✅ Formulario de login que envíe POST /api/login con username y password
7. ✅ Guardar usuario en localStorage y mostrar “Bienvenido, {usuario}” al estar logueado
8. ✅ Botón “Cerrar sesión” que borre localStorage y muestre de nuevo el formulario

## 🚨 Restricciones

- **No implementar:** búsqueda avanzada, filtros adicionales, paginación
- **No modificar:** HTML, CSS, ni archivos del servidor

## 💡 Consejos

1. **Lee todos los TODOs** en app.js, movie.js y login.js antes de empezar
2. Completa las funciones en el orden sugerido (catálogo → detalle → login)
3. Usa **console.log()** para depurar
4. Prueba cada parte (catálogo, detalle, login) por separado
5. El **HTML y CSS ya están listos** – enfócate solo en JavaScript

## 🔧 Tecnologías permitidas

- **JavaScript ES6+**
- **Métodos de arrays:** filter, forEach, map
- **APIs nativas:** fetch, localStorage, JSON, URLSearchParams
- **DOM:** querySelector, getElementById, innerHTML, classList

## ✅ Checklist de verificación

- [ ] El servidor está levantado (npm start en la carpeta server)
- [ ] El catálogo se carga desde GET /api/contenido
- [ ] Las tarjetas se muestran agrupadas por género con imagen, título y enlace
- [ ] Al hacer clic en una tarjeta se abre movie.html?id=X
- [ ] La página de detalle muestra poster, título, resumen, trailer y reparto
- [ ] Si el id no existe, se muestra “Película no encontrada”
- [ ] El login envía POST /api/login y guarda el usuario en localStorage
- [ ] Al recargar, si hay usuario en localStorage se muestra “Bienvenido, …”
- [ ] “Cerrar sesión” borra el usuario y muestra el formulario de nuevo
- [ ] No hay errores en la consola del navegador

¡Buena suerte con tu examen! 🍀
