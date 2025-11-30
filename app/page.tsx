"use client";
import { signIn, useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useState } from "react"; 

export default function Home() {
  const { data: session } = useSession();
  
  // State to hold what the user types
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // This calls the API we built in step 3
    await signIn("credentials", {
      email: email,
      password: password,
      callbackUrl: "/", // Reloads page to show dashboard after login
    });
  };

  // 1. If NOT logged in -> Show Custom Input Form
  if (!session) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
        <div className="p-8 bg-white rounded shadow-md w-96 text-black">
          <h1 className="text-2xl font-bold mb-6 text-center">Cybroque Login</h1>
          
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@cybroque.in"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-black"
                required
              />
            </div>
            
            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="admin123"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-black"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-semibold"
            >
              Sign In
            </button>
          </form>

          <p className="mt-4 text-xs text-gray-500 text-center">
            (Use: user@cybroque.in / admin123)
          </p>
        </div>
      </div>
    );
  }

  // 2. If Logged In -> Show Dashboard
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-black">Dashboard</h1>
        <div className="flex gap-4 items-center">
          <span className="text-gray-700">Welcome, {session.user?.email}</span>
          <button onClick={() => signOut()} className="text-red-500 text-sm hover:underline">Logout</button>
        </div>
      </div>

      <div className="border rounded-lg p-4 bg-white max-w-sm shadow-sm">
        <div className="w-full h-40 bg-gray-800 flex items-center justify-center text-white mb-4 rounded">
          <span className="text-4xl">▶</span>
        </div>
        <h2 className="text-xl font-semibold mb-2 text-black">Task Video</h2>
        <Link href="/watch">
          <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 font-bold">
            Watch Now
          </button>
        </Link>
      </div>
    </div>
  );
}