/**
 * src/models/Counter.js
 * Auto-incrementing counter — used to generate friendly order numbers like ZRN-100001.
 *
 * Usage:
 *   import Counter from "@/models/Counter";
 *   const next = await Counter.nextSeq("orderNumber"); // → 1, 2, 3 …
 */
import mongoose, { Schema, models } from "mongoose";

const CounterSchema = new Schema({
  _id: { type: String, required: true },   // counter name, e.g. "orderNumber"
  seq:  { type: Number, default: 0 },
});

/**
 * Atomically increment the counter `name` and return the new value.
 * Creates the counter document on first call (upsert: true).
 *
 * @param {string} name  Name of the counter (the document's _id)
 * @returns {Promise<number>}
 */
CounterSchema.statics.nextSeq = async function (name) {
  const doc = await this.findByIdAndUpdate(
    name,
    { $inc: { seq: 1 } },
    { upsert: true, new: true }
  );
  return doc.seq;
};

// Avoid OverwriteModelError during Next.js hot-reloads
const Counter = models.Counter ?? mongoose.model("Counter", CounterSchema);
export default Counter;

