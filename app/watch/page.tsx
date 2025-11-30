"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState, useRef } from "react";
import { redirect } from "next/navigation";

export default function WatchPage() {
  const { data: session, status } = useSession();
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Watermark Position State
  const [position, setPosition] = useState({ top: "10%", left: "10%" });

  // Redirect if not logged in
  if (status === "unauthenticated") redirect("/");

  // 1. Watermark Animation Logic
  useEffect(() => {
    const interval = setInterval(() => {
      // Random position between 5% and 80% to keep it visible
      const top = Math.floor(Math.random() * 80 + 5) + "%";
      const left = Math.floor(Math.random() * 80 + 5) + "%";
      setPosition({ top, left });
    }, 3000); // Move every 3 seconds

    return () => clearInterval(interval);
  }, []);

  // 2. Analytics Sender
  const sendAnalytics = async (event: string) => {
    try {
      await fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event,
          timestamp: Date.now(),
          user: session?.user?.email,
        }),
      });
      console.log(`Sent event: ${event}`);
    } catch (err) {
      console.error("Analytics error", err);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center relative">
      <div className="relative w-full max-w-4xl border border-gray-800">
        
        {/* Video Player */}
        <video
          ref={videoRef}
          controls
          className="w-full h-auto"
          src="/videos/video.mp4"
          onPlay={() => sendAnalytics("play")}
          onPause={() => sendAnalytics("pause")}
          onEnded={() => sendAnalytics("ended")}
        >
          Your browser does not support the video tag.
        </video>

        {/* Moving Watermark */}
        {session?.user?.email && (
          <div
            className="absolute text-white text-opacity-30 font-bold text-lg pointer-events-none select-none transition-all duration-1000 ease-in-out"
            style={{ 
              top: position.top, 
              left: position.left,
              zIndex: 10 
            }}
          >
            {session.user.email}
          </div>
        )}
      </div>
      
      <button 
        onClick={() => window.history.back()} 
        className="mt-8 text-white underline"
      >
        Back to Dashboard
      </button>
    </div>
  );
}