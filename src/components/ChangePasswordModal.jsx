"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Modal from "./Modal";
import toast from "react-hot-toast";
import { authHeaders } from "../lib/auth";

export default function ChangePasswordModal({ isOpen, onClose }) {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirm: "" });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.currentPassword) e.currentPassword = "Required";
    if (!form.newPassword || form.newPassword.length < 6) e.newPassword = "Min 6 characters";
    if (form.newPassword !== form.confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ currentPassword: form.currentPassword, newPassword: form.newPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success("Password changed successfully");
      setForm({ currentPassword: "", newPassword: "", confirm: "" });
      onClose();
    } catch (err) {
      toast.error(err.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  const field = (key, label, show, setShow, placeholder) => (
    <div>
      <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={form[key]}
          onChange={(e) => { setForm(p => ({ ...p, [key]: e.target.value })); setErrors(p => ({ ...p, [key]: "" })); }}
          placeholder={placeholder}
          className={`w-full bg-gray-900 border ${errors[key] ? "border-red-500" : "border-gray-700"} text-white placeholder-gray-600 rounded-lg px-3.5 py-2.5 pr-10 text-sm focus:outline-none focus:border-purple-500 transition-colors`}
        />
        <button type="button" onClick={() => setShow(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 cursor-pointer">
          {show ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
      {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Change Password">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {field("currentPassword", "Current Password", showCurrent, setShowCurrent, "••••••••")}
        {field("newPassword", "New Password", showNew, setShowNew, "Min 6 characters")}
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">Confirm New Password</label>
          <input
            type="password"
            value={form.confirm}
            onChange={(e) => { setForm(p => ({ ...p, confirm: e.target.value })); setErrors(p => ({ ...p, confirm: "" })); }}
            placeholder="Repeat new password"
            className={`w-full bg-gray-900 border ${errors.confirm ? "border-red-500" : "border-gray-700"} text-white placeholder-gray-600 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors`}
          />
          {errors.confirm && <p className="text-red-400 text-xs mt-1">{errors.confirm}</p>}
        </div>
        <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-lg transition-colors text-sm cursor-pointer">
          {loading ? "Saving..." : "Change Password"}
        </button>
      </form>
    </Modal>
  );
}
