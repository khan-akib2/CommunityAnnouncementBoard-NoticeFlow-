"use client";

import { useEffect, useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, Megaphone, FileText, AlertTriangle, CalendarDays, ArrowUpDown, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import AdminNavbar from "../../components/AdminNavbar";
import AnnouncementCard from "../../components/AnnouncementCard";
import AnnouncementForm from "../../components/AnnouncementForm";
import Modal from "../../components/Modal";
import ConfirmDialog from "../../components/ConfirmDialog";
import SkeletonCard from "../../components/SkeletonCard";
import ActivityLog from "../../components/ActivityLog";
import StatsChart from "../../components/StatsChart";
import ChangePasswordModal from "../../components/ChangePasswordModal";
import { authHeaders, removeToken } from "../../lib/auth";

const CATEGORIES = ["All", "General", "Event", "Urgent"];
const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "pinned", label: "Pinned first" },
  { value: "views",  label: "Most viewed" },
];

export default function AdminPage() {
  const router = useRouter();
  const [announcements, setAnnouncements] = useState([]);
  const [activityLogs, setActivityLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [logsLoading, setLogsLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [changePassOpen, setChangePassOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [selected, setSelected] = useState(new Set());
  const [bulkDeleting, setBulkDeleting] = useState(false);
  const [bulkConfirmOpen, setBulkConfirmOpen] = useState(false);

  const handle401 = () => { removeToken(); router.push("/login"); };

  const fetchAnnouncements = async () => {
    try {
      const res = await fetch("/api/announcements");
      const data = await res.json();
      setAnnouncements(Array.isArray(data) ? data : []);
    } catch {
      toast.error("Failed to load announcements");
    } finally {
      setLoading(false);
    }
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch("/api/activity", { headers: authHeaders() });
      if (res.ok) setActivityLogs(await res.json());
    } catch {}
    finally { setLogsLoading(false); }
  };

  useEffect(() => { fetchAnnouncements(); fetchLogs(); }, []);

  const stats = useMemo(() => ({
    total:   announcements.length,
    general: announcements.filter(a => a.category === "General").length,
    events:  announcements.filter(a => a.category === "Event").length,
    urgent:  announcements.filter(a => a.category === "Urgent").length,
  }), [announcements]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    let list = announcements.filter(a => {
      const matchSearch = a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q);
      const matchCat = categoryFilter === "All" || a.category === categoryFilter;
      return matchSearch && matchCat;
    });
    if (sortBy === "oldest") list = [...list].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    if (sortBy === "newest") list = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (sortBy === "pinned") list = [...list].sort((a, b) => b.pinned - a.pinned);
    if (sortBy === "views")  list = [...list].sort((a, b) => (b.views || 0) - (a.views || 0));
    return list;
  }, [announcements, search, categoryFilter, sortBy]);

  const handleCreate = async (form) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.status === 401) { handle401(); return; }
      if (!res.ok) throw new Error(data.error);
      setAnnouncements(prev => [data, ...prev]);
      setCreateOpen(false);
      toast.success("Announcement created");
      fetchLogs();
    } catch (err) {
      toast.error(err.message || "Failed to create");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = async (form) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/announcements/" + editTarget._id, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.status === 401) { handle401(); return; }
      if (!res.ok) throw new Error(data.error);
      setAnnouncements(prev => prev.map(a => a._id === data._id ? data : a));
      setEditTarget(null);
      toast.success("Announcement updated");
      fetchLogs();
    } catch (err) {
      toast.error(err.message || "Failed to update");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch("/api/announcements/" + deleteTarget._id, {
        method: "DELETE", headers: authHeaders(),
      });
      const data = await res.json();
      if (res.status === 401) { handle401(); return; }
      if (!res.ok) throw new Error(data.error);
      setAnnouncements(prev => prev.filter(a => a._id !== deleteTarget._id));
      setDeleteTarget(null);
      toast.success("Announcement deleted");
      fetchLogs();
    } catch (err) {
      toast.error(err.message || "Failed to delete");
    } finally {
      setDeleting(false);
    }
  };

  const handlePin = async (item) => {
    try {
      const res = await fetch("/api/announcements/" + item._id, {
        method: "PATCH", headers: authHeaders(),
      });
      const data = await res.json();
      if (res.status === 401) { handle401(); return; }
      if (!res.ok) throw new Error(data.error);
      setAnnouncements(prev => prev.map(a => a._id === data._id ? data : a));
      // data.pinned is the NEW state returned from the server
      toast.success(data.pinned === true ? "Announcement pinned" : "Announcement unpinned");
      fetchLogs();
    } catch (err) {
      toast.error(err.message || "Failed to pin");
    }
  };

  const handleBulkDelete = async () => {
    setBulkDeleting(true);
    try {
      await Promise.all([...selected].map(id =>
        fetch("/api/announcements/" + id, { method: "DELETE", headers: authHeaders() })
      ));
      setAnnouncements(prev => prev.filter(a => !selected.has(a._id)));
      toast.success("Deleted " + selected.size + " announcement" + (selected.size > 1 ? "s" : ""));
      setSelected(new Set());
      setBulkConfirmOpen(false);
      fetchLogs();
    } catch {
      toast.error("Bulk delete failed");
    } finally {
      setBulkDeleting(false);
    }
  };

  const toggleSelect = (id) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selected.size === filtered.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filtered.map(a => a._id)));
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <AdminNavbar onNewClick={() => setCreateOpen(true)} onChangePassword={() => setChangePassOpen(true)} />

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 mb-5 sm:mb-6">
          {[
            { label: "Total",   value: stats.total,   icon: Megaphone,     color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
            { label: "General", value: stats.general, icon: FileText,      color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
            { label: "Events",  value: stats.events,  icon: CalendarDays,  color: "text-blue-400",   bg: "bg-blue-500/10 border-blue-500/20"     },
            { label: "Urgent",  value: stats.urgent,  icon: AlertTriangle, color: "text-red-400",    bg: "bg-red-500/10 border-red-500/20"       },
          ].map(({ label, value, icon: Icon, color, bg }) => (
            <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              className="bg-gray-950 border border-gray-800 rounded-xl p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3">
              <div className={"p-1.5 sm:p-2 rounded-lg border " + bg + " shrink-0"}>
                <Icon className={color} size={14} />
              </div>
              <div className="min-w-0">
                <p className="text-gray-500 text-xs">{label}</p>
                <p className="text-white font-bold text-lg sm:text-xl leading-tight">{loading ? "—" : value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chart + Activity Log */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-5 sm:mb-6">
          <StatsChart stats={stats} />
          <ActivityLog logs={activityLogs} loading={logsLoading} />
        </div>

        {/* Search + Filter + Sort */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={15} />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search announcements..."
              className="w-full bg-gray-900 border border-gray-800 text-white placeholder-gray-500 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors" />
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1 sm:flex-none">
              <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={15} />
              <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
                className="w-full sm:w-auto bg-gray-900 border border-gray-800 text-white rounded-lg pl-9 pr-6 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors appearance-none cursor-pointer">
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="relative flex-1 sm:flex-none">
              <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={15} />
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="w-full sm:w-auto bg-gray-900 border border-gray-800 text-white rounded-lg pl-9 pr-6 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors appearance-none cursor-pointer">
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Bulk toolbar */}
        {!loading && filtered.length > 0 && (
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <input type="checkbox"
                checked={selected.size === filtered.length && filtered.length > 0}
                onChange={toggleSelectAll}
                className="w-4 h-4 rounded border-gray-600 bg-gray-800 accent-purple-500 cursor-pointer" />
              <p className="text-gray-500 text-xs sm:text-sm">
                {selected.size > 0
                  ? selected.size + " selected"
                  : filtered.length + " announcement" + (filtered.length !== 1 ? "s" : "")}
              </p>
            </div>
            {selected.size > 0 && (
              <button onClick={() => setBulkConfirmOpen(true)}
                className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 px-3 py-1.5 rounded-lg transition-colors cursor-pointer">
                <Trash2 size={13} />
                {"Delete " + selected.size}
              </button>
            )}
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <div className="text-4xl mb-3">📭</div>
            <h3 className="text-white font-semibold text-base mb-1">No announcements found</h3>
            <p className="text-gray-500 text-sm">
              {search || categoryFilter !== "All" ? "Try adjusting your search or filter" : "Create your first announcement"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            <AnimatePresence>
              {filtered.map((item, index) => (
                <div key={item._id} className="relative">
                  <div className="absolute top-3 left-3 z-10">
                    <input type="checkbox" checked={selected.has(item._id)} onChange={() => toggleSelect(item._id)}
                      className="w-4 h-4 rounded border-gray-600 bg-gray-800 accent-purple-500 cursor-pointer" />
                  </div>
                  <AnnouncementCard
                    item={item} index={index}
                    onEdit={setEditTarget} onDelete={setDeleteTarget} onPin={handlePin}
                    isAdmin
                  />
                </div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="New Announcement">
        <AnnouncementForm onSubmit={handleCreate} loading={submitting} />
      </Modal>

      <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Announcement">
        <AnnouncementForm
          key={editTarget ? editTarget._id : "edit"}
          initial={editTarget ? {
            title: editTarget.title,
            description: editTarget.description,
            category: editTarget.category,
            pinned: editTarget.pinned,
            expiresAt: editTarget.expiresAt || "",
          } : null}
          onSubmit={handleEdit}
          loading={submitting}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Announcement"
        message={"Are you sure you want to delete this announcement? This cannot be undone."}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />

      <ConfirmDialog
        isOpen={bulkConfirmOpen}
        title={"Delete " + selected.size + " Announcements"}
        message={"This will permanently delete " + selected.size + " selected announcement" + (selected.size > 1 ? "s" : "") + ". This cannot be undone."}
        onConfirm={handleBulkDelete}
        onCancel={() => setBulkConfirmOpen(false)}
        loading={bulkDeleting}
      />

      <ChangePasswordModal isOpen={changePassOpen} onClose={() => setChangePassOpen(false)} />
    </div>
  );
}
