
import { NextResponse } from "next/server";
import connectDb from "@/lib/db";
import Products from "@/models/Product";

export async function GET() {
  try {
    await connectDb();

    const products = await Products.find({}).lean();

    return NextResponse.json(products, {
      status: 200,
    });
  } catch (error) {
    console.error("GET /api/products error:", error);

    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
