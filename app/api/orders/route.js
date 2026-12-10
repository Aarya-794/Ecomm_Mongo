import mongoose from "mongoose";
import connectDb from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Orders from "@/models/Order";
import Products from "@/models/Product";

const customerFields = [
  "fullName",
  "email",
  "phone",
  "address",
  "city",
  "state",
  "postalCode",
];

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const customer = body?.customer;
  if (
    !customer ||
    customerFields.some(
      (field) => typeof customer[field] !== "string" || !customer[field].trim(),
    )
  ) {
    return Response.json({ error: "Complete all delivery details." }, { status: 400 });
  }

  const normalizedCustomer = Object.fromEntries(
    customerFields.map((field) => [field, customer[field].trim()]),
  );
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedCustomer.email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!/^[1-9][0-9]{5}$/.test(normalizedCustomer.postalCode)) {
    return Response.json({ error: "Enter a valid six-digit PIN code." }, { status: 400 });
  }
  if (body.paymentMethod !== "cod") {
    return Response.json({ error: "The selected payment method is unavailable." }, { status: 400 });
  }
  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 100) {
    return Response.json({ error: "Your cart is empty or invalid." }, { status: 400 });
  }

  const quantities = new Map();
  for (const item of body.items) {
    if (
      !mongoose.isValidObjectId(item?.productId) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 99
    ) {
      return Response.json({ error: "Your cart contains an invalid item." }, { status: 400 });
    }

    const productId = String(item.productId);
    const quantity = (quantities.get(productId) || 0) + item.quantity;
    if (quantity > 99) {
      return Response.json({ error: "A product quantity cannot exceed 99." }, { status: 400 });
    }
    quantities.set(productId, quantity);
  }

  try {
    const currentUser = await getCurrentUser();
    await connectDb();
    const products = await Products.find({
      _id: { $in: [...quantities.keys()] },
    }).lean();

    if (products.length !== quantities.size) {
      return Response.json({ error: "One or more products are no longer available." }, { status: 400 });
    }

    const orderItems = products.map((product) => ({
      productId: product._id,
      title: product.title || "Untitled product",
      image: product.image || "",
      unitPrice: typeof product.price === "number" ? product.price : 0,
      quantity: quantities.get(String(product._id)),
    }));
    const subtotal = orderItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );
    const deliveryFee = 0;
    const deliveryInstructions =
      typeof body.deliveryInstructions === "string"
        ? body.deliveryInstructions.trim().slice(0, 500)
        : "";
    const order = await Orders.create({
      user: currentUser?.id,
      customer: normalizedCustomer,
      deliveryInstructions,
      items: orderItems,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      paymentMethod: body.paymentMethod,
    });

    return Response.json(
      {
        order: {
          orderNumber: String(order._id),
          itemCount: orderItems.reduce((count, item) => count + item.quantity, 0),
          total: order.total,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return Response.json({ error: "Unable to place your order." }, { status: 500 });
  }
}