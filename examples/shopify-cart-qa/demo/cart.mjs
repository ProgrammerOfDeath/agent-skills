// Synthetic cart model, not Shopify's production API.
export function updateByVariant(lines, targetKey, quantity) {
  const target = lines.find(line => line.key === targetKey);
  if (!target) throw new Error('Unknown line key');
  return lines.map(line => line.variant_id === target.variant_id
    ? { ...line, quantity } : line).filter(line => line.quantity > 0);
}

export function updateByKey(lines, targetKey, quantity) {
  if (!lines.some(line => line.key === targetKey)) throw new Error('Unknown line key');
  return lines.map(line => line.key === targetKey
    ? { ...line, quantity } : line).filter(line => line.quantity > 0);
}
