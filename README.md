# Pruebas de Carga y Estrés con k6

Proyecto de prueba de estrés HTTP compuesto por un servidor Node.js (server.js) y un escenario de carga escalonada en k6 (test.js).

## Características del proyecto

- Servidor (server.js): escucha en http://127.0.0.1:8080, soporta hasta 10000 conexiones concurrentes, devuelve un JSON con un campo de 65536 caracteres y responde con HTTP 500 cada 500 peticiones (tasa de error simulada del 0.2%).
- Escenario de k6 (test.js): envía peticiones GET a http://127.0.0.1:8080 con Connection: keep-alive y reutilización de conexiones (noConnectionReuse: false), escalando en 3 etapas (30s hasta 2000 VUs, 2m hasta 7650 VUs y 30s de bajada a 0 VUs) y validando status === 200 y body.length > 60000.

## Requisitos previos

- Tener Node.js instalado.
- Tener k6 instalado.

## Cómo ejecutar las pruebas

Hazlo en dos terminales distintas, iniciando primero el servidor:

1. Iniciar el servidor en la primera terminal:
node server.js
Deberías ver el mensaje "Servidor patrocinado por IABRAHM" en consola.

2. Ejecutar la prueba de k6 en la segunda terminal:
k6 run test.js

## Resultado esperado

- Duración total del test: 3m (30s de subida a 2000 VUs, 2m de subida hasta 7650 VUs y 30s de bajada a 0 VUs).
- Checks en k6: la mayoría de las peticiones superan status 200 y payload completo (body.length > 60000), salvo las respuestas 500 inyectadas por el servidor.
- Tasa de fallos (http_req_failed): alrededor del 0.2%, ya que server.js responde con HTTP 500 ("Error simulado") cada 500 peticiones recibidas.
- Latencia y rendimiento: k6 muestra el resumen de http_req_duration (avg, min, med, max, p(90), p(95)) y el volumen total de peticiones (http_reqs) al sostener conexiones keep-alive hacia http://127.0.0.1:8080.
