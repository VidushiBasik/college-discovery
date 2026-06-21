"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type College = {
  id: string;
  name: string;
  location: string;
  state: string;
  fees: number;
  rating: number;
  type: string;
  stream: string;
  placements: { averagePackage: number; highestPackage: number; placementRate: number };
  courses: string[];
  overview: string;
};

export default function ComparePage() {
  const [allColleges, setAllColleges] = useState<College[]>([]);
  const [selected, setSelected] = useState<string[]>(["", ""]);
  const [colleges, setColleges] = useState<(College | null)[]>([null, null]);

  useEffect(() => {
    fetch("/api/colleges").then((r) => r.json()).then(setAllColleges);
  }, []);

  useEffect(() => {
    const fetched = selected.map((id) =>
      id ? allColleges.find((c) => c.id === id) || null : null
    );
    setColleges(fetched);
  }, [selected, allColleges]);

  const rows = [
    { label: "Location", fn: (c: College) => `${c.location}, ${c.state}` },
    { label: "Type", fn: (c: College) => c.type },
    { label: "Stream", fn: (c: College) => c.stream },
    { label: "Annual Fees", fn: (c: College) => `₹${(c.fees / 100000).toFixed(1)}L` },
    { label: "Rating", fn: (c: College) => `${c.rating} / 5` },
    { label: "Avg Package", fn: (c: College) => `₹${(c.placements.averagePackage / 100000).toFixed(1)}L` },
    { label: "Highest Package", fn: (c: College) => `₹${(c.placements.highestPackage / 100000).toFixed(1)}L` },
    { label: "Placement Rate", fn: (c: College) => `${c.placements.placementRate}%` },
  ];

  return (
    <main className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight text-black">
          CollegeDiscovery
        </Link>
        <div className="flex gap-6 items-center">
          <Link href="/colleges" className="text-sm text-gray-500 hover:text-black">Explore</Link>
          <Link href="/compare" className="text-sm text-black font-medium">Compare</Link>
          <Link href="/login" className="text-sm px-4 py-2 rounded-md bg-black text-white hover:bg-gray-800">Login</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-8 py-10">
        <h1 className="text-3xl font-bold text-black mb-2">Compare Colleges</h1>
        <p className="text-gray-400 text-sm mb-8">Select two colleges to compare them side by side</p>

        {/* Selectors */}
        <div className="grid grid-cols-2 gap-6 mb-10">
          {[0, 1].map((i) => (
            <div key={i}>
              <label className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">
                College {i + 1}
              </label>
              <select
                value={selected[i]}
                onChange={(e) => {
                  const updated = [...selected];
                  updated[i] = e.target.value;
                  setSelected(updated);
                }}
                className="w-full border border-gray-200 rounded-md px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
              >
                <option value="">Select a college</option>
                {allColleges.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        {colleges[0] || colleges[1] ? (
          <div className="border border-gray-100 rounded-lg overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-100">
              <div className="p-4 text-xs text-gray-400 uppercase tracking-wider">Metric</div>
              {colleges.map((c, i) => (
                <div key={i} className="p-4 border-l border-gray-100">
                  {c ? (
                    <div>
                      <p className="font-semibold text-black text-sm">{c.name}</p>
                      <p className="text-xs text-gray-400">{c.location}</p>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-300">Not selected</p>
                  )}
                </div>
              ))}
            </div>

            {/* Rows */}
            {rows.map((row, ri) => (
              <div
                key={row.label}
                className={`grid grid-cols-3 border-b border-gray-100 ${ri % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}
              >
                <div className="p-4 text-sm text-gray-500">{row.label}</div>
                {colleges.map((c, i) => (
                  <div key={i} className="p-4 border-l border-gray-100 text-sm font-medium text-black">
                    {c ? row.fn(c) : <span className="text-gray-300">—</span>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-gray-100 rounded-lg p-16 text-center">
            <p className="text-gray-300 text-sm">Select colleges above to start comparing</p>
          </div>
        )}
      </div>
    </main>
  );
}