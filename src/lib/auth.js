/**
 * src/lib/auth.js
 * JWT helpers (jose — Edge-safe) and bcrypt helpers (bcryptjs — Node only).
 *
 * Usage in Edge middleware: only import signToken / verifyToken.
 * Usage in Node API routes: also import hashPassword / verifyPassword / requireAdmin.
 */
import { SignJWT, jwtVerify } from "jose";

// ── Shared secret (TextEncoder converts string → Uint8Array for jose) ─────────
function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not set in environment.");
  return new TextEncoder().encode(secret);
}

// ── Token TTL ─────────────────────────────────────────────────────────────────
const TOKEN_TTL = "7d";
export const COOKIE_NAME = "zaroon-admin-token";
export const CUSTOMER_COOKIE_NAME = "zaroon-customer-token";

// ── Sign ──────────────────────────────────────────────────────────────────────
/**
 * Create a signed JWT containing the given payload.
 * @param {Record<string, unknown>} payload
 * @returns {Promise<string>} compact JWT string
 */
export async function signToken(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(TOKEN_TTL)
    .sign(getSecret());
}

// ── Verify ────────────────────────────────────────────────────────────────────
/**
 * Verify a JWT and return its payload, or throw if invalid / expired.
 * @param {string} token
 * @returns {Promise<import("jose").JWTPayload>}
 */
export async function verifyToken(token) {
  const { payload } = await jwtVerify(token, getSecret());
  return payload;
}

// ── requireAdmin (Node API route helper) ──────────────────────────────────────
/**
 * Checks the admin cookie on a Next.js Request object.
 * Returns true if valid, false otherwise.
 * @param {Request} request
 * @returns {Promise<boolean>}
 */
export async function requireAdmin(request) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) return false;
  try {
    const payload = await verifyToken(token);
    return payload?.role === "admin";
  } catch {
    return false;
  }
}

// ── bcrypt helpers (Node runtime only — do NOT import in Edge middleware) ──────
/**
 * Hash a plain-text password with bcrypt.
 * @param {string} password
 * @param {number} [rounds=12]
 * @returns {Promise<string>}
 */
export async function hashPassword(password, rounds = 12) {
  const bcrypt = await import("bcryptjs");
  return bcrypt.hash(password, rounds);
}

/**
 * Compare a plain-text password against a bcrypt hash.
 * @param {string} password
 * @param {string} hash
 * @returns {Promise<boolean>}
 */
export async function verifyPassword(password, hash) {
  const bcrypt = await import("bcryptjs");
  return bcrypt.compare(password, hash);
}
