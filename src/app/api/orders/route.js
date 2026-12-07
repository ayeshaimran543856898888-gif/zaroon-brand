import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import Order from "@/models/Order";
import { requireAdmin } from "@/lib/auth";

export async function GET(req) {
  try {
    const isAdmin = await requireAdmin(req);

    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access" },
        { status: 401 },
      );
    }

    await connectDB();

    const orders = await Order.find().sort({ createdAt: -1 }).limit(200).lean();

    return NextResponse.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("Get Orders Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch orders" },
      { status: 500 },
    );
  }
}

// POST ORDER + PAYMENT SCREENSHOT
export async function POST(req) {
  try {
    await connectDB();

    const contentType = req.headers.get("content-type") || "";
    let body;
    let screenshotData = "";

    // MULTIPART FORM (checkout with screenshot)
    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();

      const orderDataString = formData.get("orderData");
      const screenshot = formData.get("paymentScreenshot");

      if (!orderDataString) {
        return NextResponse.json(
          { success: false, message: "Order information is missing" },
          { status: 400 },
        );
      }

      body = JSON.parse(orderDataString);

      if (!screenshot || typeof screenshot === "string") {
        return NextResponse.json(
          { success: false, message: "Payment screenshot is required" },
          { status: 400 },
        );
      }

      if (screenshot.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { success: false, message: "Screenshot must be smaller than 5MB" },
          { status: 400 },
        );
      }

      if (!["image/jpeg", "image/png"].includes(screenshot.type)) {
        return NextResponse.json(
          {
            success: false,
            message: "Only JPG and PNG screenshots are allowed",
          },
          { status: 400 },
        );
      }

      const buffer = Buffer.from(await screenshot.arrayBuffer());
      screenshotData = `data:${screenshot.type};base64,${buffer.toString("base64")}`;
    } else {
      // JSON REQUEST SUPPORT
      body = await req.json();
    }

    const payment = body.payment || {};

    if (
      !payment.method ||
      !["JazzCash", "EasyPaisa"].includes(payment.method)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid payment method" },
        { status: 400 },
      );
    }

    if (!payment.transactionId?.trim()) {
      return NextResponse.json(
        { success: false, message: "Transaction ID is required" },
        { status: 400 },
      );
    }

    if (!screenshotData) {
      return NextResponse.json(
        { success: false, message: "Payment screenshot is required" },
        { status: 400 },
      );
    }

    const order = await Order.create({
      ...body,
      orderNumber: `ZRN-${Date.now()}`,
      paymentMethod: payment.method,
      transactionId: payment.transactionId,
      paymentScreenshot: screenshotData,
      paymentStatus: "Pending Verification",
      status: "Pending",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Order submitted. Payment is pending verification.",
        orderNumber: order.orderNumber,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Order API Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to place order" },
      { status: 500 },
    );
  }
}

// PATCH ORDER STATUS - ADMIN ONLY
export async function PATCH(req) {
  try {
    const isAdmin = await requireAdmin(req);

    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access" },
        { status: 401 }
      );
    }

    await connectDB();

    const { orderId, status, paymentStatus } = await req.json();

    const allowedStatuses = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    const allowedPaymentStatuses = [
      "Pending Verification",
      "Verified",
      "Rejected",
    ];

    if (!orderId) {
      return NextResponse.json(
        { success: false, message: "Order ID is required" },
        { status: 400 }
      );
    }

    const updateData = {};

    if (status !== undefined) {
      if (!allowedStatuses.includes(status)) {
        return NextResponse.json(
          { success: false, message: "Invalid order status" },
          { status: 400 }
        );
      }

      updateData.status = status;
    }

    if (paymentStatus !== undefined) {
      if (!allowedPaymentStatuses.includes(paymentStatus)) {
        return NextResponse.json(
          { success: false, message: "Invalid payment status" },
          { status: 400 }
        );
      }

      updateData.paymentStatus = paymentStatus;
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { success: false, message: "Nothing to update" },
        { status: 400 }
      );
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedOrder) {
      return NextResponse.json(
        { success: false, message: "Order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Order updated successfully",
      order: updatedOrder,
    });

  } catch (error) {
    console.error("UPDATE ORDER ERROR:", error);

    return NextResponse.json(
      { success: false, message: error.message || "Failed to update order" },
      { status: 500 }
    );
  }
}