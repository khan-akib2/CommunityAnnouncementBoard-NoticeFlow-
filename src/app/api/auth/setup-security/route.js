import bcrypt from "bcryptjs";
import { connectDB } from "../../../../lib/mongodb";
import Admin from "../../../../models/Admin";
import { getAuthUser } from "../../../../lib/jwt";

/**
 * POST /api/auth/setup-security
 * Called after first login to set security question + answer.
 * Requires valid JWT.
 */
export async function POST(req) {
  const user = getAuthUser(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();
    const { question, answer } = await req.json();

    if (!question?.trim() || !answer?.trim()) {
      return Response.json({ error: "Question and answer are required" }, { status: 400 });
    }
    if (answer.trim().length < 3) {
      return Response.json({ error: "Answer must be at least 3 characters" }, { status: 400 });
    }

    const answerHash = await bcrypt.hash(answer.trim().toLowerCase(), 12);

    await Admin.findByIdAndUpdate(user.id, {
      securityQuestion: question.trim(),
      securityAnswerHash: answerHash,
      isSetupComplete: true,
    });

    return Response.json({ message: "Security question set successfully" });
  } catch {
    return Response.json({ error: "Setup failed" }, { status: 500 });
  }
}
