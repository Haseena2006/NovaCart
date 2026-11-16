export function getProductSku(product) {
  const sku = product?.sku || product?.description?.match(/\bSKU:\s*([^|.]+)/i)?.[1];
  return typeof sku === 'string' ? sku.trim().toUpperCase() : '';
}

export function uniqueProducts(products = []) {
  const ids = new Set();
  const skus = new Set();

  return products.filter((product) => {
    if (product?.id == null) return false;
    const id = String(product.id);
    const sku = getProductSku(product);
    if (!sku || ids.has(id) || skus.has(sku)) return false;

    ids.add(id);
    skus.add(sku);
    return true;
  });
}
