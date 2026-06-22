export default function Skeleton() {
  return (
    <div className="flex flex-col gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-2xl p-6 animate-pulse"
          style={{ backgroundColor: "#fff", border: "1px solid #D8CFBC" }}
        >
          <div className="flex items-start gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl" style={{ backgroundColor: "#F0EDE6" }} />
            <div className="flex-1">
              <div className="h-5 rounded mb-2 w-48" style={{ backgroundColor: "#F0EDE6" }} />
              <div className="h-3 rounded w-32" style={{ backgroundColor: "#F0EDE6" }} />
              <div className="flex gap-2 mt-2">
                <div className="h-5 rounded-full w-20" style={{ backgroundColor: "#F0EDE6" }} />
                <div className="h-5 rounded-full w-16" style={{ backgroundColor: "#F0EDE6" }} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 pt-4" style={{ borderTop: "1px solid #F0EDE6" }}>
            {[1, 2, 3, 4].map((j) => (
              <div key={j}>
                <div className="h-3 rounded mb-2 w-20" style={{ backgroundColor: "#F0EDE6" }} />
                <div className="h-4 rounded w-16" style={{ backgroundColor: "#F0EDE6" }} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}