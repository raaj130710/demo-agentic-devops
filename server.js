const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

// Each folder in api/ is one endpoint: api/hello/index.js serves /hello.
function loadRoutes() {
  const apiDir = path.join(__dirname, 'api');
  const routes = new Map();
  for (const entry of fs.readdirSync(apiDir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      routes.set(`/${entry.name}`, require(path.join(apiDir, entry.name)));
    }
  }
  return routes;
}

function createServer() {
  const routes = loadRoutes();
  return http.createServer((req, res) => {
    const pathname = req.url.split('?')[0];
    const handler = routes.get(pathname);
    if (!handler) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'not found' }));
      return;
    }
    handler(req, res);
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  createServer().listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}/hello`));
}

module.exports = { createServer };
