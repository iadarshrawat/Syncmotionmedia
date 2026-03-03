"use client";

import { Sparkles, Zap, Music, Eye } from "lucide-react";
import { useTheme } from "@/app/providers";
import UnderlineText from "@/components/ui/UnderlineText";

const services = [
  {
    icon: Sparkles,
    title: "Color Grading",
    description: "Professional color grading to match your brand and create a consistent aesthetic.",
    features: ["Cinematic looks", "Brand consistency", "Mood enhancement"],
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Quick delivery without compromising quality. Perfect for content creators on tight schedules.",
    features: ["24-48hr delivery", "Rush options", "Revision rounds"],
  },
  {
    icon: Music,
    title: "Audio Enhancement",
    description: "Crystal-clear audio with royalty-free music selection and sound design.",
    features: ["Noise reduction", "Music library", "Mixing"],
  },
  {
    icon: Eye,
    title: "Optimization",
    description: "Videos optimized for platform-specific requirements and maximum engagement.",
    features: ["Multi-platform", "Format conversion", "Aspect ratios"],
  },
];

export default function ServicesPreview() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-20 px-6 transition-colors ${
      isDark 
        ? "bg-gradient-to-b from-black to-purple-950/20" 
        : "bg-gradient-to-b from-white to-purple-50/20"
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4`}>
            <span className={`bg-clip-text text-transparent ${
              isDark
                ? "bg-gradient-to-r from-white to-purple-300"
                : "bg-gradient-to-r from-black to-purple-700"
            }`}>
              <UnderlineText className={isDark ? "text-white" : "text-black"}>What We Offer</UnderlineText>
            </span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Comprehensive video editing services tailored to make your content stand out
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className={`group p-8 rounded-2xl transition-all duration-300 border ${
                  isDark
                    ? "bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10 hover:shadow-xl hover:shadow-purple-500/10"
                    : "bg-black/5 border-black/10 hover:border-black/30 hover:bg-black/10 hover:shadow-xl hover:shadow-purple-500/10"
                }`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-lg transition-colors ${
                    isDark
                      ? "bg-purple-500/20 group-hover:bg-purple-500/30"
                      : "bg-purple-600/20 group-hover:bg-purple-600/30"
                  }`}>
                    <Icon className={`w-6 h-6 ${isDark ? "text-purple-400" : "text-purple-600"}`} />
                  </div>
                  <h3 className={`text-2xl font-bold ${isDark ? "text-white" : "text-black"}`}>{service.title}</h3>
                </div>

                <p className={`mb-6 ${isDark ? "text-gray-400" : "text-gray-600"}`}>{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className={`flex items-center gap-2 text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${isDark ? "bg-purple-400" : "bg-purple-600"}`}></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a
            href="/services"
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-lg transition-all font-semibold border ${
              isDark
                ? "bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/40"
                : "bg-black/10 border-black/20 text-black hover:bg-black/20 hover:border-black/40"
            }`}
          >
            Explore All Services
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
