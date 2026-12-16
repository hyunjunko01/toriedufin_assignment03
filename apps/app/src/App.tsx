import { useState } from 'react';
import HoldingsPage from './pages/HoldingsPage';
import CoinWalletPage from './pages/CoinWalletPage';

export default function App() {
  const [tab, setTab] = useState<'stock' | 'coin'>('stock');
  return (
    <div className="screen">
      <div className="title">내 자산</div>
      <div className="tabs">
        <button className={tab === 'stock' ? 'active' : ''} onClick={() => setTab('stock')}>
          주식
        </button>
        <button className={tab === 'coin' ? 'active' : ''} onClick={() => setTab('coin')}>
          코인
        </button>
      </div>
      {tab === 'stock' ? <HoldingsPage /> : <CoinWalletPage />}
    </div>
  );
}
