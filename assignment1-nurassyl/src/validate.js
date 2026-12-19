function validateProduct(body, isPartial = false) {
  const errors = [];
  const data = {};

  if (Object.prototype.hasOwnProperty.call(body, 'name')) {
    if (typeof body.name !== 'string' || body.name.trim().length === 0) {
      errors.push('name must be a non-empty string');
    } else {
      data.name = body.name.trim();
    }
  } else if (!isPartial) {
    errors.push('name is required');
  }

  if (Object.prototype.hasOwnProperty.call(body, 'category')) {
    if (typeof body.category !== 'string' || body.category.trim().length === 0) {
      errors.push('category must be a non-empty string');
    } else {
      data.category = body.category.trim();
    }
  } else if (!isPartial) {
    errors.push('category is required');
  }

  if (Object.prototype.hasOwnProperty.call(body, 'price')) {
    if (typeof body.price !== 'number' || Number.isNaN(body.price) || !Number.isFinite(body.price) || body.price < 0) {
      errors.push('price must be a number greater than or equal to 0');
    } else {
      data.price = body.price;
    }
  } else if (!isPartial) {
    errors.push('price is required');
  }

  if (Object.prototype.hasOwnProperty.call(body, 'inStock')) {
    if (typeof body.inStock !== 'boolean') {
      errors.push('inStock must be a boolean');
    } else {
      data.inStock = body.inStock;
    }
  } else if (!isPartial) {
    errors.push('inStock is required');
  }

  return { errors, data };
}

module.exports = { validateProduct };
