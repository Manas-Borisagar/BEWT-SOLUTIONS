"use client";

import { useState } from "react";

// 1. (A) Simple Client Component
export default function CounterDemo() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ border: "1px solid #cbd5e1", padding: 20, borderRadius: 8, maxWidth: 320 }}>
      <h2>Interactive Counter</h2>
      <p>Current Count: {count}</p>
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button type="button" onClick={() => setCount(count + 1)}>
          + Increment
        </button>
        <button type="button" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}
