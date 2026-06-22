import Link from "next/link";

type Props = {
  active?: "explore" | "compare" | "login";
};

export default function Navbar({ active }: Props) {
  return (
    <nav
      style={{ backgroundColor: "#11120D", borderBottom: "1px solid #565449" }}
      className="px-8 py-5 flex items-center justify-between sticky top-0 z-50"
    >
      <Link href="/" className="text-lg font-bold tracking-tight" style={{ color: "#FFFBF4" }}>
        CollegeDiscovery
      </Link>
      <div className="flex gap-8 items-center">
        <Link
          href="/colleges"
          className="text-sm"
          style={{ color: active === "explore" ? "#FFFBF4" : "#D8CFBC" }}
        >
          Explore
        </Link>
        <Link
          href="/compare"
          className="text-sm"
          style={{ color: active === "compare" ? "#FFFBF4" : "#D8CFBC" }}
        >
          Compare
        </Link>
        <Link
          href="/login"
          className="text-sm px-5 py-2 rounded-full font-medium"
          style={{ backgroundColor: "#D8CFBC", color: "#11120D" }}
        >
          Login
        </Link>
      </div>
    </nav>
  );
}