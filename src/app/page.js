"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Megaphone, ShieldCheck, Zap, Search,
  LogIn, PlusCircle, Users, ArrowRight,
  Code2, Database, Lock
} from "lucide-react";

// ─── Fade-up animation helper ─────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

// ─── Feature cards data ───────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: Megaphone,
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
    title: "Real-Time Announcements",
    desc: "Post updates instantly and let your community see them the moment they go live.",
  },
  {
    icon: ShieldCheck,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    title: "Secure Admin Dashboard",
    desc: "JWT-protected admin panel with full CRUD control over every announcement.",
  },
  {
    icon: Zap,
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
    title: "Fast & Responsive UI",
    desc: "Built with Next.js and Tailwind CSS for a smooth experience on any device.",
  },
  {
    icon: Search,
    color: "text-green-400",
    bg: "bg-green-500/10 border-green-500/20",
    title: "Smart Search & Filters",
    desc: "Find any announcement instantly with real-time search and category filtering.",
  },
];

// ─── Steps data ───────────────────────────────────────────────────────────────
const STEPS = [
  { icon: LogIn,       num: "01", title: "Admin Logs In",           desc: "Secure login with JWT authentication protects the dashboard." },
  { icon: PlusCircle,  num: "02", title: "Creates Announcements",   desc: "Post, edit, pin, and categorize updates in seconds." },
  { icon: Users,       num: "03", title: "Users View Instantly",    desc: "The public board updates in real-time — no refresh needed." },
];

