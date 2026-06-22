"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setError("");
    setLoading(true);

    const url = isSignup ? "/api/register" : "/api/login";
    const body = isSignup ? { email, password, name } : { email, password };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong");
      setLoading(false);
      return;
    }

    localStorage.setItem("user", JSON.stringify(data.user));
    router.push("/colleges");
  }

  return (
    <main className="min-h-screen bg-white flex flex-col">
      <nav className="border-b border-gray-100 px-8 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight text-black">
          CollegeDiscovery
        </Link>
      </nav>

      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold text-black mb-1">
            {isSignup ? "Create account" : "Welcome back"}
          </h1>
          <p className="text-sm text-gray-400 mb-8">
            {isSignup ? "Sign up to save colleges" : "Login to your account"}
          </p>

          <div className="flex flex-col gap-3">
            {isSignup && (
              <input
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-gray-200 rounded-md px-4 py-2.5 text-sm text-black placeholder-gray-300 focus:outline-none focus:border-gray-400"
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-200 rounded-md px-4 py-2.5 text-sm text-black placeholder-gray-300 focus:outline-none focus:border-gray-400"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-200 rounded-md px-4 py-2.5 text-sm text-black placeholder-gray-300 focus:outline-none focus:border-gray-400"
            />

            {error && <p className="text-sm text-red-500">{error}</p>}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-black text-white text-sm py-2.5 rounded-md font-medium hover:bg-gray-800 disabled:opacity-50"
            >
              {loading ? "Please wait..." : isSignup ? "Create account" : "Login"}
            </button>
          </div>

          <p className="text-sm text-gray-400 mt-6 text-center">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => { setIsSignup(!isSignup); setError(""); }}
              className="text-black font-medium underline"
            >
              {isSignup ? "Login" : "Sign up"}
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}