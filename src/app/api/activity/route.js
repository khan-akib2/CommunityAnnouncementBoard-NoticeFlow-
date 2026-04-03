import { connectDB } from "../../../lib/mongodb";
import ActivityLog from "../../../models/ActivityLog";
import { getAuthUser } from "../../../lib/jwt";

export async function GET(req) {
  const user = getAuthUser(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();
    // Only return activity from the last 24 hours
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const logs = await ActivityLog.find({ createdAt: { $gte: since } })
      .sort({ createdAt: -1 })
      .limit(20);
    return Response.json(logs);
  } catch {
    return Response.json({ error: "Failed to fetch activity" }, { status: 500 });
  }
}
