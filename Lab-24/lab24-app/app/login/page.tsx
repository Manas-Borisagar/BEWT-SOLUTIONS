"use client";

import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  async function handleLogin() {
    await fetch("/api/login", { method: "POST" });
    router.push("/dashboard");
  }

  return (
    <div>
      <h1>Login Page</h1>
      <p>You were redirected here because no token was found.</p>
      <button onClick={handleLogin} style={{ padding: "8px 16px", marginTop: 10 }}>
        Set Demo Token &amp; Go to Dashboard
      </button>
    </div>
  );
}
