import ValidatedForm from "@/components/ValidatedForm";

export default function HomePage() {
  // 1. (A) & 2. (A) Inline Server Action printing form data in server console
  async function printFormData(formData: FormData) {
    "use server";
    const studentName = String(formData.get("studentName") || "").trim();
    const course = String(formData.get("course") || "").trim();
    console.log("Server Action Form Data:", { studentName, course });
  }

  return (
    <div>
      <h1>Lab 28: Server Actions in Next.js</h1>

      <section style={{ marginTop: 20 }}>
        <h2>1 &amp; 2. Inline Server Action (Prints in Server Console)</h2>
        <form action={printFormData} style={{ display: "grid", gap: 10, maxWidth: 380, marginTop: 10 }}>
          <label htmlFor="studentName">
            Student Name:
            <input id="studentName" name="studentName" type="text" required style={{ width: "100%", padding: 6 }} />
          </label>
          <label htmlFor="course">
            Course:
            <input id="course" name="course" type="text" required style={{ width: "100%", padding: 6 }} />
          </label>
          <button type="submit" style={{ padding: "8px 14px" }}>
            Print Form Data
          </button>
        </form>
      </section>

      <hr style={{ margin: "28px 0" }} />

      <section>
        <h2>3 &amp; 4. External Server Action + Validation</h2>
        <ValidatedForm />
      </section>
    </div>
  );
}
