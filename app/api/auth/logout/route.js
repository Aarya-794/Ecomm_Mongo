import { deleteCurrentSession } from "@/lib/auth";

export async function POST() {
  try {
    await deleteCurrentSession();
    return Response.json({ signedOut: true });
  } catch (error) {
    console.error("POST /api/auth/logout error:", error);
    return Response.json({ error: "Unable to sign out." }, { status: 500 });
  }
}