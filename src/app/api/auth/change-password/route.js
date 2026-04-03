import bcrypt from "bcryptjs";
import { connectDB } from "../../../../lib/mongodb";
import Admin from "../../../../models/Admin";
import { getAuthUser } from "../../../../lib/jwt";

export async function POST(req) {
  const user = getAuthUser(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();
    const { currentPassword, newPassword } = await req.json();

    if (!currentPassword?.trim() || !newPassword?.trim()) {
      return Response.json({ error: "Both fields are required" }, { status: 400 });
    }
    if (newPassword.length < 6) {
      return Response.json({ error: "New password must be at least 6 characters" }, { status: 400 });
    }

    const admin = await Admin.findById(user.id);
    if (!admin) return Response.json({ error: "Admin not found" }, { status: 404 });

    const valid = await bcrypt.compare(currentPassword, admin.password);
    if (!valid) return Response.json({ error: "Current password is incorrect" }, { status: 401 });

    admin.password = await bcrypt.hash(newPassword, 12);
    await admin.save();

    return Response.json({ message: "Password changed successfully" });
  } catch {
    return Response.json({ error: "Failed to change password" }, { status: 500 });
  }
}
