import { NextResponse } from "next/server";
import { signToken, verifyPassword, COOKIE_NAME } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const { username, password } = (await request.json()) ?? {};
    if (!username || !password) {
      return NextResponse.json({ error: "Username and password are required." }, { status: 400 });
    }

    const envUser = process.env.ADMIN_USERNAME;
    let envHash = process.env.ADMIN_PASSWORD_HASH_B64
      ? Buffer.from(process.env.ADMIN_PASSWORD_HASH_B64, "base64").toString("utf8")
      : (process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD_HASH);

    if (envHash && !envHash.startsWith("$2")) {
      try {
        const decoded = Buffer.from(envHash, "base64").toString("utf8");
        if (decoded.startsWith("$2")) {
          envHash = decoded;
        }
      } catch {}
    }

    const usernameOk = username?.trim() === envUser?.trim();

    let passwordOk = false;
    if (envHash) {
      if (password === envHash) {
        passwordOk = true;
      } else if (envHash.startsWith("$2")) {
        passwordOk = await verifyPassword(password, envHash);
      }
    }
    console.log("DEBUG usernameOk:", usernameOk, "passwordOk:", passwordOk);

    if (!usernameOk || !passwordOk) {
      return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
    }

    const token = await signToken({ username, role: "admin" });
    const response = NextResponse.json({ success: true });
    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    console.error("[POST /api/admin/login]", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
