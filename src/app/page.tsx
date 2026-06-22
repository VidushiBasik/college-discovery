import Link from "next/link";

const marqueeColleges = [
  "IIT Bombay", "IIT Delhi", "BITS Pilani", "NIT Trichy", "VIT Vellore",
  "SRCC Delhi", "Delhi University", "Manipal Institute", "IIT Madras", "IIT Kharagpur",
  "AIIMS Delhi", "NIT Warangal", "IIM Ahmedabad", "XLRI Jamshedpur", "Christ University"
];

export default function Home() {
  return (
    <main style={{ backgroundColor: "#FFFBF4", minHeight: "100vh" }}>

      {/* Navbar */}
      <nav style={{ backgroundColor: "#11120D", borderBottom: "1px solid #565449" }} className="px-8 py-5 flex items-center justify-between sticky top-0 z-50">
        <span className="text-lg font-bold tracking-tight" style={{ color: "#FFFBF4" }}>
          CollegeDiscovery
        </span>
        <div className="flex gap-8 items-center">
          <Link href="/colleges" className="text-sm" style={{ color: "#D8CFBC" }}>Explore</Link>
          <Link href="/compare" className="text-sm" style={{ color: "#D8CFBC" }}>Compare</Link>
          <Link href="/login" className="text-sm px-5 py-2 rounded-full font-medium" style={{ backgroundColor: "#D8CFBC", color: "#11120D" }}>
            Login
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-8 pt-28 pb-20">
        <p className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: "#565449" }}>
          College Discovery Platform — India
        </p>
        <h1 className="text-7xl font-bold leading-none mb-8" style={{ color: "#11120D", letterSpacing: "-2px" }}>
          Your college.<br />Your call.
        </h1>
        <p className="text-lg mb-12 max-w-xl" style={{ color: "#565449", lineHeight: "1.8" }}>
          Search, filter, and compare colleges across India. Cut through the noise and make the right decision for your future.
        </p>
        <div className="flex gap-4">
          <Link href="/colleges" className="px-7 py-3.5 rounded-full font-semibold text-sm" style={{ backgroundColor: "#11120D", color: "#FFFBF4" }}>
            Browse Colleges
          </Link>
          <Link href="/compare" className="px-7 py-3.5 rounded-full font-semibold text-sm" style={{ border: "1px solid #D8CFBC", color: "#11120D" }}>
            Compare Now
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section style={{ borderBottom: "1px solid #D8CFBC" }}>
        <div className="max-w-5xl mx-auto px-8 py-20 grid grid-cols-3 gap-8">
          {[
            { number: "500+", label: "Colleges listed", sub: "across all streams" },
            { number: "50+", label: "Cities covered", sub: "pan India" },
            { number: "10k+", label: "Students helped", sub: "and counting" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-6xl font-bold mb-2" style={{ color: "#11120D" }}>{stat.number}</div>
              <div className="font-semibold mb-1" style={{ color: "#11120D" }}>{stat.label}</div>
              <div className="text-sm" style={{ color: "#565449" }}>{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-8 py-24">
        <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "#565449" }}>How it works</p>
        <h2 className="text-4xl font-bold mb-16" style={{ color: "#11120D" }}>Three steps to your decision.</h2>
        <div className="grid grid-cols-3 gap-6">
          {[
            { step: "01", title: "Search", desc: "Filter by stream, location, fees, and ratings to find colleges that match what you need." },
            { step: "02", title: "Compare", desc: "Put colleges side by side. Fees, placements, ratings — all in one clean view." },
            { step: "03", title: "Decide", desc: "Save your shortlist, revisit anytime, and walk into your decision with full clarity." },
          ].map((item) => (
            <div key={item.step} className="p-8 rounded-2xl" style={{ backgroundColor: "#fff", border: "1px solid #D8CFBC" }}>
              <div className="text-xs font-bold tracking-widest mb-6" style={{ color: "#565449" }}>{item.step}</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: "#11120D" }}>{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#565449" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Colleges */}
      <section style={{ backgroundColor: "#11120D", borderTop: "1px solid #565449" }}>
        <div className="max-w-5xl mx-auto px-8 py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "#565449" }}>Featured</p>
              <h2 className="text-4xl font-bold" style={{ color: "#FFFBF4" }}>Top colleges this week.</h2>
            </div>
            <Link href="/colleges" className="text-sm" style={{ color: "#D8CFBC" }}>View all →</Link>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { name: "IIT Bombay", location: "Mumbai", stream: "Engineering", rating: "4.9", fees: "₹2.1L" },
              { name: "IIT Delhi", location: "New Delhi", stream: "Engineering", rating: "4.8", fees: "₹2.0L" },
              { name: "SRCC Delhi", location: "New Delhi", stream: "Commerce", rating: "4.6", fees: "₹0.3L" },
              { name: "BITS Pilani", location: "Pilani", stream: "Engineering", rating: "4.6", fees: "₹4.5L" },
              { name: "NIT Trichy", location: "Trichy", stream: "Engineering", rating: "4.5", fees: "₹1.5L" },
              { name: "Delhi University", location: "New Delhi", stream: "Arts", rating: "4.3", fees: "₹0.5L" },
            ].map((college) => (
              <Link href="/colleges" key={college.name} className="p-5 rounded-xl block" style={{ backgroundColor: "#1e1f19", border: "1px solid #565449" }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm" style={{ backgroundColor: "#565449", color: "#D8CFBC" }}>
                    {college.name.charAt(0)}
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: "#565449", color: "#D8CFBC" }}>
                    ★ {college.rating}
                  </span>
                </div>
                <h3 className="font-bold mb-1 text-sm" style={{ color: "#FFFBF4" }}>{college.name}</h3>
                <p className="text-xs mb-3" style={{ color: "#D8CFBC" }}>{college.location}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: "#11120D", color: "#D8CFBC" }}>{college.stream}</span>
                  <span className="text-xs font-semibold" style={{ color: "#D8CFBC" }}>{college.fees}/yr</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ borderTop: "1px solid #D8CFBC" }}>
        <div className="max-w-5xl mx-auto px-8 py-24 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: "#565449" }}>Get started</p>
          <h2 className="text-5xl font-bold mb-6" style={{ color: "#11120D", letterSpacing: "-1px" }}>
            Stop guessing.<br />Start deciding.
          </h2>
          <p className="text-lg mb-10" style={{ color: "#565449" }}>
            Join thousands of students who made their college decision with clarity.
          </p>
          <Link href="/colleges" className="inline-block px-8 py-4 rounded-full font-semibold text-sm" style={{ backgroundColor: "#11120D", color: "#FFFBF4" }}>
            Explore All Colleges
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: "#11120D", borderTop: "1px solid #565449" }} className="px-8 py-10">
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
    </main>
  );
}