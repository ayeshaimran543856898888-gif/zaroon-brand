import mongoose, { Schema, models } from "mongoose";

const OrderSchema = new Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
    },

    customer: {
      firstName: { type: String, required: true },
      lastName: { type: String, default: "" },
      email: { type: String, required: true, lowercase: true },
      phone: { type: String, required: true },
    },

    shippingAddress: {
      address: { type: String, required: true },
      city: { type: String, required: true },
      country: { type: String, default: "Pakistan" },
      postalCode: { type: String, default: "" },
    },

    items: [
      {
        productId: { type: String, default: "" },
        slug: { type: String, default: "" },
        name: { type: String, required: true },
        image: { type: String, default: "" },
        size: { type: String, default: "" },
        price: { type: Number, required: true },
        qty: { type: Number, required: true, min: 1 },
      },
    ],

    shippingMethod: { type: String, required: true },
    shippingCost: { type: Number, default: 0 },
    subtotal: { type: Number, required: true },
    total: { type: Number, required: true },

    status: {
      type: String,
      enum: [
        "Pending",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },

    paymentMethod: {
      type: String,
      default: "Cash on Delivery",
    },
  },
  { timestamps: true }
);

const Order =
  models.Order || mongoose.model("Order", OrderSchema);

export default Order;