// ─── Tech stack ───────────────────────────────────────────────────────────────
const STACK = [
  { icon: Code2,    label: "Next.js 16" },
  { icon: Database, label: "MongoDB" },
  { icon: Lock,     label: "JWT Auth" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">

      {/* ── Navbar ─────────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-40 w-full border-b border-gray-800/60 bg-black/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="NoticeFlow" width={34} height={34} className="rounded-lg" />
            <span className="text-white font-bold text-lg tracking-tight">NoticeFlow</span>
          </Link>
          <div className="flex items-center gap-3 sm:gap-5">
            <Link href="/board" className="text-sm text-gray-400 hover:text-white transition-colors hidden sm:block">
              Board
            </Link>
            <Link href="/login"
              className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              Admin Login
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">

        {/* ── Hero ───────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-purple-600/10 rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32 text-center">
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" />
                Community Announcement Platform
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.08)}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mb-5">
              Stay Updated.
              <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-purple-600">
                Stay Connected.
              </span>
            </motion.h1>

            <motion.p {...fadeUp(0.15)}
              className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              NoticeFlow helps communities share important updates in real-time.
              Simple for admins, clear for everyone.
            </motion.p>

            <motion.div {...fadeUp(0.22)} className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/board"
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors text-sm sm:text-base">
                View Announcements
                <ArrowRight size={16} />
              </Link>
              <Link href="/login"
                className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 border border-gray-800 text-gray-300 hover:text-white font-medium px-7 py-3.5 rounded-xl transition-colors text-sm sm:text-base">
                Admin Login
              </Link>
            </motion.div>

            {/* Hero visual */}
            <motion.div {...fadeUp(0.3)} className="mt-16 sm:mt-20 relative">
              <div className="bg-gray-950 border border-gray-800 rounded-2xl p-4 sm:p-6 max-w-3xl mx-auto shadow-2xl shadow-purple-500/5">
                {/* Mock browser bar */}
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-800">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <div className="flex-1 bg-gray-900 rounded-md h-6 mx-2" />
                </div>
                {/* Mock cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { cat: "Urgent", catColor: "text-red-400 bg-red-500/10 border-red-500/20", title: "System Maintenance", desc: "Scheduled downtime on Friday 10PM–2AM." },
                    { cat: "Event",  catColor: "text-blue-400 bg-blue-500/10 border-blue-500/20", title: "Community Meetup", desc: "Join us this Saturday at the town hall." },
                    { cat: "General",catColor: "text-purple-400 bg-purple-500/10 border-purple-500/20", title: "New Guidelines", desc: "Updated community rules are now live." },
                  ].map((card, i) => (
                    <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-3.5 text-left">
                      <span className={"text-xs font-medium px-2 py-0.5 rounded-full border " + card.catColor}>{card.cat}</span>
                      <p className="text-white text-sm font-semibold mt-2 mb-1">{card.title}</p>
                      <p className="text-gray-500 text-xs leading-relaxed">{card.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Features ───────────────────────────────────────────────────────── */}
        <section className="py-20 sm:py-24 border-t border-gray-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp(0)} className="text-center mb-14">
              <p className="text-purple-400 text-sm font-medium mb-2">Features</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Everything you need</h2>
              <p className="text-gray-500 mt-3 max-w-xl mx-auto">A complete announcement system built for real communities.</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {FEATURES.map(({ icon: Icon, color, bg, title, desc }, i) => (
                <motion.div key={title} {...fadeUp(i * 0.08)}
                  className="bg-gray-950 border border-gray-800 hover:border-gray-700 rounded-2xl p-5 flex flex-col gap-3 transition-colors">
                  <div className={"w-10 h-10 rounded-xl border flex items-center justify-center " + bg}>
                    <Icon className={color} size={18} />
                  </div>
                  <h3 className="text-white font-semibold text-sm">{title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How It Works ───────────────────────────────────────────────────── */}
        <section className="py-20 sm:py-24 border-t border-gray-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp(0)} className="text-center mb-14">
              <p className="text-purple-400 text-sm font-medium mb-2">How It Works</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Simple by design</h2>
              <p className="text-gray-500 mt-3 max-w-xl mx-auto">Three steps from login to live announcement.</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 relative">
              {/* Connector line (desktop) */}
              <div className="hidden sm:block absolute top-8 left-1/6 right-1/6 h-px bg-gray-800" />

              {STEPS.map(({ icon: Icon, num, title, desc }, i) => (
                <motion.div key={num} {...fadeUp(i * 0.1)} className="flex flex-col items-center text-center gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-gray-950 border border-gray-800 flex items-center justify-center">
                      <Icon className="text-purple-400" size={22} />
                    </div>
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-purple-600 rounded-full text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── About ──────────────────────────────────────────────────────────── */}
        <section className="py-20 sm:py-24 border-t border-gray-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 sm:p-12 grid grid-cols-1 sm:grid-cols-2 gap-10 items-center">
              <motion.div {...fadeUp(0)}>
                <p className="text-purple-400 text-sm font-medium mb-3">About the Project</p>
                <h2 className="text-3xl font-bold text-white tracking-tight mb-4">Built for the real world</h2>
                <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                  NoticeFlow is a full-stack web application designed to solve a real problem — keeping communities informed.
                  It features a secure admin system, real-time public board, and a clean interface that works on every device.
                </p>
              </motion.div>

              <motion.div {...fadeUp(0.1)} className="flex flex-col gap-3">
                {STACK.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 bg-gray-900 border border-gray-800 rounded-xl px-4 py-3">
                    <Icon className="text-purple-400 shrink-0" size={16} />
                    <span className="text-gray-300 text-sm font-medium">{label}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3 bg-gray-900 border border-gray-800 rounded-xl px-4 py-3">
                  <Zap className="text-purple-400 shrink-0" size={16} />
                  <span className="text-gray-300 text-sm font-medium">Tailwind CSS + Framer Motion</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── CTA ────────────────────────────────────────────────────────────── */}
        <section className="py-20 sm:py-24 border-t border-gray-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div {...fadeUp(0)}>
              <div className="inline-flex p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl mb-6">
                <Megaphone className="text-purple-400" size={28} />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
                Ready to get started?
              </h2>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                View the live announcement board or log in to manage your community updates.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/board"
                  className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors">
                  View Board <ArrowRight size={16} />
                </Link>
                <Link href="/login"
                  className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 border border-gray-800 text-gray-300 hover:text-white font-medium px-8 py-3.5 rounded-xl transition-colors">
                  Admin Login
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </main>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="NoticeFlow" width={26} height={26} className="rounded-md" />
            <div>
              <span className="text-white font-bold text-sm">NoticeFlow</span>
              <span className="text-gray-700 text-xs ml-2 hidden sm:inline">Streamline your community updates.</span>
            </div>
          </div>
          <div className="flex items-center gap-5 text-xs text-gray-600">
            <Link href="/board" className="hover:text-gray-400 transition-colors">Board</Link>
            <Link href="/login" className="hover:text-gray-400 transition-colors">Admin</Link>
            <span>Built by <span className="text-gray-400 font-medium">KHAN</span></span>
          </div>
        </div>
      </footer>

    </div>
  );
}
