import { useState } from "react";

export default function LoginScreen({ navigate }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("dashboard");
  };

  return (
    <div className="screen" style={{ background: "linear-gradient(160deg, #7B97FF 0%, #4C6FFF 100%)", padding: "0" }}>
      {/* Top purple section */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 32px 36px" }}>
        {/* Avatar */}
        <div style={{
          width: 90, height: 90, borderRadius: "50%",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(8px)",
          border: "2.5px solid rgba(255,255,255,0.35)",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 20
        }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="rgba(255,255,255,0.9)" />
            <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" stroke="rgba(255,255,255,0.9)" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          </svg>
        </div>
        <h1 style={{ color: "white", fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em" }}>AT Wallet</h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, marginTop: 4 }}>Your smart payment companion</p>
      </div>

      {/* White card form */}
      <div className="animate-in" style={{
        background: "white",
        borderRadius: "32px 32px 0 0",
        padding: "32px 28px 36px",
        boxShadow: "0 -4px 30px rgba(0,0,0,0.08)"
      }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-dark)", marginBottom: 6 }}>Sign In</h2>
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 24 }}>Welcome back! Please enter your details.</p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="input-group" style={{ marginBottom: 24 }}>
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary" style={{ marginBottom: 16 }}>
            Login
          </button>
        </form>

        <div style={{ display: "flex", justifyContent: "center", gap: 4, fontSize: 13 }}>
          <span style={{ color: "var(--text-muted)" }}>Don't have an account?</span>
          <button style={{ background: "none", border: "none", color: "var(--primary)", fontFamily: "var(--font)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            Create Account
          </button>
          <span style={{ color: "var(--border)" }}>·</span>
          <button style={{ background: "none", border: "none", color: "var(--primary)", fontFamily: "var(--font)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            Forgot Password?
          </button>
        </div>
      </div>
    </div>
  );
}
