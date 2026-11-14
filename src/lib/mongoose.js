/**
 * src/lib/mongoose.js
 * Singleton Mongoose connection — caches across Next.js hot-reloads in dev
 * and across requests in production.
 */
import mongoose from "mongoose";

const URI = process.env.MONGODB_URI;

if (!URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable in .env.local"
  );
}

/**
 * Global cache so we don't create a new connection on every hot-reload.
 * In production each serverless invocation is isolated anyway, but the
 * pattern still avoids exhausting connection pools during development.
 */
let cached = global._mongoose;

if (!cached) {
  cached = global._mongoose = { conn: null, promise: null };
}

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(URI, {
        bufferCommands: false,
      })
      .then((m) => m);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

