"use client";

import { Play, Star } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/app/providers";
import UnderlineText from "@/components/ui/UnderlineText";

const portfolioItems = [
  {
    id: 1,
    title: "Fashion Brand Growth",
    category: "Reels",
    views: "1.2M",
    rating: 4.9,
    thumbnail: "bg-gradient-to-br from-pink-500 to-purple-600",
  },
  {
    id: 2,
    title: "Fitness Coaching Series",
    category: "YouTube Shorts",
    views: "850K",
    rating: 4.8,
    thumbnail: "bg-gradient-to-br from-orange-500 to-pink-600",
  },
  {
    id: 3,
    title: "Tech Review Edit",
    category: "YouTube",
    views: "2.1M",
    rating: 5.0,
    thumbnail: "bg-gradient-to-br from-blue-500 to-cyan-600",
  },
  {
    id: 4,
    title: "Lifestyle Montage",
    category: "TikTok",
    views: "450K",
    rating: 4.7,
    thumbnail: "bg-gradient-to-br from-purple-500 to-pink-500",
  },
  {
    id: 5,
    title: "Music Production Vlog",
    category: "YouTube",
    views: "680K",
    rating: 4.9,
    thumbnail: "bg-gradient-to-br from-green-500 to-teal-600",
  },
  {
    id: 6,
    title: "Gaming Highlights",
    category: "Twitch",
    views: "920K",
    rating: 4.8,
    thumbnail: "bg-gradient-to-br from-red-500 to-orange-600",
  },
];

export default function PortfolioPreview() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-20 px-6 transition-colors ${isDark ? "bg-black" : "bg-white"}`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className={`bg-clip-text text-transparent ${
              isDark
                ? "bg-gradient-to-r from-white to-blue-300"
                : "bg-gradient-to-r from-black to-blue-700"
            }`}>
              <UnderlineText className={isDark ? "text-white" : "text-black"}>Recent Work</UnderlineText>
            </span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Browse through our latest projects and see the impact we've created for our clients
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {portfolioItems.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden rounded-2xl aspect-video mb-4">
                <div
                  className={`w-full h-full ${item.thumbnail} transition-transform duration-500 group-hover:scale-110`}
                ></div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="p-4 rounded-full bg-white/20 backdrop-blur hover:bg-white/40 transition-colors">
                    <Play className="w-8 h-8 text-white fill-white" />
                  </div>
                </div>

                {/* Views Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur rounded-full text-sm text-white font-semibold">
                  {item.views} views
                </div>
              </div>

              <div>
                <h3 className={`text-lg font-bold mb-2 transition-colors group-hover:text-blue-400 ${
                  isDark ? "text-white" : "text-black"
                }`}>
                  {item.title}
                </h3>
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>{item.category}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-black"}`}>{item.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="/portfolio"
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-lg transition-all font-semibold ${
              isDark
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-xl hover:shadow-blue-500/50"
                : "bg-gradient-to-r from-blue-700 to-purple-700 text-white hover:shadow-xl hover:shadow-blue-600/50"
            }`}
          >
            View Full Portfolio
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
