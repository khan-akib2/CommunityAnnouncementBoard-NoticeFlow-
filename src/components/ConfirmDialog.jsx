"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel, loading }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
          />
          <motion.div
            className="relative w-full max-w-sm bg-gray-950 border border-gray-800 rounded-2xl shadow-2xl p-5 sm:p-6 flex flex-col gap-4 mx-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.18 }}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/10 rounded-lg shrink-0">
                <AlertTriangle className="text-red-400" size={20} />
              </div>
              <h3 className="text-white font-semibold text-sm sm:text-base">{title}</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{message}</p>
            <div className="flex flex-col-reverse xs:flex-row gap-2 xs:gap-3 xs:justify-end">
              <button
                onClick={onCancel}
                className="w-full xs:w-auto px-4 py-2.5 xs:py-2 text-sm text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 active:bg-gray-700 rounded-lg transition-colors touch-manipulation cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                disabled={loading}
                className="w-full xs:w-auto px-4 py-2.5 xs:py-2 text-sm text-white bg-red-600 hover:bg-red-500 active:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors touch-manipulation cursor-pointer"
              >
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
