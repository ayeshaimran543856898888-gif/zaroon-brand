import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { CUSTOMER_COOKIE_NAME, hashPassword, signToken } from "@/lib/auth";
import Customer from "@/models/Customer";

export const runtime = "nodejs";

function setCustomerCookie(response, token) {
  response.cookies.set(CUSTOMER_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const firstName = typeof body?.firstName === "string" ? body.firstName.trim() : "";
  const lastName = typeof body?.lastName === "string" ? body.lastName.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  if (firstName.length > 80 || lastName.length > 80) {
    return NextResponse.json({ error: "Name must be 80 characters or fewer." }, { status: 400 });
  }

  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters and no more than 72 bytes." },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    const passwordHash = await hashPassword(password);
    const customer = await Customer.create({
      firstName,
      lastName,
      email,
      passwordHash,
      lastLoginAt: new Date(),
    });

    const token = await signToken({ sub: customer.id, role: "customer" });
    const response = NextResponse.json(
      {
        success: true,
        customer: {
          id: customer.id,
          firstName: customer.firstName,
          lastName: customer.lastName,
          email: customer.email,
        },
      },
      { status: 201 }
    );
    setCustomerCookie(response, token);
    return response;
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    console.error("[POST /api/auth/register]", error);
    return NextResponse.json({ error: "Unable to create your account." }, { status: 500 });
  }
}
