import bcrypt from "bcryptjs";
import { connectDB } from "../../../../lib/mongodb";
import Admin from "../../../../models/Admin";

/**
 * GET /api/auth/seed
 * One-time admin creation. Safe to call — no-ops if admin already exists.
 * Credentials are set via environment or hardcoded here for initial setup.
 * Remove or protect this route after first use in production.
 */
export async function GET() {
  try {
    await connectDB();
    const existing = await Admin.findOne();
    if (existing) {
      return Response.json({ message: "Admin already exists." });
    }
    const hashed = await bcrypt.hash("ramzan@123!", 12);
    await Admin.create({ username: "KHAN", password: hashed, isSetupComplete: false });
    return Response.json({ message: "Admin created. Please log in to complete setup." });
  } catch {
    return Response.json({ error: "Seed failed" }, { status: 500 });
  }
}
