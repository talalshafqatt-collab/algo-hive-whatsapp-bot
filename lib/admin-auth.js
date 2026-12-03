
import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "algo_hive_admin";

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("Admin session secret is missing or too short.");
  }

  return secret;
}

function sign(value) {
  return createHmac("sha256", getSecret())
    .update(value)
    .digest("base64url");
}

export function createAdminToken() {
  const payload = Buffer.from(
    JSON.stringify({
      admin: true,
      expires: Date.now() + 8 * 60 * 60 * 1000,
    })
  ).toString("base64url");

  return `${payload}.${sign(payload)}`;
}

export function verifyAdminToken(token) {
  try {
    if (!token || typeof token !== "string") return false;

    const parts = token.split(".");
    if (parts.length !== 2) return false;

    const [payload, signature] = parts;
    const expected = sign(payload);

    const suppliedBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);

    if (
      suppliedBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(suppliedBuffer, expectedBuffer)
    ) {
      return false;
    }

    const data = JSON.parse(
      Buffer.from(payload, "base64url").toString()
    );

    return data.admin === true &&
      Number.isFinite(data.expires) &&
      data.expires > Date.now();
  } catch {
    return false;
  }
}

export function safeCompare(a, b) {
  const hashA = createHmac("sha256", "admin-password-check")
    .update(String(a))
    .digest();

  const hashB = createHmac("sha256", "admin-password-check")
    .update(String(b))
    .digest();

  return timingSafeEqual(hashA, hashB);
}
