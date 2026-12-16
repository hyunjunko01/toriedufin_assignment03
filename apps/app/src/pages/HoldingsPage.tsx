import { useEffect, useState } from 'react';
import { fetchAccount, type Account } from '../../../../shared/account/mock-account';

export default function HoldingsPage() {
  const [account, setAccount] = useState<Account | null>(null);

  useEffect(() => {
    fetchAccount().then(setAccount);
  }, []);

  if (!account) return <p className="loading">불러오는 중...</p>;

  const formatWon = (value: number) => `${Math.floor(value).toLocaleString('ko-KR')}원`;

  const calcRate = (avgPrice: number, currentPrice: number) => {
    if (avgPrice === 0) return 0;
    return ((currentPrice - avgPrice) / avgPrice) * 100;
  };

  const rateColor = (rate: number) => {
    if (rate > 0) return '#f04452';
    if (rate < 0) return '#3182f6';
    return '#8b95a1';
  };

  const totalEval = account.stocks.reduce((sum, s) => sum + s.currentPrice * s.quantity, 0);
  const totalCost = account.stocks.reduce((sum, s) => sum + s.avgPrice * s.quantity, 0);
  const totalRate = totalCost === 0 ? 0 : ((totalEval - totalCost) / totalCost) * 100;

  return (
    <>
      <div className="card">
        <div className="summary-label">주식 평가금액</div>
        <div className="summary-value">{formatWon(totalEval)}</div>
        <div className="summary-rate" style={{ color: rateColor(totalRate) }}>
          {totalRate > 0 ? '+' : ''}
          {totalRate.toFixed(2)}%
        </div>
        <div className="summary-sub">
          <span>주문 가능 예수금</span>
          <span>{formatWon(account.cash)}</span>
        </div>
      </div>

      <div className="card">
        <div className="list-title">보유 주식 {account.stocks.length}</div>
        {account.stocks.map((s) => {
          const rate = calcRate(s.avgPrice, s.currentPrice);
          return (
            <div className="row" key={s.code}>
              <div>
                <div className="row-name">{s.name}</div>
                <div className="row-meta">
                  {s.quantity}주 · 평균 {formatWon(s.avgPrice)}
                </div>
              </div>
              <div className="row-right">
                <div className="row-amount">{formatWon(s.currentPrice * s.quantity)}</div>
                <div className="row-rate" style={{ color: rateColor(rate) }}>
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
