"use client";

import { Star, Quote } from "lucide-react";
import { useTheme } from "@/app/providers";
import UnderlineText from "@/components/ui/UnderlineText";

const testimonials = [
  {
    name: "Zeel Jain",
    title: "AI Entrepreneur",
    followers: "74k+ Followers",
    image: "bg-gradient-to-br from-blue-500 to-purple-600",
    quote: "Metro Media House helped me grow to 50K in just 2 months with constant support, strategy, and dedication. Their consistency made all the difference.",
    rating: 5,
  },
  {
    name: "Andrew Ross Sorkin",
    title: "American Journalist & Author",
    followers: "95k+ Followers",
    image: "bg-gradient-to-br from-pink-500 to-orange-600",
    quote: "The videos are fantastic. Very happy with what's happening here. The team has been absolutely responsive and professional.",
    rating: 5,
  },
  {
    name: "Liah Yoo",
    title: "Founder, Krave Beauty",
    followers: "243k+ Followers",
    image: "bg-gradient-to-br from-green-500 to-teal-600",
    quote: "Very receptive to feedback, quick to adapt, and genuinely collaborative. Their editing captures the tone and story perfectly.",
    rating: 5,
  },
  {
    name: "Christian Schute",
    title: "8-Figure Entrepreneur & Investor",
    followers: "16k+ Followers",
    image: "bg-gradient-to-br from-red-500 to-pink-600",
    quote: "Metro Media House has been more than a supplier — they're a true partner with vision, strategy, and 24/7 support.",
    rating: 5,
  },
  {
    name: "Robin Menezes",
    title: "Founder, Pause Studios",
    followers: "50k+ Followers",
    image: "bg-gradient-to-br from-cyan-500 to-blue-600",
    quote: "In just six weeks, the team helped me grow significantly, increasing my income by thousands and securing key client calls.",
    rating: 5,
  },
  {
    name: "Sheena",
    title: "Relationship Coach",
    followers: "8k+ Followers",
    image: "bg-gradient-to-br from-purple-500 to-pink-600",
    quote: "In 2 months, they grew my Instagram from 2k to 8k followers organically, helping me achieve my first $25k month.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-20 px-6 relative overflow-hidden transition-colors ${
      isDark 
        ? "bg-gradient-to-b from-black to-purple-950/20" 
        : "bg-gradient-to-b from-white to-purple-50/20"
    }`}>
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-96 bg-gradient-to-t from-purple-500/10 to-transparent blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className={`bg-clip-text text-transparent ${
              isDark
                ? "bg-gradient-to-r from-white to-purple-300"
                : "bg-gradient-to-r from-black to-purple-700"
            }`}>
              Trusted by <UnderlineText className={isDark ? "text-white" : "text-black"}>Industry Leaders</UnderlineText>
            </span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            See what our clients are saying about their experience with us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border transition-all duration-300 group ${
                isDark
                  ? "bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10"
                  : "bg-black/5 border-black/10 hover:border-black/30 hover:bg-black/10"
              }`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <div className="mb-6">
                <Quote className={`w-5 h-5 mb-3 ${isDark ? "text-purple-400/50" : "text-purple-600/50"}`} />
                <p className={`leading-relaxed italic ${isDark ? "text-gray-300" : "text-gray-700"}`}>{testimonial.quote}</p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full ${testimonial.image} flex-shrink-0`}></div>
                <div>
                  <h4 className={`font-semibold group-hover:transition-colors ${
                    isDark
                      ? "text-white group-hover:text-purple-300"
                      : "text-black group-hover:text-purple-700"
                  }`}>
                    {testimonial.name}
                  </h4>
                  <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>{testimonial.title}</p>
                  <p className={`text-xs font-medium ${isDark ? "text-purple-400" : "text-purple-600"}`}>{testimonial.followers}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t ${
          isDark ? "border-white/10" : "border-black/10"
        }`}>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent mb-2">
              500M+
            </div>
            <div className="text-sm text-gray-400">Total Views Generated</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              6000+
            </div>
            <div className="text-sm text-gray-400">Videos Created</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              100+
            </div>
            <div className="text-sm text-gray-400">Clients Served</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent mb-2">
              4.9★
            </div>
            <div className="text-sm text-gray-400">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
