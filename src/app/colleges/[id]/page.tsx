import { PrismaClient } from "@prisma/client";
import Link from "next/link";
import { notFound } from "next/navigation";

const prisma = new PrismaClient();

type Props = {
  params: Promise<{ id: string }>;
};

export default async function CollegeDetailPage({ params }: Props) {
  const { id } = await params;
  const college = await prisma.college.findUnique({
    where: { id },
  });

  if (!college) return notFound();

  const placements = college.placements as {
    averagePackage: number;
    highestPackage: number;
    placementRate: number;
  };

  const courses = college.courses as string[];
  const reviews = college.reviews as {
    user: string;
    rating: number;
    comment: string;
  }[];

  return (
    <main className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100 px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight text-black">
          CollegeDiscovery
        </Link>
        <div className="flex gap-6 items-center">
          <Link href="/colleges" className="text-sm text-gray-500 hover:text-black">Explore</Link>
          <Link href="/compare" className="text-sm text-gray-500 hover:text-black">Compare</Link>
          <Link href="/login" className="text-sm px-4 py-2 rounded-md bg-black text-white hover:bg-gray-800">Login</Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-8 py-10">
        {/* Back */}
        <Link href="/colleges" className="text-sm text-gray-400 hover:text-black mb-6 inline-block">
          ← Back to colleges
        </Link>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-black mb-1">{college.name}</h1>
            <p className="text-gray-400 text-sm">{college.location}, {college.state}</p>
            <div className="flex gap-2 mt-3">
              <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600">{college.type}</span>
              <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600">{college.stream}</span>
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-black">{college.rating}</div>
            <div className="text-xs text-gray-400 mt-1">out of 5</div>
          </div>
        </div>

        {/* Overview */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-black mb-3">Overview</h2>
          <p className="text-gray-500 text-sm leading-relaxed">{college.overview}</p>
        </section>

        {/* Stats */}
        <section className="mb-8 grid grid-cols-3 gap-4">
          {[
            { label: "Annual Fees", value: `₹${(college.fees / 100000).toFixed(1)}L` },
            { label: "Avg Package", value: `₹${(placements.averagePackage / 100000).toFixed(1)}L` },
            { label: "Highest Package", value: `₹${(placements.highestPackage / 100000).toFixed(1)}L` },
            { label: "Placement Rate", value: `${placements.placementRate}%` },
            { label: "Stream", value: college.stream },
            { label: "Type", value: college.type },
          ].map((stat) => (
            <div key={stat.label} className="border border-gray-100 rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
              <p className="text-lg font-semibold text-black">{stat.value}</p>
            </div>
          ))}
        </section>

        {/* Courses */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-black mb-3">Courses Offered</h2>
          <div className="flex flex-wrap gap-2">
            {courses.map((course) => (
              <span key={course} className="text-sm px-3 py-1.5 rounded-md bg-gray-50 border border-gray-100 text-gray-700">
                {course}
              </span>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-black mb-3">Student Reviews</h2>
          <div className="flex flex-col gap-3">
            {reviews.map((review, i) => (
              <div key={i} className="border border-gray-100 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-black">{review.user}</span>
                  <span className="text-sm text-gray-400">{review.rating}/5</span>
                </div>
                <p className="text-sm text-gray-500">{review.comment}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Compare CTA */}
        <div className="border border-gray-100 rounded-lg p-6 flex items-center justify-between">
          <div>
            <p className="font-medium text-black mb-1">Want to compare this college?</p>
            <p className="text-sm text-gray-400">See how it stacks up against others</p>
          </div>
          <Link
            href={`/compare?college=${college.id}`}
            className="px-5 py-2.5 bg-black text-white text-sm rounded-md hover:bg-gray-800"
          >
            Compare
          </Link>
        </div>
      </div>
    </main>
  );
}