import bcrypt from "bcryptjs";
import { connectDB } from "../../../../lib/mongodb";
import Admin from "../../../../models/Admin";


export async function POST(req) {
  try {
    await connectDB();

    
    const existing = await Admin.findOne();
    if (existing) {
      return Response.json({ error: "Admin already exists" }, { status: 403 });
    }

    const { username, password } = await req.json();
    if (!username?.trim() || !password?.trim()) {
      return Response.json({ error: "Username and password are required" }, { status: 400 });
    }
    if (password.length < 6) {
      return Response.json({ error: "Password must be at least 6 characters" }, { status: 400 });
    }

    const hashed = await bcrypt.hash(password, 12);
    const admin = await Admin.create({ username: username.trim(), password: hashed });

    return Response.json({ message: "Admin created", username: admin.username }, { status: 201 });
  } catch (err) {
    return Response.json({ error: "Registration failed" }, { status: 500 });
  }
}
