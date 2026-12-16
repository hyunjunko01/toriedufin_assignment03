import MemberAccountPage from './pages/MemberAccountPage';

export default function App() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">모의투자 어드민</div>
        <div className="menu">대시보드</div>
        <div className="menu active">회원 계좌 조회</div>
        <div className="menu">주문 내역</div>
        <div className="menu">고객 문의</div>
      </aside>
      <main className="main">
        <h1 className="page-title">회원 계좌 조회</h1>
        <div className="breadcrumb">회원 관리 › 회원 계좌 조회</div>
        <MemberAccountPage />
      </main>
    </div>
  );
}
