import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: "#11120D", borderTop: "1px solid #565449" }}
      className="px-8 py-10 mt-10"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <span className="font-bold" style={{ color: "#FFFBF4" }}>CollegeDiscovery</span>
        <div className="flex gap-8">
          <Link href="/colleges" className="text-sm" style={{ color: "#D8CFBC" }}>Explore</Link>
          <Link href="/compare" className="text-sm" style={{ color: "#D8CFBC" }}>Compare</Link>
          <Link href="/login" className="text-sm" style={{ color: "#D8CFBC" }}>Login</Link>
        </div>
        <p className="text-sm" style={{ color: "#D8CFBC" }}>© 2024 CollegeDiscovery</p>
      </div>
    </footer>
  );
}