const handlers = require('./handlers');
const { sendError } = require('./utils');

async function route(req, res, url) {
  const method = req.method;
  const pathname = url.pathname;

  if (pathname === '/') {
    if (method === 'GET') {
      return handlers.getInfo(req, res);
    }
    res.setHeader('Allow', 'GET');
    return sendError(res, 405, 'Method Not Allowed');
  }

  if (pathname === '/api/products') {
    if (method === 'GET') {
      return handlers.listProducts(req, res, url);
    }
    if (method === 'POST') {
      return handlers.createProduct(req, res);
    }
    res.setHeader('Allow', 'GET, POST');
    return sendError(res, 405, 'Method Not Allowed');
  }

  const itemMatch = pathname.match(/^\/api\/products\/([^/]+)$/);
  if (itemMatch) {
    const id = decodeURIComponent(itemMatch[1]);
    if (method === 'GET') {
      return handlers.getProductById(req, res, url, id);
    }
    if (method === 'PUT') {
      return handlers.replaceProduct(req, res, url, id);
    }
    if (method === 'PATCH') {
      return handlers.updateProduct(req, res, url, id);
    }
    if (method === 'DELETE') {
      return handlers.deleteProduct(req, res, url, id);
    }
    res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');
    return sendError(res, 405, 'Method Not Allowed');
  }

  return sendError(res, 404, 'Route not found');
}

module.exports = { route };
