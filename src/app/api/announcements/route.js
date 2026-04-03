import { connectDB } from "../../../lib/mongodb";
import Announcement from "../../../models/Announcement";
import ActivityLog from "../../../models/ActivityLog";
import { getAuthUser } from "../../../lib/jwt";

// Public — pinned first, then newest, filter expired
export async function GET() {
  try {
    await connectDB();
    const now = new Date();
    const data = await Announcement.find({
      $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }],
    }).sort({ pinned: -1, createdAt: -1 });
    return Response.json(data);
  } catch {
    return Response.json({ error: "Failed to fetch announcements" }, { status: 500 });
  }
}

// Protected
export async function POST(req) {
  const user = getAuthUser(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();
    const { title, description, category, expiresAt } = await req.json();

    if (!title?.trim() || !description?.trim() || !category?.trim()) {
      return Response.json({ error: "All fields are required" }, { status: 400 });
    }

    const newData = await Announcement.create({
      title: title.trim(),
      description: description.trim(),
      category,
      expiresAt: expiresAt || null,
    });

    await ActivityLog.create({ action: "created", title: newData.title, adminUsername: user.username });

    return Response.json(newData, { status: 201 });
  } catch {
    return Response.json({ error: "Failed to create announcement" }, { status: 500 });
  }
}
