import "server-only";
import { hash, verify } from "@node-rs/argon2";
import { createHash } from "crypto";

const PEPPER = process.env.PASSWORD_PEPPER ?? "";

if (!PEPPER && process.env.NODE_ENV === "production") {
  throw new Error(
    "PASSWORD_PEPPER environment variable is required in production",
  );
}

const ARGON2_OPTS = {
  memoryCost: 19456, // 19 MiB (OWASP recommended minimum)
  timeCost: 2,
  parallelism: 1,
};

/** Hash a password with argon2id + server-side pepper. */
export async function hashPassword(password: string): Promise<string> {
  return hash(PEPPER + password, ARGON2_OPTS);
}

/** Pre-computed hash used to equalize timing for unknown emails. */
const DUMMY_HASH =
  "$argon2id$v=19$m=19456,t=2,p=1$YXNkZmFzZGZhc2RmYXNkZg$OQx0Rk9cZbJbzldlL2M5bGZPRkJNTGRTSk1lZXRQb2M";

/**
 * Verify a password. Always runs a full verify (dummy hash for unknown users)
 * so response timing does not reveal whether an email exists.
 */
export async function verifyPassword(
  password: string,
  passwordHash: string | null,
): Promise<boolean> {
  try {
    return await verify(
      passwordHash ?? DUMMY_HASH,
      PEPPER + password,
    );
  } catch {
    return false;
  }
}

/** Salted hash of an IP for privacy-safe audit logging. */
export function hashIp(ip: string | null): string | null {
  if (!ip) return null;
  return createHash("sha256")
    .update(PEPPER + ip)
    .digest("hex")
    .slice(0, 32);
}
