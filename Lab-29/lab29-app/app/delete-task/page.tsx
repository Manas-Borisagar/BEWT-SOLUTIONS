"use client";

import { useState } from "react";

// 4. (A) UI to trigger Prisma delete operation on Task table
export default function DeleteTaskPage() {
  const [taskId, setTaskId] = useState("");
  const [status, setStatus] = useState("");

  async function handleDelete(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`/api/tasks/${encodeURIComponent(taskId)}`, {
      method: "DELETE",
    });
    const data = (await res.json()) as { msg?: string };
    setStatus(data.msg || "Done");
  }

  return (
    <div style={{ maxWidth: 360 }}>
      <h1>Delete Task (Prisma ORM)</h1>
      <form onSubmit={handleDelete} style={{ display: "grid", gap: 10, marginTop: 12 }}>
        <label htmlFor="taskId">
          TaskID to Delete:
          <input
            id="taskId"
            type="number"
            min={1}
            required
            value={taskId}
            onChange={(e) => setTaskId(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
        </label>
        <button type="submit" style={{ padding: 10 }}>
          Delete Task
        </button>
      </form>
      {status && <p style={{ marginTop: 10 }}>{status}</p>}
    </div>
  );
}
