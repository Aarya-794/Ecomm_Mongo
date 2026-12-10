import bcrypt from "bcryptjs";
import connectDb from "@/lib/db";
import { createUserSession } from "@/lib/auth";
import User from "@/models/User";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!email || !password) {
    return Response.json({ error: "Enter your email and password." }, { status: 400 });
  }

  try {
    await connectDb();
    const user = await User.findOne({ email }).select("+passwordHash");
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return Response.json({ error: "Invalid email or password." }, { status: 401 });
    }

    await createUserSession(user._id);
    return Response.json({
      user: { id: String(user._id), name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("POST /api/auth/login error:", error);
    return Response.json({ error: "Unable to sign in." }, { status: 500 });
  }
}