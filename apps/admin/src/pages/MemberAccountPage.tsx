import { useEffect, useState } from 'react';
import {
  formatCoinQuantity,
  formatWon,
  getCoinTotal,
  getCoinValue,
  getProfitRateDisplay,
  getStockSummary,
  getStockValue,
} from '../../../../shared/account/account-metrics';
import { fetchAccount, type Account } from '../../../../shared/account/mock-account';

export default function MemberAccountPage() {
  const [account, setAccount] = useState<Account | null>(null);

  useEffect(() => {
    fetchAccount().then(setAccount);
  }, []);

  if (!account) return <p className="loading">불러오는 중...</p>;

  const { value: stockValue, rate: stockRate } = getStockSummary(account.stocks);
  const coinValue = getCoinTotal(account.coins);

  return (
    <div>
      <div className="member">
        <b>{account.memberName}</b>
        <span>회원번호 {account.memberId}</span>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="label">예수금</div>
          <div className="value">{formatWon(account.cash)}</div>
        </div>
        <div className="stat">
          <div className="label">주식 평가금액</div>
          <div className="value">{formatWon(stockValue)}</div>
          <div className="sub" style={{ color: stockRate.color }}>{stockRate.text}</div>
        </div>
        <div className="stat">
          <div className="label">코인 평가금액</div>
          <div className="value">{formatWon(coinValue)}</div>
        </div>
      </div>

      <div className="panel">
        <h3>보유 주식</h3>
        <table>
          <thead>
            <tr>
              <th>종목</th>
              <th>수량</th>
              <th>평균단가</th>
              <th>현재가</th>
              <th>평가금액</th>
              <th>수익률</th>
            </tr>
          </thead>
          <tbody>
            {account.stocks.map((s) => {
              const rate = getProfitRateDisplay(s.avgPrice, s.currentPrice);
              return (
                <tr key={s.code}>
                  <td>
                    {s.name}
                    <span className="code">{s.code}</span>
                  </td>
                  <td>{s.quantity}</td>
                  <td>{formatWon(s.avgPrice)}</td>
                  <td>{formatWon(s.currentPrice)}</td>
                  <td>{formatWon(getStockValue(s))}</td>
                  <td style={{ color: rate.color, fontWeight: 600 }}>{rate.text}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="panel">
        <h3>보유 코인</h3>
        <table>
          <thead>
            <tr>
              <th>코인</th>
              <th>수량</th>
              <th>평균단가</th>
              <th>현재가</th>
              <th>평가금액</th>
              <th>수익률</th>
            </tr>
          </thead>
          <tbody>
            {account.coins.map((c) => {
              const rate = getProfitRateDisplay(c.avgPrice, c.currentPrice);
              return (
                <tr key={c.market}>
                  <td>
                    {c.name}
                    <span className="code">{c.market}</span>
                  </td>
                  <td>{formatCoinQuantity(c.quantity)}</td>
                  <td>{formatWon(c.avgPrice)}</td>
                  <td>{formatWon(c.currentPrice)}</td>
                  <td>{formatWon(getCoinValue(c))}</td>
                  <td style={{ color: rate.color, fontWeight: 600 }}>{rate.text}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
