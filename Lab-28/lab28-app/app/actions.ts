"use server";

export interface FormState {
  success: boolean;
  message: string;
  errors?: {
    name?: string;
    email?: string;
    age?: string;
  };
}

// 3. (B) & 4. (C) Server Action in separate file with validation
export async function submitValidatedForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const ageRaw = String(formData.get("age") || "").trim();
  const age = Number(ageRaw);

  const errors: FormState["errors"] = {};

  if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!Number.isInteger(age) || age < 1 || age > 120) {
    errors.age = "Age must be a whole number between 1 and 120.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors,
    };
  }

  console.log("Validated Form Data:", { name, email, age });

  return {
    success: true,
    message: `Submitted: ${name} (${email}, Age ${age})`,
  };
}
