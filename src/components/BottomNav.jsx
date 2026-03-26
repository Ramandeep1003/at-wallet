export default function BottomNav({ active, navigate }) {
  return (
    <div className="bottom-nav">
      <button className={`nav-btn ${active === "dashboard" ? "active" : ""}`} onClick={() => navigate("dashboard")}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
          <path d="M9 21V12h6v9"/>
        </svg>
      </button>

      <button className={`nav-btn ${active === "topup" ? "active" : ""}`} onClick={() => navigate("topup")}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="2"/>
          <line x1="2" y1="10" x2="22" y2="10"/>
          <line x1="7" y1="15" x2="10" y2="15"/>
          <line x1="12" y1="15" x2="15" y2="15"/>
        </svg>
      </button>

      <button className={`nav-btn ${active === "history" ? "active" : ""}`} onClick={() => navigate("history")}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9"/>
          <path d="M12 7v5l3 3"/>
        </svg>
      </button>
    </div>
  );
}
