import http from 'http';

const PORT = 3999;

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const slow = req.url?.startsWith('/slow');
  const wait = slow ? 2500 : 50;
  setTimeout(() => {
    res.setHeader('Content-Type', 'application/json');
    if (req.url === '/fail') {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: 'boom' }));
      return;
    }
    res.end(JSON.stringify({ path: req.url, slow, ts: Date.now() }));
  }, wait);
});

server.listen(PORT, () => {
  console.log(`mock on http://localhost:${PORT} (/slow, /fail, /ok)`);
});