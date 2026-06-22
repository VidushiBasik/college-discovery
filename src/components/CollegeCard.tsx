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

const streamColors: Record<string, string> = {
  Engineering: "#1e3a2f",
  Commerce: "#2d1f3d",
  Arts: "#3d2a1a",
  Medical: "#3d1a1a",
};

export default function CollegeCard({ college }: { college: College }) {
  return (
    <Link
      href={`/colleges/${college.id}`}
      className="block rounded-2xl p-6 transition-all hover:shadow-md"
      style={{ backgroundColor: "#fff", border: "1px solid #D8CFBC" }}
    >
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold flex-shrink-0"
            style={{ backgroundColor: "#11120D", color: "#D8CFBC" }}
          >
            {college.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-lg font-bold mb-1" style={{ color: "#11120D" }}>{college.name}</h2>
            <p className="text-sm" style={{ color: "#565449" }}>📍 {college.location}, {college.state}</p>
            <div className="flex gap-2 mt-2">
              <span
                className="text-xs px-3 py-1 rounded-full font-medium"
                style={{ backgroundColor: streamColors[college.stream] || "#11120D", color: "#D8CFBC" }}
              >
                {college.stream}
              </span>
              <span
                className="text-xs px-3 py-1 rounded-full font-medium"
                style={{ backgroundColor: "#FFFBF4", border: "1px solid #D8CFBC", color: "#565449" }}
              >
                {college.type}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 px-3 py-1.5 rounded-full" style={{ backgroundColor: "#11120D" }}>
          <span className="text-sm font-bold" style={{ color: "#D8CFBC" }}>★ {college.rating}</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 pt-4" style={{ borderTop: "1px solid #F0EDE6" }}>
        {[
          { label: "Annual Fees", value: `₹${(college.fees / 100000).toFixed(1)}L` },
          { label: "Avg Package", value: `₹${(college.placements.averagePackage / 100000).toFixed(1)}L` },
          { label: "Highest Package", value: `₹${(college.placements.highestPackage / 100000).toFixed(1)}L` },
          { label: "Placement Rate", value: `${college.placements.placementRate}%` },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="text-xs mb-1" style={{ color: "#565449" }}>{stat.label}</p>
            <p className="text-sm font-bold" style={{ color: "#11120D" }}>{stat.value}</p>
          </div>
        ))}
      </div>
    </Link>
  );
}