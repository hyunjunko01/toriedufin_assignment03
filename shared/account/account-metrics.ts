import type { CoinHolding, StockHolding } from './mock-account';

const wonFormatter = new Intl.NumberFormat('ko-KR');
const coinQuantityFormatter = new Intl.NumberFormat('ko-KR', {
  maximumFractionDigits: 8,
  useGrouping: false,
});

function decimalParts(value: number) {
  const [coefficient, exponent = '0'] = String(value).split('e');
  const [integer, fraction = ''] = coefficient.split('.');
  return { units: BigInt(integer + fraction), scale: fraction.length - Number(exponent) };
}

export function formatWon(value: number): string {
  return `${wonFormatter.format(Math.floor(value))}원`;
}

export function formatCoinQuantity(value: number): string {
  return coinQuantityFormatter.format(value);
}

function getProfitRateHundredths(cost: number, value: number): bigint {
  if (cost === 0) return 0n;

  const costParts = decimalParts(cost);
  const valueParts = decimalParts(value);
  const scale = Math.max(costParts.scale, valueParts.scale);
  const costUnits = costParts.units * 10n ** BigInt(scale - costParts.scale);
  const valueUnits = valueParts.units * 10n ** BigInt(scale - valueParts.scale);
  const change = valueUnits - costUnits;
  const basis = costUnits < 0n ? -costUnits : costUnits;
  const magnitude = change < 0n ? -change : change;

  // Scale by 100 for percent and by 100 for its two decimal places.
  const rounded = (magnitude * 10_000n + basis / 2n) / basis;
  return (change < 0n) !== (costUnits < 0n) ? -rounded : rounded;
}

export function getProfitRateDisplay(cost: number, value: number) {
  const rate = getProfitRateHundredths(cost, value);
  const magnitude = rate < 0n ? -rate : rate;
  const sign = rate > 0n ? '+' : rate < 0n ? '-' : '';
  const color = rate > 0n ? '#f04452' : rate < 0n ? '#3182f6' : '#8b95a1';
  const fraction = String(magnitude % 100n).padStart(2, '0');
  return { text: `${sign}${magnitude / 100n}.${fraction}%`, color };
}

export function getStockValue(stock: StockHolding): number {
  return stock.currentPrice * stock.quantity;
}

export function getStockSummary(stocks: readonly StockHolding[]) {
  let value = 0;
  let cost = 0;
  for (const stock of stocks) {
    value += getStockValue(stock);
    cost += stock.avgPrice * stock.quantity;
  }
  return { value, rate: getProfitRateDisplay(cost, value) };
}

export function getCoinValue(coin: CoinHolding): number {
  // Keep exact whole-won products intact before dropping fractional won.
  const price = decimalParts(coin.currentPrice);
  const quantity = decimalParts(coin.quantity);
  const units = price.units * quantity.units;
  const scale = price.scale + quantity.scale;
  if (scale <= 0) return Number(units * 10n ** BigInt(-scale));

  const divisor = 10n ** BigInt(scale);
  const whole = units / divisor;
  return Number(units < 0n && units % divisor !== 0n ? whole - 1n : whole);
}

export function getCoinTotal(coins: readonly CoinHolding[]): number {
  return coins.reduce((total, coin) => total + getCoinValue(coin), 0);
}
