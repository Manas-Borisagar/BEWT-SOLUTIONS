"use client";

import { useState } from "react";

// 2. (A) Basic Calculator using Client Component (safe math, no eval)
export default function CalculatorPage() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [op, setOp] = useState<"+" | "-" | "*" | "/">("+");
  const [result, setResult] = useState<string>("");

  function calculate() {
    const a = Number(num1);
    const b = Number(num2);

    if (num1.trim() === "" || num2.trim() === "" || isNaN(a) || isNaN(b)) {
      setResult("Please enter valid numbers");
      return;
    }

    if (op === "/" && b === 0) {
      setResult("Cannot divide by zero");
      return;
    }

    let answer = 0;
    if (op === "+") answer = a + b;
    if (op === "-") answer = a - b;
    if (op === "*") answer = a * b;
    if (op === "/") answer = a / b;

    setResult(`Result: ${answer}`);
  }

  return (
    <div style={{ maxWidth: 340 }}>
      <h1>Basic Calculator</h1>
      <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
        <input
          type="number"
          aria-label="First number"
          placeholder="First number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          style={{ padding: 8 }}
        />
        <select
          aria-label="Operator"
          value={op}
          onChange={(e) => setOp(e.target.value as "+" | "-" | "*" | "/")}
          style={{ padding: 8 }}
        >
          <option value="+">Add (+)</option>
          <option value="-">Subtract (-)</option>
          <option value="*">Multiply (*)</option>
          <option value="/">Divide (/)</option>
        </select>
        <input
          type="number"
          aria-label="Second number"
          placeholder="Second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          style={{ padding: 8 }}
        />
        <button type="button" onClick={calculate} style={{ padding: 10 }}>
          Calculate
        </button>
        {result && <p style={{ fontWeight: "bold" }}>{result}</p>}
      </div>
    </div>
  );
}
