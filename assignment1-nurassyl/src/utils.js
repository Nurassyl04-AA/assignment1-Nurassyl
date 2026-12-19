function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    ...extraHeaders,
  });
  res.end(body);
}

function sendError(res, statusCode, message, details = null) {
  const error = { status: statusCode, message };
  if (details && details.length > 0) {
    error.details = details;
  }
  sendJson(res, statusCode, { error });
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];

    req.on('data', (chunk) => {
      chunks.push(chunk);
    });

    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        return reject(new SyntaxError('Request body must be a valid JSON object'));
      }

      try {
        const parsed = JSON.parse(raw);
        if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return reject(new SyntaxError('Request body must be a JSON object'));
        }
        resolve(parsed);
      } catch {
        reject(new SyntaxError('Invalid JSON payload'));
      }
    });

    req.on('error', (err) => {
      reject(err);
    });
  });
}

module.exports = { sendJson, sendError, parseBody };
