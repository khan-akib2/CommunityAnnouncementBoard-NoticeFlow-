"use client";

import { LogOut, LayoutDashboard, KeyRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { removeToken } from "../lib/auth";
import toast from "react-hot-toast";

export default function AdminNavbar({ onNewClick, onChangePassword }) {
  const router = useRouter();

  const handleLogout = () => {
    removeToken();
    toast.success("Logged out");
    router.push("/login");
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-gray-800 bg-black/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-2.5 min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="NoticeFlow" width={34} height={34} className="shrink-0 rounded-lg" />
          <div className="flex items-center gap-2 min-w-0">
            <div className="min-w-0">
              <span className="text-white font-bold text-base sm:text-lg tracking-tight">
                NoticeFlow
              </span>
              <span className="hidden sm:block text-gray-600 text-xs leading-none mt-0.5">
                Streamline your community updates.
              </span>
            </div>
            <span className="hidden xs:flex items-center gap-1 bg-purple-500/15 border border-purple-500/30 text-purple-400 text-xs font-medium px-2 py-0.5 rounded-full shrink-0">
              <LayoutDashboard size={10} />
              Admin
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={onNewClick}
            className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-500 active:bg-purple-700 text-white text-sm font-medium px-3 py-2 sm:px-4 rounded-lg transition-colors touch-manipulation cursor-pointer">
            <span className="text-base leading-none">+</span>
            <span className="hidden sm:inline">New Announcement</span>
            <span className="sm:hidden">New</span>
          </button>
          <button onClick={onChangePassword}
            className="p-2 text-gray-400 hover:text-white bg-gray-900 hover:bg-gray-800 active:bg-gray-700 border border-gray-800 rounded-lg transition-colors touch-manipulation cursor-pointer"
            title="Change Password">
            <KeyRound size={15} />
          </button>
          <button onClick={handleLogout}
            className="flex items-center gap-1.5 text-gray-400 hover:text-white bg-gray-900 hover:bg-gray-800 active:bg-gray-700 border border-gray-800 text-sm px-3 py-2 rounded-lg transition-colors touch-manipulation cursor-pointer"
            title="Logout">
            <LogOut size={15} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
