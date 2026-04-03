"use client";

import { PlusCircle, Pencil, Trash2, Pin, PinOff } from "lucide-react";
import { motion } from "framer-motion";

const ACTION_CONFIG = {
  created:  { icon: PlusCircle, color: "text-green-400",  bg: "bg-green-500/10",  label: "Created" },
  updated:  { icon: Pencil,     color: "text-blue-400",   bg: "bg-blue-500/10",   label: "Updated" },
  deleted:  { icon: Trash2,     color: "text-red-400",    bg: "bg-red-500/10",    label: "Deleted" },
  pinned:   { icon: Pin,        color: "text-purple-400", bg: "bg-purple-500/10", label: "Pinned"  },
  unpinned: { icon: PinOff,     color: "text-gray-400",   bg: "bg-gray-500/10",   label: "Unpinned"},
};

function timeAgo(date) {
  const diff = (Date.now() - new Date(date)) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function ActivityLog({ logs, loading }) {
  return (
    <div className="bg-gray-950 border border-gray-800 rounded-2xl p-4 sm:p-5 flex flex-col h-[220px]">
      <h3 className="text-white font-semibold text-sm mb-3 shrink-0">Recent Activity</h3>
      <div className="overflow-y-auto flex-1 pr-1 scrollbar-thin">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 animate-pulse">
                <div className="w-6 h-6 bg-gray-800 rounded-lg shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 bg-gray-800 rounded w-3/4" />
                  <div className="h-2.5 bg-gray-800 rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : logs.length === 0 ? (
          <p className="text-gray-600 text-sm text-center py-6">No activity today</p>
        ) : (
          <div className="space-y-2.5">
            {logs.map((log, i) => {
              const cfg = ACTION_CONFIG[log.action] || ACTION_CONFIG.updated;
              const Icon = cfg.icon;
              return (
                <motion.div
                  key={log._id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="flex items-start gap-3"
                >
                  <div className={"p-1.5 rounded-lg " + cfg.bg + " shrink-0 mt-0.5"}>
                    <Icon className={cfg.color} size={12} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-gray-300 text-xs leading-snug">
                      <span className={"font-medium " + cfg.color}>{cfg.label}</span>
                      {" "}<span className="text-white">&ldquo;{log.title}&rdquo;</span>
                    </p>
                    <p className="text-gray-600 text-xs mt-0.5" suppressHydrationWarning>{timeAgo(log.createdAt)}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
