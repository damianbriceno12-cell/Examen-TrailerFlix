/**
 * TRAILERFLIX - Login (index.html y movie.html)
 * El header tiene un formulario de login y un div para mostrar "Bienvenido, usuario" + botón Cerrar sesión.
 * Completa la lógica usando POST /api/login y localStorage con la clave 'usuario'.
 *
 * Está envuelto en una IIFE (function () { ... })() para no colisionar con variables de app.js (ej. API_BASE).
 */
(function () {
  // URL base del API: si estamos en localhost:3001 usar ''; si no, 'http://localhost:3001'
  const baseUrl =
    typeof window !== "undefined" && window.location.origin.includes("3001")
      ? ""
      : "http://localhost:3001";

  // Referencias a elementos del DOM (ids en index.html y movie.html)
  const loginForm = document.getElementById("loginForm");
  const userInfo = document.getElementById("userInfo");
  const userNameDisplay = document.getElementById("userNameDisplay");
  const logoutBtn = document.getElementById("logoutBtn");
  const loginError = document.getElementById("loginError");
  const loginSubmitBtn = document.getElementById("loginSubmitBtn");

  // Si no estamos en una página con login (por si acaso), no hacer nada
  if (!loginForm || !userInfo) {
    return;
  }

  /**
   * TODO: Estado inicial al cargar la página.
   * - Si en localStorage hay clave 'usuario' (localStorage.getItem('usuario')):
   *   mostrar mensaje de bienvenida y botón Cerrar sesión (mostrarUsuario), ocultar formulario.
   * - Si no hay usuario: mostrar formulario (mostrarFormulario), ocultar userInfo.
   */
  const currentUser = window.localStorage.getItem("usuario");
  if (currentUser) {
    // Llamar a una función que muestre "Bienvenido, ..." y oculte el formulario
    mostrarUsuario(currentUser);
  } else {
    // Llamar a una función que muestre el formulario y oculte userInfo
    mostrarFormulario();
  }

  /**
   * TODO: Validar usuario contra el API (POST /api/login).
   * @param {string} username
   * @param {string} password
   * @returns {Promise<{username: string}|null>} Si ok devuelve { username }; si 401 devuelve null; si error lanza.
   * Ayuda: fetch(baseUrl + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) })
   * Respuesta correcta: status 200 y body { ok: true, username: "..." }. Si 401, credenciales incorrectas (devolver null).
   * En catch (error de red): lanzar new Error('No se pudo conectar con el servidor...')
   */
  async function validarUsuario(username, password) {
    // Tu código aquí
    try {
      // Se usa fetch para enviar la petición POST a /api/login
      const response = await fetch(baseUrl + "/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      // Si el status es 401, devolver null
      if (response.status === 401) {
        return null;
      }
      // Si no es 200, lanzar error
      if (!response.ok) {
        throw new Error("Error del servidor");
      }
      // Si es 200, devolver el usuario
      const data = await response.json();
      return { username: data.username };
    } catch (error) {
      throw new Error("No se pudo conectar con el servidor...");
    }
  }

  /**
   * Ayuda: Mostrar mensaje de error en loginError (elemento con id loginError). Si no existe, usar alert.
   */
  function mostrarError(mensaje) {
    // Tu código aquí
    if (loginError) {
      loginError.textContent = mensaje;
    } else {
      alert(mensaje);
    }
  }

  /**
   * TODO: Mostrar el formulario de login y ocultar el bloque "Bienvenido, usuario".
   * Ayuda: loginForm con clase login-form-visible (y quitar login-form-hidden); userInfo con login-user-info-hidden (y quitar login-user-info-visible). Limpiar loginError.
   */
  function mostrarFormulario() {
    // Tu código aquí
    //Si no existe, crear un elemento con id loginError
    loginForm.classList.add("login-form-visible");
    loginForm.classList.remove("login-form-hidden");

    // Limpiar loginError
    userInfo.classList.add("login-user-info-hidden");
    userInfo.classList.remove("login-user-info-visible");

    if (loginError) {
      loginError.textContent = "";
    }
  }

  /**
   * TODO: Ocultar formulario y mostrar "Bienvenido, {username}" y el botón Cerrar sesión.
   * Ayuda: loginForm con login-form-hidden; userInfo con login-user-info-visible. userNameDisplay.textContent = 'Bienvenido, ' + username
   */
  function mostrarUsuario(username) {
    // Tu código aquí
    // Si no existe, crear un elemento con id userInfo
    loginForm.classList.add("login-form-hidden");
    loginForm.classList.remove("login-form-visible");

    // Si no existe, crear un elemento con id userNameDisplay
    userInfo.classList.add("login-user-info-visible");
    userInfo.classList.remove("login-user-info-hidden");

    // Mensaje de bienvenida
    userNameDisplay.textContent = "Bienvenido, " + username;
  }

  /**
   * TODO: Ejecutar el login al enviar el formulario.
   * 1) Leer username y password de los inputs (id "username" e "id" password). Usar .value y .trim() para el usuario.
   * 2) Si username está vacío, mostrar error y return.
   * 3) (Opcional) Deshabilitar el botón de envío y poner texto "Entrando..." mientras se valida.
   * 4) Llamar a validarUsuario(username, password). Si devuelve { username }, guardar en localStorage.setItem('usuario', username) y llamar mostrarUsuario(username). Si devuelve null, mostrarError('Usuario o contraseña incorrectos').
   * 5) En catch de la promesa, mostrarError con el mensaje recibido.
   * 6) En finally, volver a habilitar el botón y restaurar el texto "Ingresar".
   */
  function ejecutarLogin() {
    // Tu código aquí
    // Leer username y password de los inputs (id "username" e "id" password). Usar .value y .trim() para el usuario.
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    // Si username está vacío, mostrar error y return.
    if (!username) {
      mostrarError("El usuario es obligatorio");
      return;
    }

    // Deshabilitar el botón de envío y poner texto "Entrando..." mientras se valida.
    loginSubmitBtn.disabled = true;
    loginSubmitBtn.textContent = "Entrando...";

    // Llamar a validarUsuario(username, password). Si devuelve { username }, guardar en localStorage.setItem('usuario', username) y llamar mostrarUsuario(username). Si devuelve null, mostrarError('Usuario o contraseña incorrectos').
    validarUsuario(username, password)
      .then(function (result) {
        if (result) {
          localStorage.setItem("usuario", result.username);
          mostrarUsuario(result.username);
        } else {
          mostrarError("Usuario o contraseña incorrectos");
        }
      })
      .catch(function (error) {
        mostrarError(error.message);
      })
      .finally(function () {
        loginSubmitBtn.disabled = false;
        loginSubmitBtn.textContent = "Ingresar";
      });
  }

  /**
   * TODO: Al enviar el formulario, evitar recarga y ejecutar login.
   * loginForm.addEventListener('submit', function (e) { e.preventDefault(); ejecutarLogin(); return false; })
   */
  loginForm.addEventListener("submit", function (e) {
    // Tu código aquí
    e.preventDefault();
    ejecutarLogin();
    return false;
  });

  /**
   * TODO: Al hacer clic en "Cerrar sesión", borrar usuario de localStorage y mostrar de nuevo el formulario.
   * if (logoutBtn) { logoutBtn.addEventListener('click', () => { localStorage.removeItem('usuario'); mostrarFormulario(); }) }
   */
  if (logoutBtn) {
    // Tu código aquí
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("usuario");
      mostrarFormulario();
    });
  }
})();
