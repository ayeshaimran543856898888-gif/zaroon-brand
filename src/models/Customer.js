import mongoose, { Schema, models } from "mongoose";

const CustomerSchema = new Schema(
  {
    firstName: { type: String, trim: true, maxlength: 80, default: "" },
    lastName: { type: String, trim: true, maxlength: 80, default: "" },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    passwordHash: { type: String, required: true, select: false },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const Customer = models.Customer ?? mongoose.model("Customer", CustomerSchema);

export default Customer;
