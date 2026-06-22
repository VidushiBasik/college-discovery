import { PrismaClient } from "@prisma/client";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SaveButton from "@/components/SaveButton";

const prisma = new PrismaClient();

type Props = {
  params: Promise<{ id: string }>;
};

export default async function CollegeDetailPage({ params }: Props) {
  const { id } = await params;
  const college = await prisma.college.findUnique({ where: { id } });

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
    <main style={{ backgroundColor: "#FFFBF4", minHeight: "100vh" }}>
      <Navbar active="explore" />

      <div className="max-w-4xl mx-auto px-8 py-10">
        <Link href="/colleges" className="text-sm inline-block mb-6" style={{ color: "#565449" }}>
          ← Back to colleges
        </Link>

        {/* Header */}
        <div className="rounded-2xl p-8 mb-6" style={{ backgroundColor: "#11120D" }}>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold flex-shrink-0"
                style={{ backgroundColor: "#565449", color: "#D8CFBC" }}>
                {college.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1" style={{ color: "#FFFBF4" }}>{college.name}</h1>
                <p className="text-sm mb-3" style={{ color: "#D8CFBC" }}>📍 {college.location}, {college.state}</p>
                <div className="flex gap-2">
                  <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: "#565449", color: "#D8CFBC" }}>
                    {college.type}
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: "#565449", color: "#D8CFBC" }}>
                    {college.stream}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-3">
              <div className="text-center">
                <div className="text-4xl font-bold" style={{ color: "#D8CFBC" }}>{college.rating}</div>
                <div className="text-xs mt-1" style={{ color: "#565449" }}>out of 5</div>
              </div>
              <SaveButton collegeId={college.id} />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Annual Fees", value: `₹${(college.fees / 100000).toFixed(1)}L` },
            { label: "Avg Package", value: `₹${(placements.averagePackage / 100000).toFixed(1)}L` },
            { label: "Highest Package", value: `₹${(placements.highestPackage / 100000).toFixed(1)}L` },
            { label: "Placement Rate", value: `${placements.placementRate}%` },
            { label: "Stream", value: college.stream },
            { label: "Type", value: college.type },
          ].map((stat) => (
            <div key={stat.label} className="p-5 rounded-xl" style={{ backgroundColor: "#fff", border: "1px solid #D8CFBC" }}>
              <p className="text-xs mb-1" style={{ color: "#565449" }}>{stat.label}</p>
              <p className="text-xl font-bold" style={{ color: "#11120D" }}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Overview */}
        <div className="p-6 rounded-xl mb-6" style={{ backgroundColor: "#fff", border: "1px solid #D8CFBC" }}>
          <h2 className="text-lg font-bold mb-3" style={{ color: "#11120D" }}>Overview</h2>
          <p className="text-sm leading-relaxed" style={{ color: "#565449" }}>{college.overview}</p>
        </div>

        {/* Courses */}
        <div className="p-6 rounded-xl mb-6" style={{ backgroundColor: "#fff", border: "1px solid #D8CFBC" }}>
          <h2 className="text-lg font-bold mb-4" style={{ color: "#11120D" }}>Courses Offered</h2>
          <div className="flex flex-wrap gap-2">
            {courses.map((course) => (
              <span key={course} className="text-sm px-3 py-1.5 rounded-lg"
                style={{ backgroundColor: "#FFFBF4", border: "1px solid #D8CFBC", color: "#565449" }}>
                {course}
              </span>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="p-6 rounded-xl mb-6" style={{ backgroundColor: "#fff", border: "1px solid #D8CFBC" }}>
          <h2 className="text-lg font-bold mb-4" style={{ color: "#11120D" }}>Student Reviews</h2>
          <div className="flex flex-col gap-3">
            {reviews.map((review, i) => (
              <div key={i} className="p-4 rounded-lg" style={{ backgroundColor: "#FFFBF4", border: "1px solid #D8CFBC" }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold" style={{ color: "#11120D" }}>{review.user}</span>
                  <span className="text-sm" style={{ color: "#565449" }}>★ {review.rating}/5</span>
                </div>
                <p className="text-sm" style={{ color: "#565449" }}>{review.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Compare CTA */}
        <div className="p-6 rounded-xl flex items-center justify-between"
          style={{ backgroundColor: "#11120D", border: "1px solid #565449" }}>
          <div>
            <p className="font-semibold mb-1" style={{ color: "#FFFBF4" }}>Want to compare this college?</p>
            <p className="text-sm" style={{ color: "#D8CFBC" }}>See how it stacks up against others</p>
          </div>
          <Link href={`/compare?college=${college.id}`}
            className="px-5 py-2.5 rounded-full text-sm font-medium"
            style={{ backgroundColor: "#D8CFBC", color: "#11120D" }}>
            Compare
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}