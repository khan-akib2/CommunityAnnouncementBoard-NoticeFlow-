"use client";

import { useState } from "react";
import { Pin } from "lucide-react";

const CATEGORIES = ["General", "Event", "Urgent"];

export default function AnnouncementForm({ initial, onSubmit, loading }) {
  const [form, setForm] = useState(() => initial || {
    title: "", description: "", category: "General", pinned: false, expiresAt: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.description.trim()) e.description = "Description is required";
    if (!form.category) e.category = "Category is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field) => (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit({ ...form, expiresAt: form.expiresAt || null });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Title */}
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">Title</label>
        <input
          type="text"
          value={form.title}
          onChange={handleChange("title")}
          placeholder="Announcement title"
          className={`w-full bg-gray-900 border ${errors.title ? "border-red-500" : "border-gray-700"} text-white placeholder-gray-500 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors`}
        />
        {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">Description</label>
        <textarea
          value={form.description}
          onChange={handleChange("description")}
          placeholder="Supports **bold**, *italic*, - lists"
          rows={4}
          className={`w-full bg-gray-900 border ${errors.description ? "border-red-500" : "border-gray-700"} text-white placeholder-gray-500 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors resize-none`}
        />
        {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
      </div>

      {/* Category + Expiry row */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">Category</label>
          <select
            value={form.category}
            onChange={handleChange("category")}
            className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors cursor-pointer"
          >
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">Expires (optional)</label>
          <input
            type="date"
            value={form.expiresAt ? form.expiresAt.split("T")[0] : ""}
            onChange={handleChange("expiresAt")}
            min={new Date().toISOString().split("T")[0]}
            className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors cursor-pointer"
          />
        </div>
      </div>

      {/* Pin toggle */}
      <label className="flex items-center gap-2.5 cursor-pointer select-none group">
        <div className={`w-9 h-5 rounded-full transition-colors relative ${form.pinned ? "bg-purple-600" : "bg-gray-700"}`}>
          <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.pinned ? "translate-x-4" : "translate-x-0.5"}`} />
          <input type="checkbox" checked={form.pinned} onChange={handleChange("pinned")} className="sr-only" />
        </div>
        <span className="flex items-center gap-1.5 text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
          <Pin size={13} />
          Pin to top
        </span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="mt-1 w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors text-sm cursor-pointer"
      >
        {loading ? "Saving..." : initial ? "Save Changes" : "Create Announcement"}
      </button>
    </form>
  );
}
