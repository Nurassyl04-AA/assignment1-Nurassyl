const http = require('http');
const { route } = require('./router');
const { sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const startTime = Date.now();
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${url.pathname} ${res.statusCode} ${duration}ms`);
  });

  try {
    await route(req, res, url);
  } catch (err) {
    console.error('Unhandled server error:', err);
    if (!res.headersSent) {
      sendError(res, 500, 'Internal Server Error');
    } else {
      res.end();
    }
  }
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
