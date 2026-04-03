"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowLeft, ShieldCheck } from "lucide-react";
import { saveToken, isAdminLoggedIn, authHeaders } from "../../lib/auth";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import toast from "react-hot-toast";

const SECURITY_QUESTIONS = [
  "What was the name of your first pet?",
  "What is your mother's maiden name?",
  "What city were you born in?",
  "What was the name of your primary school?",
  "What is the name of the street you grew up on?",
  "What was your childhood nickname?",
  "What is your oldest sibling's middle name?",
];

const slide = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0 },
  exit:    { opacity: 0, x: -16 },
  transition: { duration: 0.18 },
};

// ─── Shared input styles ──────────────────────────────────────────────────────
const inputCls = (err) =>
  "w-full bg-gray-900 border " +
  (err ? "border-red-500" : "border-gray-700") +
  " text-white placeholder-gray-600 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors";

// ─── Login ────────────────────────────────────────────────────────────────────
function LoginForm({ onForgot, onSetupNeeded }) {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => { setForm(p => ({ ...p, [k]: e.target.value })); setErrors(p => ({ ...p, [k]: "" })); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.username.trim()) errs.username = "Required";
    if (!form.password.trim()) errs.password = "Required";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setErrors({ password: data.error || "Invalid credentials" }); return; }
      saveToken(data.token);
      if (!data.isSetupComplete) {
        onSetupNeeded();
      } else {
        toast.success("Welcome back, " + data.username);
        router.push("/admin");
      }
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">Username</label>
        <input type="text" value={form.username} onChange={set("username")} placeholder="admin" autoComplete="username" className={inputCls(errors.username)} />
        {errors.username && <p className="text-red-400 text-xs mt-1">{errors.username}</p>}
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">Password</label>
        <div className="relative">
          <input type={showPass ? "text" : "password"} value={form.password} onChange={set("password")} placeholder="••••••••" autoComplete="current-password" className={inputCls(errors.password) + " pr-10"} />
          <button type="button" onClick={() => setShowPass(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 cursor-pointer">
            {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
        {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
      </div>
      <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-500 active:bg-purple-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-colors text-sm cursor-pointer">
        {loading ? "Signing in..." : "Sign In"}
      </button>
      <button type="button" onClick={onForgot} className="text-xs text-gray-600 hover:text-purple-400 transition-colors text-center cursor-pointer mt-1">
        Forgot password?
      </button>
    </form>
  );
}

// ─── First-time Security Setup ────────────────────────────────────────────────
function SetupForm({ onDone }) {
  const router = useRouter();
  const [form, setForm] = useState({ question: SECURITY_QUESTIONS[0], answer: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => { setForm(p => ({ ...p, [k]: e.target.value })); setErrors(p => ({ ...p, [k]: "" })); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.answer.trim() || form.answer.trim().length < 3) errs.answer = "Answer must be at least 3 characters";
    if (form.answer.trim().toLowerCase() !== form.confirm.trim().toLowerCase()) errs.confirm = "Answers do not match";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/setup-security", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ question: form.question, answer: form.answer }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || "Setup failed"); return; }
      toast.success("Security question saved");
      router.push("/admin");
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg px-3.5 py-3">
        <p className="text-purple-300 text-xs leading-relaxed font-medium">One-time setup</p>
        <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">Set a security question so you can recover your account if you forget your password.</p>
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">Security Question</label>
        <select value={form.question} onChange={set("question")} className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors cursor-pointer">
          {SECURITY_QUESTIONS.map(q => <option key={q} value={q}>{q}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">Your Answer</label>
        <input type="text" value={form.answer} onChange={set("answer")} placeholder="Type your answer" autoComplete="off" className={inputCls(errors.answer)} />
        {errors.answer && <p className="text-red-400 text-xs mt-1">{errors.answer}</p>}
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">Confirm Answer</label>
        <input type="text" value={form.confirm} onChange={set("confirm")} placeholder="Repeat your answer" autoComplete="off" className={inputCls(errors.confirm)} />
        {errors.confirm && <p className="text-red-400 text-xs mt-1">{errors.confirm}</p>}
      </div>
      <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors text-sm cursor-pointer">
        {loading ? "Saving..." : "Save & Continue to Dashboard"}
      </button>
    </form>
  );
}

// ─── Forgot Password (3 steps) ────────────────────────────────────────────────
function ForgotForm({ onBack }) {
  const [step, setStep] = useState(1); // 1=username, 2=answer+newpass, 3=success
  const [username, setUsername] = useState("");
  const [question, setQuestion] = useState("");
  const [form, setForm] = useState({ answer: "", newPassword: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const setF = (k) => (e) => { setForm(p => ({ ...p, [k]: e.target.value })); setErrors(p => ({ ...p, [k]: "" })); };

  const handleStep1 = async (e) => {
    e.preventDefault();
    if (!username.trim()) { setErrors({ username: "Required" }); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/security-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
      const data = await res.json();
      if (!res.ok) { setErrors({ username: data.error }); return; }
      setQuestion(data.question);
      setStep(2);
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleStep2 = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.answer.trim()) errs.answer = "Required";
    if (!form.newPassword || form.newPassword.length < 6) errs.newPassword = "Min 6 characters";
    if (form.newPassword !== form.confirm) errs.confirm = "Passwords do not match";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, answer: form.answer, newPassword: form.newPassword }),
      });
      const data = await res.json();
      if (!res.ok) { setErrors({ answer: data.error }); return; }
      setStep(3);
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (step === 3) return (
    <div className="flex flex-col items-center gap-4 py-2 text-center">
      <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-2xl">
        <ShieldCheck className="text-green-400" size={26} />
      </div>
      <div>
        <p className="text-white font-semibold">Password reset successfully</p>
        <p className="text-gray-500 text-sm mt-1">You can now sign in with your new password.</p>
      </div>
      <button onClick={onBack} className="w-full bg-purple-600 hover:bg-purple-500 text-white font-medium py-2.5 rounded-lg transition-colors text-sm cursor-pointer">
        Back to Login
      </button>
    </div>
  );

  if (step === 2) return (
    <form onSubmit={handleStep2} className="flex flex-col gap-4">
      <div className="bg-gray-900 border border-gray-800 rounded-lg px-3.5 py-3">
        <p className="text-gray-500 text-xs mb-1">Security question</p>
        <p className="text-white text-sm font-medium">{question}</p>
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">Your Answer</label>
        <input type="text" value={form.answer} onChange={setF("answer")} placeholder="Type your answer" autoComplete="off" className={inputCls(errors.answer)} />
        {errors.answer && <p className="text-red-400 text-xs mt-1">{errors.answer}</p>}
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">New Password</label>
        <div className="relative">
          <input type={showPass ? "text" : "password"} value={form.newPassword} onChange={setF("newPassword")} placeholder="Min 6 characters" className={inputCls(errors.newPassword) + " pr-10"} />
          <button type="button" onClick={() => setShowPass(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 cursor-pointer">
            {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
        {errors.newPassword && <p className="text-red-400 text-xs mt-1">{errors.newPassword}</p>}
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">Confirm Password</label>
        <input type="password" value={form.confirm} onChange={setF("confirm")} placeholder="Repeat new password" className={inputCls(errors.confirm)} />
        {errors.confirm && <p className="text-red-400 text-xs mt-1">{errors.confirm}</p>}
      </div>
      <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors text-sm cursor-pointer">
        {loading ? "Resetting..." : "Reset Password"}
      </button>
    </form>
  );

  return (
    <form onSubmit={handleStep1} className="flex flex-col gap-4">
      <p className="text-gray-400 text-sm">Enter your admin username to retrieve your security question.</p>
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">Username</label>
        <input type="text" value={username} onChange={(e) => { setUsername(e.target.value); setErrors({}); }} placeholder="admin" autoComplete="username" className={inputCls(errors.username)} />
        {errors.username && <p className="text-red-400 text-xs mt-1">{errors.username}</p>}
      </div>
      <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors text-sm cursor-pointer">
        {loading ? "Looking up..." : "Continue"}
      </button>
    </form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function LoginPage() {
  const router = useRouter();
  const [view, setView] = useState("login"); // "login" | "setup" | "forgot"

  useEffect(() => {
    if (isAdminLoggedIn()) router.replace("/admin");
  }, [router]);

  const titles = { login: "Admin Login", setup: "Account Setup", forgot: "Reset Password" };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="w-full max-w-sm">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="NoticeFlow" width={72} height={72} className="rounded-2xl mb-4" />
          <h1 className="text-white text-2xl font-bold tracking-tight">NoticeFlow</h1>
          <p className="text-gray-500 text-sm mt-1">{titles[view]}</p>
        </div>

        {/* Card */}
        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6 sm:p-7">
          {(view === "forgot") && (
            <button onClick={() => setView("login")} className="flex items-center gap-1.5 text-gray-500 hover:text-gray-300 text-xs mb-4 transition-colors cursor-pointer">
              <ArrowLeft size={13} /> Back to login
            </button>
          )}

          <AnimatePresence mode="wait">
            {view === "login" && (
              <motion.div key="login" {...slide}>
                <LoginForm onForgot={() => setView("forgot")} onSetupNeeded={() => setView("setup")} />
              </motion.div>
            )}
            {view === "setup" && (
              <motion.div key="setup" {...slide}>
                <SetupForm onDone={() => router.push("/admin")} />
              </motion.div>
            )}
            {view === "forgot" && (
              <motion.div key="forgot" {...slide}>
                <ForgotForm onBack={() => setView("login")} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="text-center text-gray-700 text-xs mt-5">
          <Link href="/" className="hover:text-gray-500 transition-colors">← Back to NoticeFlow</Link>
        </p>
      </motion.div>
    </div>
  );
}
