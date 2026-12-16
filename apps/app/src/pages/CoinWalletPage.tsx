import { useEffect, useState } from 'react';
import { formatCoinQuantity, formatWon, getCoinTotal, getCoinValue, getProfitRateDisplay } from '../../../../shared/account/account-metrics';
import { fetchAccount, type Account } from '../../../../shared/account/mock-account';

export default function CoinWalletPage() {
  const [account, setAccount] = useState<Account | null>(null);

  useEffect(() => {
    fetchAccount().then(setAccount);
  }, []);

  if (!account) return <p className="loading">불러오는 중...</p>;

  const totalValue = getCoinTotal(account.coins);

  return (
    <>
      <div className="card">
        <div className="summary-label">코인 평가금액</div>
        <div className="summary-value">{formatWon(totalValue)}</div>
      </div>

      <div className="card">
        <div className="list-title">보유 코인 {account.coins.length}</div>
        {account.coins.map((c) => {
          const rate = getProfitRateDisplay(c.avgPrice, c.currentPrice);
          return (
            <div className="row" key={c.market}>
              <div>
                <div className="row-name">{c.name}</div>
                <div className="row-meta">
                  {formatCoinQuantity(c.quantity)} {c.market.replace('KRW-', '')} · 평균 {formatWon(c.avgPrice)}
                </div>
              </div>
              <div className="row-right">
                <div className="row-amount">{formatWon(getCoinValue(c))}</div>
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
