import bcrypt from "bcryptjs";
import { connectDB } from "../../../../lib/mongodb";
import Admin from "../../../../models/Admin";
import { checkRateLimit } from "../../../../lib/rateLimit";

/**
 * POST /api/auth/forgot-password
 * Body: { username, answer, newPassword }
 * Rate limited. Verifies security answer then resets password.
 */
export async function POST(req) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return Response.json(
      { error: "Too many attempts. Try again in " + rate.retryAfter + "s." },
      { status: 429 }
    );
  }

  try {
    await connectDB();
    const { username, answer, newPassword } = await req.json();

    if (!username?.trim() || !answer?.trim() || !newPassword?.trim()) {
      return Response.json({ error: "All fields are required" }, { status: 400 });
    }
    if (newPassword.length < 6) {
      return Response.json({ error: "Password must be at least 6 characters" }, { status: 400 });
    }

    const admin = await Admin.findOne({ username: username.trim() });

    // Vague error — don't reveal if username exists or answer is wrong
    if (!admin || !admin.securityAnswerHash) {
      return Response.json({ error: "Incorrect answer. Please try again." }, { status: 401 });
    }

    const valid = await bcrypt.compare(answer.trim().toLowerCase(), admin.securityAnswerHash);
    if (!valid) {
      return Response.json({ error: "Incorrect answer. Please try again." }, { status: 401 });
    }

    admin.password = await bcrypt.hash(newPassword, 12);
    await admin.save();

    return Response.json({ message: "Password reset successfully." });
  } catch {
    return Response.json({ error: "Reset failed. Try again." }, { status: 500 });
  }
}
