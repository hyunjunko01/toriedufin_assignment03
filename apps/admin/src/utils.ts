export function formatNumber(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function formatPrice(value: number): string {
  return formatNumber(value) + '원';
}

export function getProfitRate(avgPrice: number, currentPrice: number): number {
  if (!avgPrice) return 0;
  const rate = ((currentPrice - avgPrice) / avgPrice) * 100;
  return Math.floor(rate * 100) / 100;
}

export function getRateColor(rate: number): string {
  return rate >= 0 ? '#e03131' : '#1971c2';
}

export function formatCoinQuantity(value: number): string {
  return value.toFixed(4);
}
