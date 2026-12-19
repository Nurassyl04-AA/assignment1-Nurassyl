const crypto = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validateProduct } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');

async function getInfo(req, res) {
  sendJson(res, 200, {
    name: 'Adilbek Nurassyl',
    group: 'SE-2532',
    studentIdLastDigit: 4,
    variant: 4,
    resource: 'Products',
    endpoints: [
      'GET /',
      'GET /api/products',
      'GET /api/products?category=<value>',
      'GET /api/products/:id',
      'POST /api/products',
      'PUT /api/products/:id',
      'PATCH /api/products/:id',
      'DELETE /api/products/:id',
    ],
  });
}

async function listProducts(req, res, url) {
  const products = await readAll();
  const category = url.searchParams.get('category');

  const filtered =
    category !== null && category.trim() !== ''
      ? products.filter(
          (item) => item.category.toLowerCase() === category.trim().toLowerCase()
        )
      : products;

  sendJson(res, 200, { count: filtered.length, data: filtered });
}

async function getProductById(req, res, url, id) {
  const products = await readAll();
  const product = products.find((item) => item.id === id);

  if (!product) {
    return sendError(res, 404, 'Product not found');
  }

  sendJson(res, 200, { data: product });
}

async function createProduct(req, res) {
  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, 400, err.message);
  }

  const { errors, data } = validateProduct(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const now = new Date().toISOString();
  const newProduct = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  const products = await readAll();
  products.push(newProduct);
  await writeAll(products);

  sendJson(
    res,
    201,
    { data: newProduct },
    { Location: `/api/products/${newProduct.id}` }
  );
}

async function replaceProduct(req, res, url, id) {
  const products = await readAll();
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return sendError(res, 404, 'Product not found');
  }

  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, 400, err.message);
  }

  const { errors, data } = validateProduct(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const existing = products[index];
  const updatedProduct = {
    id: existing.id,
    ...data,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  products[index] = updatedProduct;
  await writeAll(products);

  sendJson(res, 200, { data: updatedProduct });
}

async function updateProduct(req, res, url, id) {
  const products = await readAll();
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return sendError(res, 404, 'Product not found');
  }

  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, 400, err.message);
  }

  const { errors, data } = validateProduct(body, true);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const existing = products[index];
  const updatedProduct = {
    ...existing,
    ...data,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  products[index] = updatedProduct;
  await writeAll(products);

  sendJson(res, 200, { data: updatedProduct });
}

async function deleteProduct(req, res, url, id) {
  const products = await readAll();
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return sendError(res, 404, 'Product not found');
  }

  products.splice(index, 1);
  await writeAll(products);

  res.writeHead(204);
  res.end();
}

module.exports = {
  getInfo,
  listProducts,
  getProductById,
  createProduct,
  replaceProduct,
  updateProduct,
  deleteProduct,
};
