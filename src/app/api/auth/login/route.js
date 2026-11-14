import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import {
  CUSTOMER_COOKIE_NAME,
  signToken,
  verifyPassword,
} from "@/lib/auth";
import Customer from "@/models/Customer";

export const runtime = "nodejs";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required." },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    const customer = await Customer.findOne({ email }).select("+passwordHash");
    if (!customer || !(await verifyPassword(password, customer.passwordHash))) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    customer.lastLoginAt = new Date();
    await customer.save();

    const token = await signToken({ sub: customer.id, role: "customer" });
    const response = NextResponse.json({
      success: true,
      customer: {
        id: customer.id,
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
      },
    });
    response.cookies.set(CUSTOMER_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    console.error("[POST /api/auth/login]", error);
    return NextResponse.json({ error: "Unable to sign in right now." }, { status: 500 });
  }
}
