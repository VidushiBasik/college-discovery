"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
    <main style={{ backgroundColor: "#FFFBF4", minHeight: "100vh" }}>
      <Navbar active="compare" />

      <div className="max-w-5xl mx-auto px-8 py-10">
        <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#565449" }}>Compare</p>
        <h1 className="text-4xl font-bold mb-2" style={{ color: "#11120D" }}>Compare