const limitedProduct = {
  id: 'easee-charge-core',
  expiresAt: Date.parse('2027-01-01T00:00:00+01:00'),
};

export function isProductAvailable(id: string, now = Date.now()): boolean {
  return id !== limitedProduct.id || now < limitedProduct.expiresAt;
}
