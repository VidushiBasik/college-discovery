"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CollegeCard from "@/components/CollegeCard";
import Skeleton from "@/components/Skeleton";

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

const ITEMS_PER_PAGE = 5;

export default function CollegesPage() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [search, setSearch] = useState("");
  const [stream, setStream] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (stream) params.set("stream", stream);
    if (type) params.set("type", type);

    setLoading(true);
    setError("");
    setPage(1);

    fetch(`/api/colleges?${params.toString()}`)
      .then((r) => {
        if (!r.ok) throw new Error("Failed to fetch");
        return r.json();
      })
      .then((data) => { setColleges(data); setLoading(false); })
      .catch(() => { setError("Something went wrong. Please try again."); setLoading(false); });
  }, [search, stream, type]);

  const paginated = colleges.slice(0, page * ITEMS_PER_PAGE);
  const hasMore = paginated.length < colleges.length;

  return (
    <main style={{ backgroundColor: "#FFFBF4", minHeight: "100vh" }}>
      <Navbar active="explore" />

      {/* Header */}
      <div style={{ borderBottom: "1px solid #D8CFBC" }} className="px-8 py-12">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#565449" }}>Browse</p>
          <h1 className="text-4xl font-bold mb-2" style={{ color: "#11120D" }}>Explore Colleges</h1>
          <p className="text-sm mb-8" style={{ color: "#565449" }}>
            {loading ? "Loading..." : `${colleges.length} colleges found`}
          </p>
          <div className="flex gap-3 flex-wrap">
            <input
              type="text"
              placeholder="Search by college name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-4 py-2.5 text-sm rounded-lg w-72 focus:outline-none"
              style={{ backgroundColor: "#fff", border: "1px solid #D8CFBC", color: "#11120D" }}
            />
            <select
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="px-4 py-2.5 text-sm rounded-lg focus:outline-none"
              style={{ backgroundColor: "#fff", border: "1px solid #D8CFBC", color: "#565449" }}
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
              className="px-4 py-2.5 text-sm rounded-lg focus:outline-none"
              style={{ backgroundColor: "#fff", border: "1px solid #D8CFBC", color: "#565449" }}
            >
              <option value="">Public & Private</option>
              <option value="Public">Public only</option>
              <option value="Private">Private only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-5xl mx-auto px-8 py-10">
        {loading ? (
          <Skeleton />
        ) : error ? (
          <div className="text-center py-24">
            <p className="text-sm mb-4" style={{ color: "#565449" }}>{error}</p>
            <button
              onClick={() => setSearch("")}
              className="px-5 py-2 rounded-full text-sm font-medium"
              style={{ backgroundColor: "#11120D", color: "#FFFBF4" }}
            >
              Reset filters
            </button>
          </div>
        ) : colleges.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-sm mb-4" style={{ color: "#565449" }}>No colleges found for your search.</p>
            <button
              onClick={() => { setSearch(""); setStream(""); setType(""); }}
              className="px-5 py-2 rounded-full text-sm font-medium"
              style={{ backgroundColor: "#11120D", color: "#FFFBF4" }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4">
              {paginated.map((college) => (
                <CollegeCard key={college.id} college={college} />
              ))}
            </div>

            {hasMore && (
              <div className="text-center mt-8">
                <button
                  onClick={() => setPage(page + 1)}
                  className="px-8 py-3 rounded-full text-sm font-medium"
                  style={{ border: "1px solid #D8CFBC", color: "#11120D", backgroundColor: "#fff" }}
                >
                  Load more colleges
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <Footer />
    </main>
  );
}