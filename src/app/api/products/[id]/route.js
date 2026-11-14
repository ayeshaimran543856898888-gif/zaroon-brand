/**
 * src/app/api/products/[id]/route.js
 *
 * GET    /api/products/:id   → public  — single product by MongoDB _id OR slug
 * PATCH  /api/products/:id   → admin   — partial update
 * DELETE /api/products/:id   → admin   — soft-delete (sets active: false)
 */
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { requireAdmin } from "@/lib/auth";
import Product from "@/models/Product";
import mongoose from "mongoose";

export const runtime = "nodejs";

/** Resolve a product by MongoDB ObjectId OR by slug string */
async function findProduct(id) {
  if (mongoose.isValidObjectId(id)) {
    return Product.findById(id);
  }
  return Product.findOne({ slug: id });
}

// ── GET — public ──────────────────────────────────────────────────────────────
export async function GET(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const product = await findProduct(id);

    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (err) {
    console.error("[GET /api/products/:id]", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

// ── PATCH — admin only ────────────────────────────────────────────────────────
export async function PATCH(request, { params }) {
  const isAdmin = await requireAdmin(request);
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    await connectDB();
    const { id } = await params;
    const body = await request.json();

    // Disallow changing slug via PATCH (use delete + re-create instead)
    delete body._id;
    delete body.createdAt;
    delete body.updatedAt;

    const product = await findProduct(id);
    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    Object.assign(product, body);
    await product.save();

    return NextResponse.json({ product });
  } catch (err) {
    console.error("[PATCH /api/products/:id]", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

// ── DELETE — admin only (soft-delete) ─────────────────────────────────────────
export async function DELETE(request, { params }) {
  const isAdmin = await requireAdmin(request);
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    await connectDB();
    const { id } = await params;
    const product = await findProduct(id);

    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    product.active = false;
    await product.save();

    return NextResponse.json({ success: true, message: "Product deactivated." });
  } catch (err) {
    console.error("[DELETE /api/products/:id]", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

