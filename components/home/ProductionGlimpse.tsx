"use client";

import { Film, Camera, Mic2, Palette, Zap, Edit3 } from "lucide-react";
import { useTheme } from "@/app/providers";
import UnderlineText from "@/components/ui/UnderlineText";

const productionServices = [
  {
    icon: Camera,
    title: "Professional Videography",
    description: "High-quality video production for your brand",
  },
  {
    icon: Film,
    title: "Video Editing",
    description: "Expert post-production & editing services",
  },
  {
    icon: Mic2,
    title: "Audio Production",
    description: "Professional sound design & mixing",
  },
  {
    icon: Palette,
    title: "Motion Graphics",
    description: "Stunning visual effects & animations",
  },
  {
    icon: Zap,
    title: "Quick Turnaround",
    description: "Fast delivery without quality compromise",
  },
  {
    icon: Edit3,
    title: "Creative Editing",
    description: "Cinematic edits tailored to your style",
  },
];

export default function ProductionGlimpse() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-16 px-6 relative overflow-hidden transition-colors ${
      isDark 
        ? "bg-gradient-to-b from-black to-purple-950/20" 
        : "bg-gradient-to-b from-white to-purple-50/20"
    }`}>
      {/* Subtle background accent */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h3 className={`text-3xl md:text-4xl font-bold mb-2 bg-clip-text text-transparent ${
            isDark
              ? "bg-gradient-to-r from-blue-300 to-cyan-300"
              : "bg-gradient-to-r from-blue-600 to-cyan-600"
          }`}>
            <UnderlineText className={isDark ? "text-white" : "text-black"}>Production Excellence</UnderlineText>
          </h3>
          <p className={`text-sm md:text-base max-w-2xl ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Beyond marketing, we create stunning production content that elevates your brand story
          </p>
        </div>

        {/* Services Grid - More compact */}
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {productionServices.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className={`group p-4 rounded-xl border transition-all duration-300 text-center ${
                  isDark
                    ? "bg-white/5 border-white/10 hover:border-blue-500/50 hover:bg-white/10"
                    : "bg-black/5 border-black/10 hover:border-blue-500/50 hover:bg-black/10"
                }`}
              >
                <div className="flex justify-center mb-3">
                  <div className={`p-2.5 rounded-lg transition-colors ${
                    isDark
                      ? "bg-blue-500/20 group-hover:bg-blue-500/30"
                      : "bg-blue-600/20 group-hover:bg-blue-600/30"
                  }`}>
                    <Icon className={`w-6 h-6 transition-colors ${
                      isDark
                        ? "text-blue-400 group-hover:text-blue-300"
                        : "text-blue-600 group-hover:text-blue-500"
                    }`} />
                  </div>
                </div>
                <h4 className={`font-semibold text-sm mb-1 transition-colors group-hover:text-blue-400 ${
                  isDark ? "text-white" : "text-black"
                }`}>
                  {service.title}
                </h4>
                <p className={`text-xs transition-colors ${
                  isDark
                    ? "text-gray-400 group-hover:text-gray-300"
                    : "text-gray-600 group-hover:text-gray-500"
                }`}>
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className={`grid grid-cols-3 gap-6 pt-8 border-t transition-colors ${
          isDark ? "border-white/10" : "border-black/10"
        }`}>
          <div className="text-center">
            <div className={`text-2xl font-bold mb-1 ${isDark ? "text-blue-400" : "text-blue-600"}`}>1000+</div>
            <div className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>Videos Produced</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold mb-1 ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>48hrs</div>
            <div className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>Avg Delivery Time</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-300 mb-1">4.9★</div>
            <div className="text-xs text-gray-400">Quality Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
