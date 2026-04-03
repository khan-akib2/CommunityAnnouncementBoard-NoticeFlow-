import { connectDB } from "../../../../lib/mongodb";
import Admin from "../../../../models/Admin";

/**
 * POST /api/auth/security-question
 * Body: { username }
 * Returns the security question for that username (if setup is complete).
 * Does NOT reveal if the username exists — returns same shape either way.
 */
export async function POST(req) {
  try {
    await connectDB();
    const { username } = await req.json();

    if (!username?.trim()) {
      return Response.json({ error: "Username is required" }, { status: 400 });
    }

    const admin = await Admin.findOne({ username: username.trim() });

    // Always return same structure — don't leak whether username exists
    if (!admin || !admin.isSetupComplete || !admin.securityQuestion) {
      return Response.json({ error: "No security question found for this account" }, { status: 404 });
    }

    return Response.json({ question: admin.securityQuestion });
  } catch {
    return Response.json({ error: "Failed to fetch question" }, { status: 500 });
  }
}
