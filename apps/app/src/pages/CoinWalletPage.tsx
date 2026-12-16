import { useEffect, useState } from 'react';
import { fetchAccount, type Account } from '../../../../shared/account/mock-account';

function won(value: number) {
  return Math.floor(value).toLocaleString('ko-KR') + '원';
}

function coinQty(value: number) {
  // 업비트처럼 소수점 8자리까지, 뒤쪽 0은 지운다
  return value.toFixed(8).replace(/\.?0+$/, '');
}

function profitRate(avg: number, current: number) {
  return avg === 0 ? 0 : ((current - avg) / avg) * 100;
}

export default function CoinWalletPage() {
  const [account, setAccount] = useState<Account | null>(null);

  useEffect(() => {
    fetchAccount().then(setAccount);
  }, []);

  if (!account) return <p className="loading">불러오는 중...</p>;

  const totalEval = account.coins.reduce((sum, c) => sum + Math.floor(c.currentPrice * c.quantity), 0);

  return (
    <>
      <div className="card">
        <div className="summary-label">코인 평가금액</div>
        <div className="summary-value">{won(totalEval)}</div>
      </div>

      <div className="card">
        <div className="list-title">보유 코인 {account.coins.length}</div>
        {account.coins.map((c) => {
          const rate = profitRate(c.avgPrice, c.currentPrice);
          const color = rate > 0 ? '#f04452' : rate < 0 ? '#3182f6' : '#8b95a1';
          return (
            <div className="row" key={c.market}>
              <div>
                <div className="row-name">{c.name}</div>
                <div className="row-meta">
                  {coinQty(c.quantity)} {c.market.replace('KRW-', '')} · 평균 {won(c.avgPrice)}
                </div>
              </div>
              <div className="row-right">
                <div className="row-amount">{won(c.currentPrice * c.quantity)}</div>
                <div className="row-rate" style={{ color }}>
                  {rate > 0 ? '+' : ''}
                  {rate.toFixed(2)}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
