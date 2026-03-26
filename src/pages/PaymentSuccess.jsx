import BottomNav from "../components/BottomNav";

export default function PaymentSuccess({ navigate, amount }) {
  return (
    <div className="screen" style={{ background: "var(--success-light)" }}>
      {/* Success Animation */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 28px" }}>
        <div className="animate-scale" style={{
          width: 100, height: 100,
          borderRadius: "50%",
          background: "white",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 28,
          boxShadow: "0 8px 32px rgba(34,197,94,0.2)"
        }}>
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
            <path d="M22 4L12 14.01l-3-3"/>
          </svg>
        </div>

        <h2 className="animate-in" style={{ fontSize: 24, fontWeight: 700, color: "var(--text-dark)", marginBottom: 8, textAlign: "center" }}>
          Payment Successful
        </h2>
        <p className="animate-in" style={{ fontSize: 14, color: "var(--text-muted)", textAlign: "center", animationDelay: "0.1s" }}>
          Your balance has been topped up
        </p>

        {/* Receipt Card */}
        <div className="animate-in" style={{
          width: "100%",
          marginTop: 32,
          background: "white",
          borderRadius: 18,
          padding: "20px",
          boxShadow: "var(--shadow-card)",
          animationDelay: "0.15s"
        }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 14 }}>Details</p>
          {[
            { label: "Card", value: "···· ···· ···· 1234" },
            { label: "Amount", value: `$${amount}.00` },
            { label: "Transaction", value: "8f6f1234567ax" },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{label}</span>
              <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text-dark)", fontFamily: label === "Transaction" ? "var(--mono)" : "var(--font)" }}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Done Button */}
      <div style={{ padding: "16px 24px 8px" }}>
        <button className="btn-primary" onClick={() => navigate("dashboard")}>
          Done
        </button>
      </div>

      <BottomNav active="dashboard" navigate={navigate} />
    </div>
  );
}
