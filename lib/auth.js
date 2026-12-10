import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import connectDb from "@/lib/db";
import UserSession from "@/models/UserSession";

export const AUTH_COOKIE_NAME = "aangan_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

function hashToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createUserSession(userId) {
  await connectDb();
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DURATION_SECONDS * 1000);

  await UserSession.create({
    user: userId,
    tokenHash: hashToken(token),
    expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;

  await connectDb();
  const session = await UserSession.findOne({ tokenHash: hashToken(token) })
    .populate("user", "name email")
    .lean();

  if (!session || session.expiresAt <= new Date() || !session.user) {
    if (session) {
      await UserSession.deleteOne({ _id: session._id });
    }
    cookieStore.delete(AUTH_COOKIE_NAME);
    return null;
  }

  return {
    id: String(session.user._id),
    name: session.user.name,
    email: session.user.email,
  };
}

export async function deleteCurrentSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (token) {
    await connectDb();
    await UserSession.deleteOne({ tokenHash: hashToken(token) });
  }

  cookieStore.delete(AUTH_COOKIE_NAME);
}