const http = require('http');

const payloadBuffer = Buffer.from(JSON.stringify({
  status: "success",
  data: "A".repeat(65536), 
}));

let requestCount = 0;

const server = http.createServer((req, res) => {
  requestCount++;

  // Provoca un error exactamente cada 500 peticiones (tasa de fallo de 0.2%)
  if (requestCount % 500 === 0) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Error simulado');
    return;
  }

  res.writeHead(200, {
    'Content-Type': 'application/json',
    'Content-Length': payloadBuffer.length
  });
  res.end(payloadBuffer);
});

server.maxConnections = 10000;

server.listen(8080, '127.0.0.1', () => {
  console.log('Servidor patrocinado por IABRAHM');
});