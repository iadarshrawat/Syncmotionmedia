"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/app/providers";

export default function AnimatedBackground() {
  const [particles, setParticles] = useState<Array<{ left: number; top: number; opacity: number; duration: number }>>([]);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    // Generate particles with stable random values
    const generatedParticles = [...Array(8)].map((_, i) => ({
      left: (i * 12.5), // Use stable positioning instead of random
      top: (20 + i * 10) % 100,
      opacity: 0.3 + (i * 0.08),
      duration: 12 + (i * 1.2)
    }));
    setParticles(generatedParticles);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
      {/* Main Background */}
      <div className={`absolute inset-0 ${isDark ? "bg-black" : "bg-white"}`}></div>

      {/* Animated Gradient Orbs */}
      <div className={`absolute top-0 -left-1/4 w-96 h-96 rounded-full blur-3xl animate-float ${isDark ? "bg-purple-600/40" : "bg-purple-400/30"}`}></div>
      <div className={`absolute top-1/3 -right-1/4 w-96 h-96 rounded-full blur-3xl animate-float-reverse ${isDark ? "bg-blue-600/40" : "bg-blue-400/30"}`} style={{ animationDelay: "2s" }}></div>
      <div className={`absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full blur-3xl animate-float ${isDark ? "bg-pink-500/30" : "bg-pink-300/25"}`} style={{ animationDelay: "4s" }}></div>
      <div className={`absolute -bottom-20 right-1/4 w-80 h-80 rounded-full blur-3xl animate-pulse-glow ${isDark ? "bg-cyan-500/20" : "bg-cyan-300/20"}`} style={{ animationDelay: "1s" }}></div>
      <div className={`absolute top-1/2 -left-1/2 w-full h-full rounded-full blur-3xl animate-pulse-glow ${isDark ? "bg-gradient-to-br from-purple-900/20 to-blue-900/20" : "bg-gradient-to-br from-purple-200/20 to-blue-200/20"}`} style={{ animationDelay: "3s" }}></div>

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(${isDark ? "255, 255, 255" : "0, 0, 0"}, .05) 25%, rgba(${isDark ? "255, 255, 255" : "0, 0, 0"}, .05) 26%, transparent 27%, transparent 74%, rgba(${isDark ? "255, 255, 255" : "0, 0, 0"}, .05) 75%, rgba(${isDark ? "255, 255, 255" : "0, 0, 0"}, .05) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(${isDark ? "255, 255, 255" : "0, 0, 0"}, .05) 25%, rgba(${isDark ? "255, 255, 255" : "0, 0, 0"}, .05) 26%, transparent 27%, transparent 74%, rgba(${isDark ? "255, 255, 255" : "0, 0, 0"}, .05) 75%, rgba(${isDark ? "255, 255, 255" : "0, 0, 0"}, .05) 76%, transparent 77%, transparent)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Floating Particles */}
      {particles.map((particle, i) => (
        <div
          key={i}
          className={`absolute w-1 h-1 rounded-full ${isDark ? "bg-white" : "bg-gray-700"}`}
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            opacity: isDark ? particle.opacity : particle.opacity * 1.5,
            animation: `float-up ${particle.duration}s linear infinite`,
            animationDelay: `${i * 1.5}s`
          }}
        ></div>
      ))}

      {/* Radial Gradient Overlay */}
      <div className={`absolute inset-0 ${isDark ? "bg-gradient-to-b from-transparent via-transparent to-black/50" : "bg-gradient-to-b from-transparent via-transparent to-gray-100/50"}`}></div>

      {/* Corner Accents */}
      <div className={`absolute top-0 left-0 w-96 h-96 rounded-full blur-2xl animate-rotate-slow border ${isDark ? "border-purple-500/20" : "border-purple-400/30"}`} style={{ animationDuration: "30s" }}></div>
      <div className={`absolute bottom-0 right-0 w-96 h-96 rounded-full blur-2xl animate-rotate-slow border ${isDark ? "border-blue-500/20" : "border-blue-400/30"}`} style={{ animationDuration: "40s", animationDirection: "reverse" }}></div>

      {/* Animated Light Rays */}
      <div className="absolute top-1/2 left-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2">
        <div className={`absolute inset-0 animate-shimmer ${isDark ? "bg-gradient-to-r from-transparent via-white/5 to-transparent" : "bg-gradient-to-r from-transparent via-gray-400/10 to-transparent"}`}></div>
      </div>
    </div>
  );
}
