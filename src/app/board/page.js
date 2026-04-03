"use client";

import { useEffect, useState, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";

import SkeletonCard from "../../components/SkeletonCard";
import AnnouncementCard from "../../components/AnnouncementCard";
import AnnouncementDetail from "../../components/AnnouncementDetail";

const CATEGORIES = ["All", "General", "Event", "Urgent"];

export default function BoardPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [detailItem, setDetailItem] = useState(null);

  useEffect(() => {
    fetch("/api/announcements")
      .then(r => r.json())
      .then(data => setAnnouncements(Array.isArray(data) ? data : []))
      .catch(() => toast.error("Failed to load announcements"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return announcements.filter(a => {
      const matchSearch = a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q);
      const matchCat = categoryFilter === "All" || a.category === categoryFilter;
      return matchSearch && matchCat;
    });
  }, [announcements, search, categoryFilter]);

  const handleCardClick = async (item) => {
    setDetailItem(item);
    try {
      const res = await fetch("/api/announcements/" + item._id);
      if (res.ok) {
        const updated = await res.json();
        setAnnouncements(prev => prev.map(a => a._id === updated._id ? updated : a));
        setDetailItem(updated);
      }
    } catch {}
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Minimal board navbar */}
      <nav className="sticky top-0 z-40 w-full border-b border-gray-800 bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="NoticeFlow" width={30} height={30} className="shrink-0 rounded-lg" />
            <span className="text-white font-bold text-base tracking-tight">NoticeFlow</span>
          </Link>
          <Link href="/login" className="text-xs text-gray-600 hover:text-purple-400 transition-colors">Admin</Link>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-7">
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-1">Announcements</h1>
          <p className="text-gray-500 text-sm">Stay up to date with the latest community updates.</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search announcements..."
              className="w-full bg-gray-900 border border-gray-800 text-white placeholder-gray-500 rounded-lg pl-9 pr-4 py-3 sm:py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors" />
          </div>
          <div className="relative">
            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
            <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
              className="w-full sm:w-auto bg-gray-900 border border-gray-800 text-white rounded-lg pl-9 pr-8 py-3 sm:py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors appearance-none cursor-pointer">
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {!loading && (
          <p className="text-gray-500 text-sm mb-5">
            {filtered.length} {filtered.length === 1 ? "announcement" : "announcements"}
            {categoryFilter !== "All" && " in " + categoryFilter}
            {search && " matching \"" + search + "\""}
          </p>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center px-4">
            <div className="text-5xl mb-4">📭</div>
            <h3 className="text-white font-semibold text-lg mb-1">No announcements found</h3>
            <p className="text-gray-500 text-sm">
              {search || categoryFilter !== "All" ? "Try adjusting your search or filter" : "No announcements yet. Check back soon."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            <AnimatePresence>
              {filtered.map((item, index) => (
                <AnnouncementCard key={item._id} item={item} index={index}
                  onClick={() => handleCardClick(item)} isAdmin={false} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-gray-700 text-xs">NoticeFlow — Streamline your community updates.</span>
          <span className="text-gray-700 text-xs">Built by <span className="text-gray-500 font-medium">KHAN</span></span>
        </div>
      </footer>

      <AnnouncementDetail item={detailItem} onClose={() => setDetailItem(null)} />
    </div>
  );
}
