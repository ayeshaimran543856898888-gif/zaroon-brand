import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import Customer from "@/models/Customer";
import { requireAdmin } from "@/lib/auth";

export async function GET(req) {
  try {
    const isAdmin = await requireAdmin(req);

    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access" },
        { status: 401 }
      );
    }

    await connectDB();

    const customers = await Customer.find()
      .select("-passwordHash")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      customers,
    });
  } catch (error) {
    console.error("Get Customers Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch customers" },
      { status: 500 }
    );
  }
}

