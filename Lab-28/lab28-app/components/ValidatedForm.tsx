"use client";

import { useActionState } from "react";
import { submitValidatedForm, type FormState } from "@/app/actions";

const initialState: FormState = {
  success: false,
  message: "",
};

export default function ValidatedForm() {
  const [state, formAction] = useActionState(submitValidatedForm, initialState);

  return (
    <form
      action={formAction}
      style={{ display: "grid", gap: 10, maxWidth: 380, marginTop: 12 }}
    >
      <label htmlFor="name">
        Name:
        <input id="name" name="name" type="text" required style={{ width: "100%", padding: 6 }} />
      </label>
      {state.errors?.name && <p style={{ color: "red" }}>{state.errors.name}</p>}

      <label htmlFor="email">
        Email:
        <input id="email" name="email" type="email" required style={{ width: "100%", padding: 6 }} />
      </label>
      {state.errors?.email && <p style={{ color: "red" }}>{state.errors.email}</p>}

      <label htmlFor="age">
        Age:
        <input id="age" name="age" type="number" required style={{ width: "100%", padding: 6 }} />
      </label>
      {state.errors?.age && <p style={{ color: "red" }}>{state.errors.age}</p>}

      <button type="submit" style={{ padding: "8px 14px" }}>
        Submit Validated Form
      </button>

      {state.message && (
        <p style={{ color: state.success ? "green" : "crimson" }}>{state.message}</p>
      )}
    </form>
  );
}
