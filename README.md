# Gato Neon
Requiere Node.js. No necesita npm install.
Ejecuta node server.js desde esta carpeta y abre http://localhost:3000.
Modo local: dos jugadores en el mismo navegador.
Modo en linea: crea una sala y comparte el codigo. En la misma red Wi-Fi, el segundo dispositivo debe abrir http://IP-DE-TU-PC:3000 (consulta ipconfig). Permite conexiones al puerto 3000 en el firewall si es necesario.
Para jugar por Internet, despliega este servidor Node en un alojamiento que admita procesos persistentes y HTTPS. Ambos jugadores deben abrir la misma URL. Las salas se guardan en memoria y se eliminan tras una hora de inactividad o al reiniciar el servidor. No necesita cuentas.

