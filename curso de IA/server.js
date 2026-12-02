const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain'
};

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://script.google.com;"
};

const server = http.createServer((req, res) => {
  const requestedFile = path.basename(decodeURIComponent(req.url));
  // Bloquear archivos internos (convención: nombres que empiezan con "_")
  if (requestedFile.startsWith("_")) {
    res.writeHead(404, { 'Content-Type': 'text/html', ...securityHeaders });
    res.end('<h1>404 - Archivo no encontrado</h1>');
    return;
  }
  let filePath = path.join(PUBLIC_DIR, req.url === '/' ? 'index.html' : req.url);
  const extname = path.extname(filePath);
  const contentType = MIME_TYPES[extname] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html', ...securityHeaders });
        res.end('<h1>404 - Archivo no encontrado</h1>');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/html', ...securityHeaders });
        res.end('<h1>Error del servidor</h1>');
      }
      return;
    }
    const headers = { 'Content-Type': contentType, ...securityHeaders };
    res.writeHead(200, headers);
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
