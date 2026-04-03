"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-gray-800 bg-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="NoticeFlow" width={36} height={36} className="shrink-0 rounded-lg" />
          <div className="min-w-0">
            <span className="text-white font-bold text-base sm:text-lg tracking-tight">NoticeFlow</span>
            <span className="hidden sm:block text-gray-600 text-xs leading-none mt-0.5">Streamline your community updates.</span>
          </div>
        </div>
        <Link href="/login" className="text-xs text-gray-600 hover:text-purple-400 transition-colors">Admin</Link>
      </div>
    </nav>
  );
}
