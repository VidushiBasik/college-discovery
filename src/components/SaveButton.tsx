"use client";

import { useState, useEffect } from "react";

export default function SaveButton({ collegeId }: { collegeId: string }) {
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<{ id: string } | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  async function handleSave() {
    if (!user) {
      window.location.href = "/login";
      return;
    }

    setLoading(true);
    const method = saved ? "DELETE" : "POST";

    await fetch("/api/saved", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, collegeId }),
    });

    setSaved(!saved);
    setLoading(false);
  }

  return (
    <button
      onClick={handleSave}
      disabled={loading}
      className="px-4 py-2 rounded-full text-sm font-medium transition-all"
      style={{
        backgroundColor: saved ? "#D8CFBC" : "transparent",
        border: "1px solid #D8CFBC",
        color: saved ? "#11120D" : "#D8CFBC",
      }}
    >
      {loading ? "..." : saved ? "✓ Saved" : "Save College"}
    </button>
  );
}