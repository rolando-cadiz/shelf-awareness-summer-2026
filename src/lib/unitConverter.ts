export function convertUnits(
  quantity: number,
  fromUnit: string | null,
  toUnit: string | null,
): number {
  if (!fromUnit || !toUnit) return quantity;

  const from = fromUnit.toLowerCase();
  const to = toUnit.toLowerCase();
  if (from === to) return quantity;

  const mass = new Set(['kg', 'g', 'lb', 'oz']);
  const volume = new Set(['ml', 'l', 'cup', 'tbsp', 'tsp']);
  const count = new Set(['pcs', 'piece', 'item']);
  const other = new Set(['other']);

  const sameCategory =
    (mass.has(from) && mass.has(to)) ||
    (volume.has(from) && volume.has(to)) ||
    (count.has(from) && count.has(to)) ||
    (other.has(from) && other.has(to));

  if (!sameCategory) return quantity;

  if (from === 'kg') {
    if (to === 'g') return quantity * 1000;
    if (to === 'lb') return quantity * 2.20462262185;
    if (to === 'oz') return quantity * 35.27396195;
  }
  if (from === 'g') {
    if (to === 'kg') return quantity / 1000;
    if (to === 'lb') return quantity / 453.59237;
    if (to === 'oz') return quantity / 28.349523125;
  }
  if (from === 'lb') {
    if (to === 'kg') return quantity / 2.20462262185;
    if (to === 'g') return quantity * 453.59237;
    if (to === 'oz') return quantity * 16;
  }
  if (from === 'oz') {
    if (to === 'kg') return quantity / 35.27396195;
    if (to === 'g') return quantity * 28.349523125;
    if (to === 'lb') return quantity / 16;
  }

  if (from === 'ml' && to === 'l') return quantity / 1000;
  if (from === 'l' && to === 'ml') return quantity * 1000;

  return quantity;
}
