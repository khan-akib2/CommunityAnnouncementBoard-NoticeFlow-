import bcrypt from "bcryptjs";
import { connectDB } from "../../../../lib/mongodb";
import Admin from "../../../../models/Admin";
import { signToken } from "../../../../lib/jwt";
import { checkRateLimit, resetRateLimit } from "../../../../lib/rateLimit";

export async function POST(req) {
  // Rate limiting — get IP from headers
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rate = checkRateLimit(ip);

  if (!rate.allowed) {
    return Response.json(
      { error: `Too many login attempts. Try again in ${rate.retryAfter}s.` },
      { status: 429 }
    );
  }

  try {
    await connectDB();
    const { username, password } = await req.json();

    if (!username?.trim() || !password?.trim()) {
      return Response.json({ error: "Username and password are required" }, { status: 400 });
    }

    const admin = await Admin.findOne({ username: username.trim() });
    if (!admin) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Reset rate limit on successful login
    resetRateLimit(ip);

    const token = signToken({ id: admin._id.toString(), username: admin.username });
    return Response.json({ token, username: admin.username, isSetupComplete: admin.isSetupComplete });
  } catch {
    return Response.json({ error: "Login failed" }, { status: 500 });
  }
}
