"use client";

import { X, Pin, Eye, Clock, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import toast from "react-hot-toast";

const CATEGORY_STYLES = {
  Urgent:  "bg-red-500/15 text-red-400 border border-red-500/30",
  Event:   "bg-blue-500/15 text-blue-400 border border-blue-500/30",
  General: "bg-purple-500/15 text-purple-400 border border-purple-500/30",
};

export default function AnnouncementDetail({ item, onClose }) {
  if (!item) return null;
  const categoryStyle = CATEGORY_STYLES[item.category] || CATEGORY_STYLES.General;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: item.title, text: item.description });
    } else {
      navigator.clipboard.writeText(window.location.origin);
      toast.success("Link copied!");
    }
  };

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
          <motion.div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative w-full sm:max-w-xl bg-gray-950 border border-gray-800 sm:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col max-h-[90dvh]"
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1 sm:hidden">
              <div className="w-10 h-1 bg-gray-700 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between px-5 sm:px-6 py-4 border-b border-gray-800 shrink-0 gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryStyle}`}>
                  {item.category}
                </span>
                {item.pinned && (
                  <span className="flex items-center gap-1 text-xs text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-full">
                    <Pin size={10} fill="currentColor" /> Pinned
                  </span>
                )}
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-white p-1.5 rounded-md hover:bg-gray-800 transition-colors shrink-0 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="px-5 sm:px-6 py-5 overflow-y-auto overscroll-contain flex flex-col gap-4">
              <h2 className="text-white font-bold text-xl leading-snug">{item.title}</h2>

              {/* Markdown content */}
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 leading-relaxed">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {item.description}
                </ReactMarkdown>
              </div>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-gray-800 text-xs text-gray-500">
                <span suppressHydrationWarning>
                  {new Date(item.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </span>
                {item.views > 0 && (
                  <span className="flex items-center gap-1"><Eye size={12} />{item.views} views</span>
                )}
                {item.expiresAt && (
                  <span className="flex items-center gap-1 text-amber-500">
                    <Clock size={12} />
                    Expires {new Date(item.expiresAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                )}
                <button onClick={handleShare} className="flex items-center gap-1 hover:text-gray-300 transition-colors cursor-pointer ml-auto">
                  <Share2 size={12} /> Share
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
