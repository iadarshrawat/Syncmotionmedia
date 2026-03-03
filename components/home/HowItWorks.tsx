"use client";

import { FileText, Video, Zap, TrendingUp } from "lucide-react";
import { useTheme } from "@/app/providers";
import UnderlineText from "@/components/ui/UnderlineText";

const steps = [
  {
    icon: FileText,
    number: "01",
    title: "Consultation",
    description: "Book a discovery call to understand your brand, goals, and content needs. We analyze your target audience and create a custom strategy.",
  },
  {
    icon: Video,
    number: "02",
    title: "Content Creation",
    description: "You provide raw footage or we guide you on what to film. Our team handles all editing, effects, captions, and optimization for each platform.",
  },
  {
    icon: Zap,
    number: "03",
    title: "Optimization",
    description: "We format videos for maximum reach - perfect aspect ratios, compelling hooks, trending music, and platform-specific requirements.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Launch & Analyze",
    description: "Videos go live across your platforms. We track performance metrics and provide monthly growth reports with insights for optimization.",
  },
];

export default function HowItWorks() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-20 px-6 relative overflow-hidden transition-colors ${
      isDark ? "bg-black" : "bg-white"
    }`}>
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-b from-blue-500/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-t from-purple-500/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className={`bg-clip-text text-transparent ${
              isDark
                ? "bg-gradient-to-r from-white to-blue-300"
                : "bg-gradient-to-r from-black to-blue-700"
            }`}>
              How It <UnderlineText className={isDark ? "text-white" : "text-black"}>Works</UnderlineText>
            </span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Our proven 4-step process gets your content live and performing in no time
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative group">
                {/* Connection Line (hidden on mobile) */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 left-full w-8 h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent"></div>
                )}

                {/* Card */}
                <div className={`p-6 rounded-2xl border transition-all duration-300 h-full ${
                  isDark
                    ? "bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10"
                    : "bg-black/5 border-black/10 hover:border-black/30 hover:bg-black/10"
                }`}>
                  {/* Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg transition-colors ${
                      isDark
                        ? "bg-blue-500/20 group-hover:bg-blue-500/30"
                        : "bg-blue-600/20 group-hover:bg-blue-600/30"
                    }`}>
                      <Icon className={`w-6 h-6 ${isDark ? "text-blue-400" : "text-blue-600"}`} />
                    </div>
                    <div className={`text-4xl font-bold ${isDark ? "text-white/10" : "text-black/10"}`}>{step.number}</div>
                  </div>

                  {/* Content */}
                  <h3 className={`text-xl font-bold mb-3 transition-colors group-hover:text-blue-400 ${
                    isDark ? "text-white" : "text-black"
                  }`}>
                    {step.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Timeline Info */}
        <div className={`border rounded-2xl p-8 transition-colors ${
          isDark
            ? "bg-gradient-to-r from-blue-950/30 to-purple-950/30 border-white/10"
            : "bg-gradient-to-r from-blue-50/50 to-purple-50/50 border-black/10"
        }`}>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className={`text-3xl font-bold mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>1 Week</div>
              <p className={isDark ? "text-gray-400" : "text-gray-600"}>Get your first video delivered</p>
            </div>
            <div>
              <div className={`text-3xl font-bold mb-2 ${isDark ? "text-purple-400" : "text-purple-600"}`}>2-4 Weeks</div>
              <p className={isDark ? "text-gray-400" : "text-gray-600"}>See initial performance metrics</p>
            </div>
            <div>
              <div className={`text-3xl font-bold mb-2 ${isDark ? "text-pink-400" : "text-pink-600"}`}>30-60 Days</div>
              <p className={isDark ? "text-gray-400" : "text-gray-600"}>Notice measurable growth in reach</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="/book"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:shadow-xl hover:shadow-blue-500/50 transition-all font-semibold"
          >
            Start Your Journey Today
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
