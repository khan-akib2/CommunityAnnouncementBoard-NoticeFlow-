import { connectDB } from "../../../../lib/mongodb";
import Announcement from "../../../../models/Announcement";
import ActivityLog from "../../../../models/ActivityLog";
import { getAuthUser } from "../../../../lib/jwt";

// Public — increment view count
export async function GET(req, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const item = await Announcement.findByIdAndUpdate(
      id, { $inc: { views: 1 } }, { new: true }
    );
    if (!item) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json(item);
  } catch {
    return Response.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

// Protected — update
export async function PUT(req, { params }) {
  const user = getAuthUser(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();
    const { id } = await params;
    const { title, description, category, pinned, expiresAt } = await req.json();

    if (!title?.trim() || !description?.trim() || !category?.trim()) {
      return Response.json({ error: "All fields are required" }, { status: 400 });
    }

    const updated = await Announcement.findByIdAndUpdate(
      id,
      { title: title.trim(), description: description.trim(), category, pinned: !!pinned, expiresAt: expiresAt || null },
      { new: true }
    );
    if (!updated) return Response.json({ error: "Not found" }, { status: 404 });

    await ActivityLog.create({ action: "updated", title: updated.title, adminUsername: user.username });

    return Response.json(updated);
  } catch {
    return Response.json({ error: "Failed to update" }, { status: 500 });
  }
}

// Protected — delete
export async function DELETE(req, { params }) {
  const user = getAuthUser(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();
    const { id } = await params;
    const deleted = await Announcement.findByIdAndDelete(id);
    if (!deleted) return Response.json({ error: "Not found" }, { status: 404 });

    await ActivityLog.create({ action: "deleted", title: deleted.title, adminUsername: user.username });

    return Response.json({ message: "Deleted successfully" });
  } catch {
    return Response.json({ error: "Failed to delete" }, { status: 500 });
  }
}

// Protected — toggle pin
export async function PATCH(req, { params }) {
  const user = getAuthUser(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();
    const { id } = await params;

    // Read current state first, then flip it atomically
    const current = await Announcement.findById(id);
    if (!current) return Response.json({ error: "Not found" }, { status: 404 });

    const updated = await Announcement.findByIdAndUpdate(
      id,
      { pinned: !current.pinned },
      { new: true }
    );

    await ActivityLog.create({
      action: updated.pinned ? "pinned" : "unpinned",
      title: updated.title,
      adminUsername: user.username,
    });

    return Response.json(updated);
  } catch {
    return Response.json({ error: "Failed to toggle pin" }, { status: 500 });
  }
}
