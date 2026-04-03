"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        style: { background: "#111", color: "#fff", border: "1px solid #333", fontSize: "14px" },
        success: { iconTheme: { primary: "#a855f7", secondary: "#fff" } },
      }}
    />
  );
}
