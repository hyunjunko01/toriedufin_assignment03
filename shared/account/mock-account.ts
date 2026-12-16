// 가상의 계좌 데이터 (실제 서비스에서는 API 응답)

export type StockHolding = {
  code: string;
  name: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
};

export type CoinHolding = {
  market: string;
  name: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
};

export type Account = {
  memberId: number;
  memberName: string;
  cash: number;
  stocks: StockHolding[];
  coins: CoinHolding[];
};

export const ACCOUNT: Account = {
  memberId: 1024,
  memberName: '김모의',
  cash: 1_234_567,
  stocks: [
    { code: 'T00001', name: '한빛전자', quantity: 7, avgPrice: 32_960, currentPrice: 32_560 },
    { code: 'T00002', name: '푸른바이오', quantity: 12, avgPrice: 18_350, currentPrice: 19_000 },
    { code: 'T00004', name: '바다해운', quantity: 3, avgPrice: 125_500, currentPrice: 125_500 },
  ],
  coins: [
    { market: 'KRW-BTC', name: '비트코인', quantity: 0.00123456, avgPrice: 98_000_000, currentPrice: 101_250_000 },
    { market: 'KRW-ETH', name: '이더리움', quantity: 0.0025, avgPrice: 4_800_000, currentPrice: 5_123_500 },
  ],
};

export function fetchAccount(): Promise<Account> {
  return new Promise((resolve) => setTimeout(() => resolve(structuredClone(ACCOUNT)), 300));
}
