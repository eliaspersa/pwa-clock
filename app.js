// =====================================================
// app.js – Lógica principal del Reloj PWA
// =====================================================
// Este archivo contiene las funciones para mostrar
// la hora actual y actualizarla cada segundo, así
// como el registro del Service Worker.
// =====================================================

// -------------------------------------------------------
// Función: obtenerHoraFormateada
// Devuelve la hora actual del sistema como cadena de texto
// en formato HH:MM:SS con dos dígitos para cada parte.
// -------------------------------------------------------
function obtenerHoraFormateada() {
  const ahora = new Date();

  const horas   = String(ahora.getHours()).padStart(2, '0');
  const minutos = String(ahora.getMinutes()).padStart(2, '0');
  const segundos = String(ahora.getSeconds()).padStart(2, '0');

  return `${horas}:${minutos}:${segundos}`;
}

// -------------------------------------------------------
// Función: obtenerFechaFormateada
// Devuelve la fecha actual en formato legible en español,
// por ejemplo: "lunes, 23 de marzo de 2026".
// -------------------------------------------------------
function obtenerFechaFormateada() {
  const ahora = new Date();
  const opciones = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  return ahora.toLocaleDateString('es-MX', opciones);
}

// -------------------------------------------------------
// Función: actualizarReloj
// Actualiza el contenido del elemento HTML con la hora
// y la fecha actuales. Se llama cada segundo mediante
// setInterval.
// -------------------------------------------------------
function actualizarReloj() {
  const elementoHora  = document.getElementById('hora');
  const elementoFecha = document.getElementById('fecha');

  if (elementoHora)  elementoHora.textContent  = obtenerHoraFormateada();
  if (elementoFecha) elementoFecha.textContent = obtenerFechaFormateada();
}

// -------------------------------------------------------
// Inicio de la aplicación
// Se llama actualizarReloj inmediatamente para evitar
// el retardo de 1 segundo al cargar la página, y luego
// se configura un intervalo de 1000 ms (1 segundo).
// -------------------------------------------------------
actualizarReloj();                          // Muestra la hora de inmediato
setInterval(actualizarReloj, 1000);         // Actualiza cada segundo

// -------------------------------------------------------
// Registro del Service Worker
// Se verifica que el navegador soporte Service Workers
// antes de intentar registrarlo.
// -------------------------------------------------------
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then((registro) => {
        console.log('[App] Service Worker registrado correctamente:', registro.scope);
      })
      .catch((error) => {
        console.error('[App] Error al registrar el Service Worker:', error);
      });
  });
}
