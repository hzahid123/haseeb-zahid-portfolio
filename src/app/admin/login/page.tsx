"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setBusy(false);
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      setError("Wrong password. Please try again.");
    }
  }

  return (
    <div className="admin-shell">
      <div className="wrap">
        <div className="admin-card login-box">
          <span className="eyebrow">Admin Panel</span>
          <h1 style={{ fontSize: 30, marginBottom: 8 }}>Welcome back, Haseeb</h1>
          <p style={{ color: "var(--muted)", marginBottom: 24 }}>
            Log in to manage your services, portfolio projects and blog posts.
          </p>
          {error && <div className="notice err">{error}</div>}
          <form onSubmit={submit}>
            <div className="field">
              <label htmlFor="pw">Admin password</label>
              <input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />
            </div>
            <button className="btn" type="submit" disabled={busy} style={{ width: "100%", justifyContent: "center" }}>
              {busy ? "Checking…" : "Log In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
