import BottomNav from "../components/BottomNav";

export default function TransactionHistory({ navigate, transactions }) {
  const balance = transactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="screen">
      {/* Header */}
      <div style={{ padding: "24px 20px 16px", background: "white", borderBottom: "1px solid var(--border)" }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-dark)", marginBottom: 2 }}>Transaction History</h2>
        <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Net balance: <span style={{ color: balance >= 0 ? "var(--success)" : "var(--danger)", fontWeight: 600 }}>${balance.toFixed(2)}</span></p>
      </div>

      <div className="animate-in" style={{ flex: 1, padding: "16px 20px", overflowY: "auto" }}>
        {transactions.map((tx, i) => (
          <div
            key={tx.id}
            className="animate-in"
            style={{
              display: "flex", alignItems: "center", gap: 14,
              padding: "14px 0",
              borderBottom: i < transactions.length - 1 ? "1px solid var(--border)" : "none",
              animationDelay: `${i * 0.06}s`
            }}
          >
            {/* Icon */}
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: tx.type === "topup" ? "#F0FDF4" : "#FEF2F2",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0
            }}>
              {tx.type === "topup" ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
              )}
            </div>

            {/* Info */}
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-dark)", marginBottom: 2 }}>{tx.label}</p>
              <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{tx.sub}</p>
            </div>

            {/* Amount */}
            <span style={{ fontSize: 15, fontWeight: 700, color: tx.amount > 0 ? "var(--success)" : "var(--danger)", fontFamily: "var(--mono)" }}>
              {tx.amount > 0 ? "+" : ""}${Math.abs(tx.amount).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Done Button */}
      <div style={{ padding: "16px 20px 8px", background: "white", borderTop: "1px solid var(--border)" }}>
        <button className="btn-primary" onClick={() => navigate("dashboard")}>
          Done
        </button>
      </div>

      <BottomNav active="history" navigate={navigate} />
    </div>
  );
}
