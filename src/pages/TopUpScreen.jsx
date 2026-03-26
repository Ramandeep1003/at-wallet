import { useState } from "react";
import BottomNav from "../components/BottomNav";

const AMOUNTS = [10, 20, 30, 50, 70, 100];
const METHODS = [
  { id: "card", label: "Credit / Debit Card", icon: "💳" },
  { id: "apple", label: "Apple Pay", icon: "🍎" },
  { id: "google", label: "Google Pay", icon: "G" },
];

export default function TopUpScreen({ navigate }) {
  const [selected, setSelected] = useState(20);
  const [method, setMethod] = useState("card");

  return (
    <div className="screen">
      {/* Header */}
      <div style={{ background: "white", padding: "18px 20px 16px", display: "flex", alignItems: "center", gap: 14, borderBottom: "1px solid var(--border)" }}>
        <button onClick={() => navigate("dashboard")} style={{ background: "var(--primary-light)", border: "none", borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--primary)" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <h2 style={{ fontSize: 17, fontWeight: 700, color: "var(--text-dark)" }}>Top Up Balance</h2>
      </div>

      <div className="animate-in" style={{ flex: 1, padding: "24px 20px", overflowY: "auto" }}>
        {/* Amount Selection */}
        <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-mid)", marginBottom: 14 }}>Select Amount</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 28 }}>
          {AMOUNTS.map(amt => (
            <button
              key={amt}
              onClick={() => setSelected(amt)}
              style={{
                padding: "14px 0",
                borderRadius: 12,
                border: selected === amt ? "2px solid var(--primary)" : "1.5px solid var(--border)",
                background: selected === amt ? "var(--primary-light)" : "white",
                color: selected === amt ? "var(--primary)" : "var(--text-dark)",
                fontFamily: "var(--font)",
                fontWeight: 600,
                fontSize: 16,
                cursor: "pointer",
                transition: "all 0.15s"
              }}
            >
              ${amt}
            </button>
          ))}
        </div>

        {/* Payment Method */}
        <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-mid)", marginBottom: 14 }}>Payment Method</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {METHODS.map(m => (
            <button
              key={m.id}
              onClick={() => setMethod(m.id)}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "14px 16px",
                borderRadius: 12,
                border: method === m.id ? "2px solid var(--primary)" : "1.5px solid var(--border)",
                background: method === m.id ? "var(--primary-light)" : "white",
                cursor: "pointer", transition: "all 0.15s"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: m.id === "google" ? 14 : 18, fontWeight: m.id === "google" ? 700 : 400, color: m.id === "google" ? "var(--primary)" : "inherit" }}>{m.icon}</span>
                <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text-dark)", fontFamily: "var(--font)" }}>{m.label}</span>
              </div>
              {method === m.id && (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5"/></svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Pay Button */}
      <div style={{ padding: "16px 20px 8px", background: "white", borderTop: "1px solid var(--border)" }}>
        <button className="btn-primary" onClick={() => navigate("success", { amount: selected })}>
          Pay ${selected}
        </button>
      </div>

      <BottomNav active="topup" navigate={navigate} />
    </div>
  );
}
