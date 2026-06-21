import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100 px-8 py-4 flex items-center justify-between">
        <span className="text-lg font-bold tracking-tight text-black">
          CollegeDiscovery
        </span>
        <div className="flex gap-6 items-center">
          <Link href="/colleges" className="text-sm text-gray-500 hover:text-black transition-colors">
            Explore
          </Link>
          <Link href="/compare" className="text-sm text-gray-500 hover:text-black transition-colors">
            Compare
          </Link>
          <Link href="/login" className="text-sm px-4 py-2 rounded-md bg-black text-white hover:bg-gray-800 transition-colors">
            Login
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-8 pt-28 pb-20 text-center">
        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">
          College Discovery Platform
        </p>
        <h1 className="text-6xl font-bold leading-tight text-black mb-6">
          Find your college.<br />Skip the confusion.
        </h1>
        <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto">
          Search, filter, and compare colleges across India. Everything you need to make the right call.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/colleges"
            className="px-6 py-3 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
          >
            Browse Colleges
          </Link>
          <Link
            href="/compare"
            className="px-6 py-3 bg-white text-black text-sm font-medium rounded-md border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Compare Colleges
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-8 py-16 grid grid-cols-3 gap-8 text-center">
          {[
            { number: "500+", label: "Colleges listed" },
            { number: "50+", label: "Cities covered" },
            { number: "10k+", label: "Students helped" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-bold text-black mb-1">{stat.number}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-8 py-16 grid grid-cols-3 gap-8">
          {[
            { title: "Search & Filter", desc: "Find colleges by stream, location, fees, and ratings in seconds." },
            { title: "Compare Side by Side", desc: "Put 2-3 colleges next to each other and see what actually matters." },
            { title: "Save Your List", desc: "Bookmark colleges and come back to them anytime." },
          ].map((f) => (
            <div key={f.title} className="p-6 bg-white rounded-lg border border-gray-100">
              <h3 className="font-semibold text-black mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 text-center">
        <p className="text-sm text-gray-400">© 2024 CollegeDiscovery</p>
      </footer>
    </main>
  );
}