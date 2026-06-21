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
};

export default function CollegesPage() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [search, setSearch] = useState("");
  const [stream, setStream] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (stream) params.set("stream", stream);
    if (type) params.set("type", type);

    setLoading(true);
    fetch(`/api/colleges?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        setColleges(data);
        setLoading(false);
      });
  }, [search, stream, type]);

  return (
    <main className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100 px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight text-black">
          CollegeDiscovery
        </Link>
        <div className="flex gap-6 items-center">
          <Link href="/colleges" className="text-sm text-black font-medium">Explore</Link>
          <Link href="/compare" className="text-sm text-gray-500 hover:text-black">Compare</Link>
          <Link href="/login" className="text-sm px-4 py-2 rounded-md bg-black text-white hover:bg-gray-800">Login</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-8 py-10">
        <h1 className="text-3xl font-bold text-black mb-2">Explore Colleges</h1>
        <p className="text-gray-400 text-sm mb-8">Browse and filter from our college database</p>

        {/* Filters */}
        <div className="flex gap-3 mb-8 flex-wrap">
          <input
            type="text"
            placeholder="Search colleges..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-200 rounded-md px-4 py-2 text-sm w-64 focus:outline-none focus:border-gray-400"
          />
          <select
            value={stream}
            onChange={(e) => setStream(e.target.value)}
            className="border border-gray-200 rounded-md px-4 py-2 text-sm text-gray-600 focus:outline-none focus:border-gray-400"
          >
            <option value="">All Streams</option>
            <option value="Engineering">Engineering</option>
            <option value="Medical">Medical</option>
            <option value="Arts">Arts</option>
            <option value="Commerce">Commerce</option>
          </select>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border border-gray-200 rounded-md px-4 py-2 text-sm text-gray-600 focus:outline-none focus:border-gray-400"
          >
            <option value="">Public & Private</option>
            <option value="Public">Public</option>
            <option value="Private">Private</option>
          </select>
        </div>

        {/* College Cards */}
        {loading ? (
          <div className="text-center py-20 text-gray-400 text-sm">Loading colleges...</div>
        ) : colleges.length === 0 ? (
          <div className="text-center py-20 text-gray-400 text-sm">No colleges found.</div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {colleges.map((college) => (
              <Link
                key={college.id}
                href={`/colleges/${college.id}`}
                className="block border border-gray-100 rounded-lg p-6 hover:border-gray-300 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-black mb-1">{college.name}</h2>
                    <p className="text-sm text-gray-400">{college.location}, {college.state}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-full">
                    <span className="text-sm font-semibold text-black">{college.rating}</span>
                    <span className="text-xs text-gray-400">/ 5</span>
                  </div>
                </div>

                <div className="mt-4 flex gap-6">
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">Annual Fees</p>
                    <p className="text-sm font-medium text-black">₹{(college.fees / 100000).toFixed(1)}L</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">Avg Package</p>
                    <p className="text-sm font-medium text-black">₹{(college.placements.averagePackage / 100000).toFixed(1)}L</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">Placement Rate</p>
                    <p className="text-sm font-medium text-black">{college.placements.placementRate}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">Stream</p>
                    <p className="text-sm font-medium text-black">{college.stream}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">Type</p>
                    <p className="text-sm font-medium text-black">{college.type}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}