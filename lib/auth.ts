export const NOIBO_COOKIE = "noibo_session";

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function expectedSessionValue(): Promise<string> {
  return sha256Hex(process.env.INTERNAL_ACCESS_PASSWORD ?? "");
}

export async function isCorrectPassword(password: string): Promise<boolean> {
  const expected = process.env.INTERNAL_ACCESS_PASSWORD;
  return Boolean(expected) && password === expected;
}
