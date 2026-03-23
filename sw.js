// =====================================================
// sw.js – Service Worker para Reloj PWA
// =====================================================
// El service worker gestiona el caché de los recursos
// estáticos de la aplicación para permitir su uso
// sin conexión (modo offline).
// =====================================================

// Nombre del caché y lista de archivos a almacenar
const CACHE_NAME = 'reloj-pwa-v1';
const ARCHIVOS_A_CACHEAR = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icon.png'
];

// -------------------------------------------------------
// Evento: install
// Se ejecuta cuando el service worker se instala por
// primera vez. Abre el caché y almacena todos los recursos.
// -------------------------------------------------------
self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[ServiceWorker] Instalando y cacheando recursos...');
      return cache.addAll(ARCHIVOS_A_CACHEAR);
    })
  );
});

// -------------------------------------------------------
// Evento: activate
// Se ejecuta cuando el service worker toma el control.
// Elimina cachés antiguas que ya no se necesiten.
// -------------------------------------------------------
self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys().then((nombresCaches) => {
      return Promise.all(
        nombresCaches
          .filter((nombre) => nombre !== CACHE_NAME)
          .map((nombreAntiguo) => {
            console.log('[ServiceWorker] Eliminando caché antiguo:', nombreAntiguo);
            return caches.delete(nombreAntiguo);
          })
      );
    })
  );
});

// -------------------------------------------------------
// Evento: fetch
// Intercepta las peticiones de red. Primero intenta
// responder desde el caché; si no está disponible,
// realiza la petición a la red normalmente.
// -------------------------------------------------------
self.addEventListener('fetch', (evento) => {
  evento.respondWith(
    caches.match(evento.request).then((respuestaCache) => {
      if (respuestaCache) {
        // Recurso encontrado en caché → se responde sin red
        return respuestaCache;
      }
      // Recurso no en caché → se solicita a la red
      return fetch(evento.request);
    })
  );
});
