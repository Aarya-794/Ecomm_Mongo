import bcrypt from "bcryptjs";
import connectDb from "@/lib/db";
import { createUserSession } from "@/lib/auth";
import User from "@/models/User";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (name.length < 2 || name.length > 80) {
    return Response.json({ error: "Name must be between 2 and 80 characters." }, { status: 400 });
  }
  if (email.length > 254 || !emailPattern.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    return Response.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }

  try {
    await connectDb();
    if (await User.exists({ email })) {
      return Response.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, passwordHash });
    await createUserSession(user._id);

    return Response.json(
      { user: { id: String(user._id), name: user.name, email: user.email } },
      { status: 201 },
    );
  } catch (error) {
    if (error.code === 11000) {
      return Response.json({ error: "An account with this email already exists." }, { status: 409 });
    }
    console.error("POST /api/auth/signup error:", error);
    return Response.json({ error: "Unable to create your account." }, { status: 500 });
  }
}