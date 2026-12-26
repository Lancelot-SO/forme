/**
 * Members sign-in calls.
 *
 * PLACEHOLDER — THIS IS NOT REAL AUTHENTICATION. There is no backend yet:
 * nothing here checks a credential, sends a code, creates a session or stores
 * anything. Replace every function below before this flow guards real content.
 */

export type SignInRequest =
  | { method: "password"; identifier: string; password: string }
  | { method: "memberCode"; memberCode: string };

export type CodeChannel = "sms" | "whatsapp";

/** Step one: present credentials and ask for a six-digit verification code. */
export async function requestSignInCode(
  request: SignInRequest,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  channel: CodeChannel = "sms",
): Promise<void> {
  // TODO: POST to the API once the backend exists
}

/**
 * Step two: verify the six-digit code.
 *
 * Placeholder: accepts ANY well-formed six-digit code.
 */
export async function verifySignInCode(
  code: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  trustDevice: boolean,
): Promise<{ ok: boolean }> {
  // TODO: POST to the API once the backend exists
  return { ok: /^\d{6}$/.test(code) };
}

export function greetingForHour(hour: number): string {
  if (hour < 12) return "Good morning,";
  if (hour < 17) return "Good afternoon,";
  return "Good evening,";
}
