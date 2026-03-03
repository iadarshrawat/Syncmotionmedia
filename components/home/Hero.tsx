"use client";

import { ArrowRight, Play, Zap } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/app/providers";
import UnderlineText from "@/components/ui/UnderlineText";

export default function Hero() {
  const [isHovering, setIsHovering] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20 pt-32">
      {/* Animated Background Gradient Orbs */}
      <div className="absolute inset-0 -z-10">
        {/* Main orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/40 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/40 rounded-full blur-3xl animate-float-reverse" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }}></div>
        
        {/* Additional accent orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }}></div>
        <div className="absolute -bottom-40 -left-40 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-float-reverse" style={{ animationDelay: "4s" }}></div>

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)
          `,
          backgroundSize: '100px 100px'
        }}></div>

        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black/40"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Badge */}
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full transition-all border ${
          isDark
            ? "bg-white/5 border-white/10 hover:border-white/30"
            : "bg-black/5 border-black/10 hover:border-black/30"
        }`}>
          <Zap className={`w-4 h-4 ${isDark ? "text-yellow-400" : "text-yellow-600"}`} />
          <span className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}>Professional Video Editing Services</span>
        </div>

        {/* Main Heading */}
        <div>
          <h1 className={`text-6xl md:text-7xl font-bold mb-6 leading-tight`}>
            <span className={`bg-clip-text text-transparent ${
              isDark
                ? "bg-gradient-to-r from-white via-purple-200 to-blue-200"
                : "bg-gradient-to-r from-black via-purple-700 to-blue-700"
            }`}>
              Content That <UnderlineText className={isDark ? "text-white" : "text-black"}>Converts</UnderlineText>
            </span>
          </h1>
          <p className={`text-xl max-w-2xl mx-auto leading-relaxed ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}>
            High-impact video editing for Instagram Reels, TikTok, and YouTube creators who want to grow their audience and boost engagement.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <a
            href="/book"
            className={`group relative px-8 py-4 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden ${
              isDark
                ? "bg-white text-black hover:shadow-2xl hover:shadow-white/20"
                : "bg-black text-white hover:shadow-2xl hover:shadow-black/20"
            }`}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <span className="relative z-10">Book a Free Consultation</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="/portfolio"
            className={`px-8 py-4 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 border ${
              isDark
                ? "bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white/40"
                : "bg-black/5 border-black/20 text-black hover:bg-black/10 hover:border-black/40"
            }`}
          >
            <Play className="w-5 h-5" />
            View Our Work
          </a>
        </div>

        {/* Social Proof / Stats */}
        <div className={`grid grid-cols-3 gap-8 pt-12 mt-12 border-t ${
          isDark ? "border-white/10" : "border-black/10"
        }`}>
          <div>
            <div className={`text-3xl font-bold ${isDark ? "text-white" : "text-black"}`}>50+</div>
            <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>Creators Served</div>
          </div>
          <div>
            <div className={`text-3xl font-bold ${isDark ? "text-white" : "text-black"}`}>2M+</div>
            <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>Total Views</div>
          </div>
          <div>
            <div className={`text-3xl font-bold ${isDark ? "text-white" : "text-black"}`}>4.9★</div>
            <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}