const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PREFERRED = Number(process.env.PORT) || 8180;
const ROOT = path.join(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.woff2': 'font/woff2'
};

function localIPv4() {
  const ips = [];
  for (const nets of Object.values(os.networkInterfaces())) {
    for (const net of nets) {
      if (net.family === 'IPv4' && !net.internal) ips.push(net.address);
    }
  }
  return ips.filter((ip) => /^192\.168\.\d+\.\d+$/.test(ip) || /^10\.\d+\.\d+\.\d+$/.test(ip));
}

function send(res, status, body, type) {
  res.writeHead(status, { 'Content-Type': type || 'text/plain; charset=utf-8' });
  res.end(body);
}

function createHandler() {
  return (req, res) => {
    let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    if (urlPath === '/') urlPath = '/index.html';

    const filePath = path.normalize(path.join(ROOT, urlPath));
    if (!filePath.startsWith(ROOT)) {
      send(res, 403, 'Forbidden');
      return;
    }

    fs.readFile(filePath, (err, data) => {
      if (err) {
        send(res, err.code === 'ENOENT' ? 404 : 500, err.code === 'ENOENT' ? 'Not found' : 'Error');
        return;
      }
      send(res, 200, data, MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream');
    });
  };
}

function printUrls(port) {
  const ips = localIPv4();
  console.log('');
  console.log('  BurLunch — локальный сервер запущен');
  console.log('');
  console.log('  На этом ПК:     http://localhost:' + port + '/');
  if (ips.length) {
    console.log('  В локальной сети (для жены):');
    ips.forEach((ip) => console.log('                  http://' + ip + ':' + port + '/'));
  } else {
    console.log('  IP в сети не найден — проверь Wi‑Fi / Ethernet.');
  }
  console.log('');
  console.log('  Остановить: Ctrl+C');
  console.log('');
}

function listen(port, attempt) {
  const server = http.createServer(createHandler());

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      if (port === PREFERRED) {
        console.log('  Порт ' + port + ' уже занят — возможно, сервер уже запущен.');
        console.log('  Открой http://localhost:' + port + '/ или закрой старое окно терминала.');
      }
      if (attempt < 10) {
        listen(port + 1, attempt + 1);
        return;
      }
      console.error('  Не удалось найти свободный порт.');
      process.exit(1);
    }
    throw err;
  });

  server.listen(port, '0.0.0.0', () => {
    if (port !== PREFERRED) {
      console.log('  Запущен на порту ' + port + ' (' + PREFERRED + ' был занят).');
    }
    printUrls(port);
  });
}

listen(PREFERRED, 0);
