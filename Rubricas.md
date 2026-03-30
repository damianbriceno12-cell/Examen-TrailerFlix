# Rúbricas de evaluación - Examen TrailerFlix (Frontend JS)

Este documento describe cómo se evalúa el examen. El enunciado y las tareas están en [README.md](README.md).

---

## PARTE 1: Catálogo – app.js (45 puntos)

### 1.1 Cargar contenido con fetch – 10 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **Uso de fetch()** | 3 pts | Implementa fetch a la URL de la API (GET /api/contenido) correctamente |
| **Manejo de promesas** | 3 pts | Usa .then()/.catch() o async/await adecuadamente |
| **Conversión a JSON** | 2 pts | Aplica .json() o response.json() |
| **Uso de los datos** | 2 pts | Guarda el array y lo utiliza para armar el HTML (o llama a la lógica que lo hace) |

**Niveles:**  
- ✅ **Excelente (9-10 pts):** Función completa, sin errores, maneja excepciones  
- ✅ **Bueno (7-8 pts):** Funciona pero falta manejo de errores  
- ✅ **Regular (5-6 pts):** Parcialmente implementado  
- ❌ **Deficiente (0-4 pts):** No implementa fetch o no funciona  

---

### 1.2 Funciones retornoCard, retornoError, retornoGenero – 15 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **retornoCard(contenido)** | 6 pts | Devuelve HTML con poster, titulo, categoria y enlace a movie.html?id=... |
| **retornoError()** | 3 pts | Devuelve HTML de mensaje de error |
| **retornoGenero(gen)** | 3 pts | Devuelve HTML de sección de género (ej. article con h2) |
| **Clases CSS** | 3 pts | Usa las clases existentes (.card, .genero, etc.) para que se vea correctamente |

**Niveles:**  
- ✅ **Excelente (13-15 pts):** Las tres funciones correctas y coherentes con el diseño  
- ✅ **Bueno (10-12 pts):** Funciones correctas con algún detalle menor  
- ✅ **Regular (7-9 pts):** HTML básico sin todas las clases o datos  
- ❌ **Deficiente (0-6 pts):** No devuelven HTML útil o generan errores  

---

### 1.3 Mostrar contenido agrupado por género – 20 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **Recorrer géneros** | 4 pts | Itera sobre el array de géneros (forEach o similar) |
| **Filtrar por gen** | 5 pts | Usa filter() para obtener los ítems de cada género (propiedad `gen`) |
| **Armar HTML** | 5 pts | Concatena retornoGenero + retornoCard para cada género con ítems |
| **Asignar al DOM** | 3 pts | Asigna el HTML final al contenedor (.container) con innerHTML |
| **Manejo de errores** | 3 pts | En catch, muestra retornoError() en el contenedor |

**Niveles:**  
- ✅ **Excelente (18-20 pts):** Contenido agrupado correctamente, sin errores  
- ✅ **Bueno (14-17 pts):** Agrupación correcta con algún detalle menor  
- ✅ **Regular (10-13 pts):** Muestra contenido pero sin agrupar bien por género  
- ❌ **Deficiente (0-9 pts):** No muestra contenido o genera errores  

---

## PARTE 2: Detalle – movie.js (20 puntos)

### 2.1 Obtener ID desde la URL – 5 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **URLSearchParams** | 3 pts | Usa URLSearchParams con window.location.search |
| **Obtener y parsear id** | 2 pts | Obtiene el parámetro "id" y lo convierte a número (parseInt) |

---

### 2.2 Cargar detalle con fetch – 15 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **Fetch al endpoint** | 4 pts | GET /api/contenido/:id con el id obtenido de la URL |
| **Manejo 404** | 4 pts | Si response.status === 404, muestra mensaje "Película no encontrada" (o similar) |
| **Mostrar datos** | 5 pts | Muestra poster, titulo, resumen, iframe trailer, reparto usando clases CSS existentes |
| **Manejo de errores** | 2 pts | En catch, muestra mensaje de error en el contenedor |

**Niveles:**  
- ✅ **Excelente (13-15 pts):** Detalle completo, 404 y errores manejados  
- ✅ **Bueno (10-12 pts):** Detalle correcto, falta manejo de 404 o errores  
- ✅ **Regular (6-9 pts):** Muestra algunos datos pero incompleto  
- ❌ **Deficiente (0-5 pts):** No carga detalle o genera errores  

---

## PARTE 3: Login – login.js (35 puntos)

### 3.1 Estado inicial según localStorage – 10 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **localStorage.getItem('usuario')** | 4 pts | Lee el usuario guardado al cargar la página |
| **Mostrar/ocultar formulario** | 3 pts | Si hay usuario: oculta formulario, muestra "Bienvenido, ..." y botón cerrar sesión |
| **Sin usuario** | 3 pts | Si no hay usuario: muestra formulario, oculta mensaje de bienvenida |

---

### 3.2 Validar usuario con POST /api/login – 15 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **Fetch POST** | 4 pts | Método POST, header Content-Type: application/json |
| **Body JSON** | 3 pts | body: JSON.stringify({ username, password }) |
| **Respuesta correcta** | 4 pts | Si response.ok y data.ok === true, devuelve { username } |
| **401 y errores** | 4 pts | Si 401 devuelve null; maneja errores de red (catch) |

**Niveles:**  
- ✅ **Excelente (13-15 pts):** Validación completa y manejo de errores  
- ✅ **Bueno (10-12 pts):** Funciona pero falta algún caso de error  
- ✅ **Regular (6-9 pts):** Envía el POST pero no trata bien la respuesta  
- ❌ **Deficiente (0-5 pts):** No implementa POST o no funciona  

---

### 3.3 Envío del formulario y cerrar sesión – 10 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **preventDefault** | 2 pts | En el submit del formulario evita el envío por defecto |
| **Leer usuario/contraseña** | 2 pts | Obtiene valores de los inputs (username, password) |
| **Guardar en localStorage** | 3 pts | Si login correcto: localStorage.setItem('usuario', username) y actualiza la vista |
| **Cerrar sesión** | 3 pts | Botón "Cerrar sesión": removeItem('usuario'), muestra formulario de nuevo |

---

## Resumen por categorías

| Categoría | Puntos | Desglose |
|-----------|--------|----------|
| **Catálogo (app.js)** | 45 pts | Fetch (10), Retorno HTML (15), Agrupación por género (20) |
| **Detalle (movie.js)** | 20 pts | URLSearchParams (5), Fetch detalle (15) |
| **Login (login.js)** | 35 pts | Estado inicial (10), POST login (15), Formulario y logout (10) |
| **TOTAL** | **100 pts** | |

---

## Checklist de verificación (corrección)

- [ ] Servidor levantado (npm start en server)
- [ ] Catálogo se carga desde GET /api/contenido
- [ ] Contenido agrupado por género con tarjetas correctas
- [ ] Enlaces a movie.html?id=X funcionan
- [ ] Detalle carga con GET /api/contenido/:id
- [ ] Detalle muestra poster, título, resumen, trailer, reparto
- [ ] 404 muestra "Película no encontrada"
- [ ] Login envía POST /api/login correctamente
- [ ] Usuario se guarda en localStorage y se muestra al recargar
- [ ] Cerrar sesión borra usuario y muestra formulario
- [ ] No hay errores en consola
