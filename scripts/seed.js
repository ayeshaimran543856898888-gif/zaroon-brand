/**
 * scripts/seed.js
 *
 * Seeds the MongoDB `products` collection from src/data/products.js.
 * Existing documents with the same slug are skipped (upsert by slug).
 *
 * Usage:
 *   node scripts/seed.js              — seed all products
 *   node scripts/seed.js --hash "pw"  — just print a bcrypt hash of "pw" (for ADMIN_PASSWORD_HASH)
 *   node scripts/seed.js --drop       — drop the collection first, then seed
 *
 * Requires Node 18+. Reads .env.local automatically.
 */

import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

// ── Load .env.local manually (no dotenv dependency needed) ───────────────────
const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, "../.env.local");
try {
  const envContent = readFileSync(envPath, "utf-8");
  for (const line of envContent.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (key && !(key in process.env)) process.env[key] = val;
  }
} catch {
  // .env.local missing — expect env vars to be set externally
}

// ── --hash helper ─────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const hashIdx = args.indexOf("--hash");
if (hashIdx !== -1) {
  const plaintext = args[hashIdx + 1];
  if (!plaintext) {
    console.error("Usage: node scripts/seed.js --hash <password>");
    process.exit(1);
  }
  const bcrypt = await import("bcryptjs");
  const hash = await bcrypt.hash(plaintext, 12);
  console.log("\nBcrypt hash (paste into .env.local as ADMIN_PASSWORD_HASH):\n");
  console.log(hash, "\n");
  process.exit(0);
}

// ── Imports (after env is loaded) ────────────────────────────────────────────
import mongoose from "mongoose";
import { products } from "../src/data/products.js";

// ── Inline Product schema (mirrors src/models/Product.js) ───────────────────
const ProductSchema = new mongoose.Schema(
  {
    slug:        { type: String, required: true, unique: true, index: true },
    gender:      { type: String, required: true },
    category:    { type: String, required: true },
    collection:  { type: String, required: true },
    name:        { type: String, required: true },
    description: { type: String, default: "" },
    sizes:       { type: [String], default: [] },
    price:       { type: Number, required: true },
    mrp:         { type: Number, required: true },
    image:       { type: String, required: true },
    hoverImage:  { type: String, default: null },
    active:      { type: Boolean, default: true },
  },
  { timestamps: true }
);

// ── Connect ───────────────────────────────────────────────────────────────────
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("❌  MONGODB_URI is not set. Add it to .env.local or export it.");
  process.exit(1);
}

console.log("🔗  Connecting to MongoDB…");
await mongoose.connect(MONGODB_URI, { bufferCommands: false });
console.log("✅  Connected.\n");

const Product = mongoose.models.Product ?? mongoose.model("Product", ProductSchema);

// ── Optional --drop ───────────────────────────────────────────────────────────
if (args.includes("--drop")) {
  console.log("🗑️   Dropping products collection…");
  await Product.deleteMany({});
  console.log("    Done.\n");
}

// ── Seed ──────────────────────────────────────────────────────────────────────
console.log(`📦  Seeding ${products.length} products…\n`);

let inserted = 0;
let skipped  = 0;
let errors   = 0;

for (const p of products) {
  try {
    const result = await Product.updateOne(
      { slug: p.slug },
      { $setOnInsert: { ...p } },
      { upsert: true }
    );
    if (result.upsertedCount) {
      console.log(`  ✓ Inserted: ${p.slug}`);
      inserted++;
    } else {
      console.log(`  — Skipped (exists): ${p.slug}`);
      skipped++;
    }
  } catch (err) {
    console.error(`  ✗ Error on ${p.slug}:`, err.message);
    errors++;
  }
}

console.log(`
─────────────────────────────
  Inserted : ${inserted}
  Skipped  : ${skipped}
  Errors   : ${errors}
─────────────────────────────
`);

await mongoose.disconnect();
console.log("👋  Disconnected. Seed complete.");

