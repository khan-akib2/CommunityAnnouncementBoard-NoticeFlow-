"use client";

import { Pencil, Trash2, Pin, Eye, Share2, Clock } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const CATEGORY_STYLES = {
  Urgent:  "bg-red-500/15 text-red-400 border border-red-500/30",
  Event:   "bg-blue-500/15 text-blue-400 border border-blue-500/30",
  General: "bg-purple-500/15 text-purple-400 border border-purple-500/30",
};

export default function AnnouncementCard({ item, index, onEdit, onDelete, onPin, onClick, isAdmin }) {
  const categoryStyle = CATEGORY_STYLES[item.category] || CATEGORY_STYLES.General;

  const isExpiringSoon = item.expiresAt &&
    new Date(item.expiresAt) - new Date() < 3 * 24 * 60 * 60 * 1000;

  const handleShare = (e) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({ title: item.title, text: item.description });
    } else {
      navigator.clipboard.writeText(window.location.origin);
      toast.success("Link copied!");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.04, duration: 0.22 }}
      onClick={onClick}
      className={`group relative bg-gray-900 border rounded-2xl p-5 flex flex-col gap-3 transition-all duration-200 hover:shadow-lg hover:shadow-black/40 hover:-translate-y-0.5 ${
        item.pinned ? "border-purple-500/40 hover:border-purple-500/60" : "border-gray-800 hover:border-gray-700"
      } ${onClick ? "cursor-pointer" : ""}`}
    >
      {/* Pin indicator */}
      {item.pinned && (
        <div className="absolute top-3 right-3 text-purple-400">
          <Pin size={13} fill="currentColor" />
        </div>
      )}

      {/* Top row */}
      <div className="flex items-center gap-2 flex-wrap pr-5">
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryStyle}`}>
          {item.category}
        </span>
        {isExpiringSoon && (
          <span className="flex items-center gap-1 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
            <Clock size={10} />
            Expiring soon
          </span>
        )}
      </div>

      <h2 className="text-white font-semibold text-base leading-snug">{item.title}</h2>
      <p className="text-gray-400 text-sm leading-relaxed flex-1 line-clamp-3">{item.description}</p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-800">
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-600" suppressHydrationWarning>
            {new Date(item.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </span>
          {item.views > 0 && (
            <span className="flex items-center gap-1 text-xs text-gray-600">
              <Eye size={11} />
              {item.views}
            </span>
          )}
        </div>

        <div className="flex items-center gap-0.5">
          {/* Share — always visible */}
          <button
            onClick={handleShare}
            className="p-2 sm:p-1.5 text-gray-500 hover:text-gray-300 active:text-gray-300 rounded-md transition-colors touch-manipulation cursor-pointer"
            title="Share"
          >
            <Share2 size={13} />
          </button>

          {/* Admin actions */}
          {isAdmin && (
            <div className="flex items-center gap-0.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
              <button
                onClick={(e) => { e.stopPropagation(); onPin(item); }}
                className={`p-2 sm:p-1.5 rounded-md transition-colors touch-manipulation cursor-pointer ${
                  item.pinned ? "text-purple-400 hover:bg-purple-500/10" : "text-gray-400 hover:text-purple-400 hover:bg-purple-500/10"
                }`}
                title={item.pinned ? "Unpin" : "Pin"}
              >
                <Pin size={13} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); onEdit(item); }}
                className="p-2 sm:p-1.5 text-gray-400 hover:text-white active:text-white hover:bg-gray-800 rounded-md transition-colors touch-manipulation cursor-pointer"
                title="Edit"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); onDelete(item); }}
                className="p-2 sm:p-1.5 text-gray-400 hover:text-red-400 active:text-red-400 hover:bg-red-500/10 rounded-md transition-colors touch-manipulation cursor-pointer"
                title="Delete"
              >
                <Trash2 size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
