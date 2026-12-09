# Gato Neon
Juego web de tres en raya: computadora (4 niveles), local y online.
## Ejecutar
Node.js 18 o superior recomendado. Sin dependencias externas.
```sh
npm start
npm test
```
También funciona con node server.js. Abre http://localhost:3000.
## Arquitectura modular
- index.html: estructura y accesibilidad de la interfaz.
- css/: presentación.
- js/app.js: controlador de navegación y partidas.
- js/api.js: adaptador HTTP.
- js/tutorial.js: tutorial interactivo.
- shared/rules.js: dominio compartido; reglas, marcador y validación.
- shared/ai.js: estrategias de rival y minimax.
- backend/rooms.js: servicio de salas y autorización por token.
- server.js: transporte HTTP y archivos públicos permitidos.
- tests/: pruebas automatizadas sin dependencias.
La UI y el servidor dependen del dominio, no al revés.
## Multijugador
En la misma red, usa la IP del equipo servidor y puerto 3000. Para Internet, despliega en un alojamiento Node.js con HTTPS. Las salas viven en memoria, caducan tras una hora sin actividad y se pierden al reiniciar. Para múltiples instancias se necesitaría almacenamiento compartido. No requiere cuentas.

## Iconografía
Iconos SVG oficiales de [Lucide](https://lucide.dev/icons), incorporados localmente sin conexión a un CDN. Licencia: [licenses/lucide.txt](licenses/lucide.txt).
