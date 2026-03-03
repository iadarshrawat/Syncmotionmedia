"use client";

import { Instagram, Twitter, Linkedin, MessageCircle, Mail, Facebook, Youtube, Send } from "lucide-react";
import { useTheme } from "@/app/providers";
import UnderlineText from "@/components/ui/UnderlineText";

const socialPlatforms = [
  {
    icon: Instagram,
    name: "Instagram",
    description: "Reels & Stories for visual storytelling",
    followers: "2.5M+ creators",
    color: "from-pink-500 to-red-500",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/30",
    url: "https://instagram.com",
  },
  {
    icon: MessageCircle,
    name: "WhatsApp",
    description: "Direct messaging & business automation",
    followers: "500M+ businesses",
    color: "from-green-500 to-teal-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
    url: "https://whatsapp.com",
  },
  {
    icon: Twitter,
    name: "Twitter/X",
    description: "Real-time engagement & viral content",
    followers: "500M+ users",
    color: "from-blue-400 to-blue-600",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    url: "https://twitter.com",
  },
  {
    icon: Linkedin,
    name: "LinkedIn",
    description: "Professional B2B & thought leadership",
    followers: "1B+ professionals",
    color: "from-blue-600 to-blue-800",
    bgColor: "bg-blue-600/10",
    borderColor: "border-blue-600/30",
    url: "https://linkedin.com",
  },
  {
    icon: Youtube,
    name: "YouTube",
    description: "Long-form & short-form video content",
    followers: "2.5B+ users",
    color: "from-red-500 to-red-700",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/30",
    url: "https://youtube.com",
  },
  {
    icon: Facebook,
    name: "Facebook",
    description: "Community building & ads targeting",
    followers: "3B+ users",
    color: "from-blue-600 to-blue-700",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    url: "https://facebook.com",
  },
];

export default function SocialMediaMarketing() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-20 px-6 relative overflow-hidden transition-colors ${
      isDark ? "bg-black" : "bg-white"
    }`}>
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-pink-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl"></div>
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
              <UnderlineText className={isDark ? "text-white" : "text-black"}>Marketing Channels</UnderlineText>
            </span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Reach your audience across all major social media platforms with optimized content
          </p>
        </div>

        {/* Social Platforms Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {socialPlatforms.map((platform, idx) => {
            const Icon = platform.icon;
            return (
              <a
                key={idx}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-8 rounded-2xl border transition-all duration-300 hover:shadow-2xl ${
                  isDark
                    ? `${platform.bgColor} ${platform.borderColor} hover:border-opacity-100`
                    : `bg-opacity-40 ${platform.bgColor} ${platform.borderColor} hover:border-opacity-100`
                }`}
              >
                <div className={`flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${platform.color} mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className={`text-2xl font-bold mb-2 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-purple-400 transition-all ${
                  isDark ? "text-white" : "text-black"
                }`}>
                  {platform.name}
                </h3>

                <p className={`mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}>{platform.description}</p>

                <div className={`inline-block px-3 py-1 border rounded-full text-sm ${
                  isDark
                    ? "bg-white/5 border-white/10 text-gray-300"
                    : "bg-black/5 border-black/10 text-gray-700"
                }`}>
                  {platform.followers}
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm text-gray-400 group-hover:text-white transition-colors">
                  <span>Explore</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>

        {/* Marketing Stats */}
        <div className="grid md:grid-cols-4 gap-6 pt-12 border-t border-white/10">
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent mb-2">10B+</div>
            <div className="text-sm text-gray-400">Daily impressions possible</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent mb-2">95%</div>
            <div className="text-sm text-gray-400">Audience reach rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">3.6x</div>
            <div className="text-sm text-gray-400">Higher engagement</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">24/7</div>
            <div className="text-sm text-gray-400">Global visibility</div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6">Ready to amplify your presence across all platforms?</p>
          <a
            href="/book"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all font-semibold"
          >
            Start Your Marketing Campaign
            <Send className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
