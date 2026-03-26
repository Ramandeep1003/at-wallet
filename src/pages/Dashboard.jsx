import BottomNav from "../components/BottomNav";

export default function Dashboard({ navigate, balance }) {
  return (
    <div className="screen">
      {/* Header */}
      <div style={{ padding: "28px 24px 0" }}>
        <p style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 500 }}>Welcome,</p>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-dark)", letterSpacing: "-0.02em" }}>Username</h2>
      </div>

      {/* Balance Card */}
      <div className="animate-in" style={{ margin: "20px 20px 0", borderRadius: 20, background: "linear-gradient(135deg, #7B97FF 0%, #4C6FFF 100%)", padding: "22px 22px 20px", color: "white", boxShadow: "0 8px 28px rgba(76,111,255,0.35)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, opacity: 0.9 }}>HOB Card</p>
            <p style={{ fontSize: 11, opacity: 0.6, fontFamily: "var(--mono)" }}>No. ···· ···· 1134</p>
          </div>
        </div>
        <p style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>Current Balance</p>
        <p style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.03em" }}>${balance.toFixed(2)}</p>
      </div>

      {/* Quick Actions */}
      <div style={{ padding: "24px 20px", flex: 1 }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 14 }}>Quick Actions</p>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button className="btn-primary" onClick={() => navigate("topup")}>
            Top-Up Balance
          </button>

          {[
            { label: "View Transactions", icon: "📋", screen: "history" },
            { label: "Register New Card", icon: "💳", screen: null },
            { label: "Update Contact Details", icon: "👤", screen: null },
          ].map(({ label, icon, screen }) => (
            <button
              key={label}
              className="btn-outline"
              onClick={() => screen && navigate(screen)}
              style={{ display: "flex", alignItems: "center", gap: 12 }}
            >
              <span style={{ fontSize: 16 }}>{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <BottomNav active="dashboard" navigate={navigate} />
    </div>
  );
}
