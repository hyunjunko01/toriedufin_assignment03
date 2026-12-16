import { useEffect, useState } from 'react';
import { formatWon, getProfitRateDisplay, getStockSummary, getStockValue } from '../../../../shared/account/account-metrics';
import { fetchAccount, type Account } from '../../../../shared/account/mock-account';

export default function HoldingsPage() {
  const [account, setAccount] = useState<Account | null>(null);

  useEffect(() => {
    fetchAccount().then(setAccount);
  }, []);

  if (!account) return <p className="loading">불러오는 중...</p>;

  const { value: totalValue, rate: totalRate } = getStockSummary(account.stocks);

  return (
    <>
      <div className="card">
        <div className="summary-label">주식 평가금액</div>
        <div className="summary-value">{formatWon(totalValue)}</div>
        <div className="summary-rate" style={{ color: totalRate.color }}>
          {totalRate.text}
        </div>
        <div className="summary-sub">
          <span>주문 가능 예수금</span>
          <span>{formatWon(account.cash)}</span>
        </div>
      </div>

      <div className="card">
        <div className="list-title">보유 주식 {account.stocks.length}</div>
        {account.stocks.map((s) => {
          const rate = getProfitRateDisplay(s.avgPrice, s.currentPrice);
          return (
            <div className="row" key={s.code}>
              <div>
                <div className="row-name">{s.name}</div>
                <div className="row-meta">
                  {s.quantity}주 · 평균 {formatWon(s.avgPrice)}
                </div>
              </div>
              <div className="row-right">
                <div className="row-amount">{formatWon(getStockValue(s))}</div>
                <div className="row-rate" style={{ color: rate.color }}>
                  {rate.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
