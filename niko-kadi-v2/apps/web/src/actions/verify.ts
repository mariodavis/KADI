"use server";

export type VerifyInput = {
  idNumber: string;
  surname: string;
};

export async function verifyVoter(input: VerifyInput) {
  // Placeholder server action: validate and enqueue to Redis in implementation phase.
  return {
    ok: true,
    input,
    message: "Verification request received.",
  };
}
