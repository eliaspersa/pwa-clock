# 🕐 Reloj PWA

Una **Progressive Web App (PWA)** que muestra la hora actual del sistema y la actualiza automáticamente cada segundo.

## 🌐 Demo en vivo

👉 [Ver la app en GitHub Pages](https://eliaspersa.github.io/pwa-clock/)

## 📋 Descripción

Esta PWA fue desarrollada como parte de la **Actividad 3** del curso de Desarrollo Móvil. Muestra la hora y la fecha actual del sistema con actualización automática cada segundo, y puede instalarse en dispositivos móviles como una aplicación nativa.

## ✨ Características

- ⏰ Hora en tiempo real (actualización cada segundo)
- 📅 Fecha actual en español
- 📱 Instalable en dispositivos móviles (PWA)
- 🔌 Funciona sin conexión gracias al Service Worker
- 🎨 Diseño moderno con tema oscuro

## 📁 Estructura del proyecto

```
pwa-clock/
├── index.html        # Archivo principal HTML
├── styles.css        # Hoja de estilos
├── app.js            # Lógica de actualización de la hora
├── sw.js             # Service Worker (caché offline)
├── manifest.json     # Manifiesto de la PWA
└── icon.png          # Ícono de la aplicación (512×512)
```

## 🛠️ Tecnologías utilizadas

- HTML5 semántico
- CSS3 (variables, animaciones, Google Fonts)
- JavaScript vanilla (sin frameworks)
- Web App Manifest
- Service Workers API

## 📲 Instalación como app

1. Abre la app en un navegador compatible (Chrome, Edge, Safari iOS)
2. Toca el botón **"Agregar a pantalla de inicio"** o el ícono de instalación
3. La app se instalará como una aplicación nativa en tu dispositivo

## 👨‍💻 Autor

**Elías Pérez** — Desarrollo Móvil, Actividad 3
