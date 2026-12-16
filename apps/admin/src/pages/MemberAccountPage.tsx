import { useEffect, useState } from 'react';
import { fetchAccount, type Account } from '../../../../shared/account/mock-account';
import { formatCoinQuantity, formatPrice, getProfitRate, getRateColor } from '../utils';

export default function MemberAccountPage() {
  const [account, setAccount] = useState<Account | null>(null);

  useEffect(() => {
    fetchAccount().then(setAccount);
  }, []);

  if (!account) return <p className="loading">불러오는 중...</p>;

  const stockEval = account.stocks.reduce((sum, s) => sum + s.currentPrice * s.quantity, 0);
  const stockCost = account.stocks.reduce((sum, s) => sum + s.avgPrice * s.quantity, 0);
  const coinEval = account.coins.reduce((sum, c) => sum + Math.round(c.currentPrice * c.quantity), 0);
  const stockRate = getProfitRate(stockCost, stockEval);

  return (
    <div>
      <div className="member">
        <b>{account.memberName}</b>
        <span>회원번호 {account.memberId}</span>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="label">예수금</div>
          <div className="value">{formatPrice(account.cash)}</div>
        </div>
        <div className="stat">
          <div className="label">주식 평가금액</div>
          <div className="value">{formatPrice(stockEval)}</div>
          <div className="sub" style={{ color: getRateColor(stockRate) }}>{stockRate}%</div>
        </div>
        <div className="stat">
          <div className="label">코인 평가금액</div>
          <div className="value">{formatPrice(coinEval)}</div>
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
              const rate = getProfitRate(s.avgPrice, s.currentPrice);
              return (
                <tr key={s.code}>
                  <td>
                    {s.name}
                    <span className="code">{s.code}</span>
                  </td>
                  <td>{s.quantity}</td>
                  <td>{formatPrice(s.avgPrice)}</td>
                  <td>{formatPrice(s.currentPrice)}</td>
                  <td>{formatPrice(s.currentPrice * s.quantity)}</td>
                  <td style={{ color: getRateColor(rate), fontWeight: 600 }}>{rate}%</td>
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
              const rate = getProfitRate(c.avgPrice, c.currentPrice);
              return (
                <tr key={c.market}>
                  <td>
                    {c.name}
                    <span className="code">{c.market}</span>
                  </td>
                  <td>{formatCoinQuantity(c.quantity)}</td>
                  <td>{formatPrice(c.avgPrice)}</td>
                  <td>{formatPrice(c.currentPrice)}</td>
                  <td>{formatPrice(c.currentPrice * c.quantity)}</td>
                  <td style={{ color: getRateColor(rate), fontWeight: 600 }}>{rate}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
