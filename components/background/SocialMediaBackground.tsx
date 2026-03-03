"use client";

import { Instagram, Twitter, Linkedin, MessageCircle, Mail, Phone, Facebook, Youtube, Share2 } from "lucide-react";

export default function SocialMediaBackground() {
  const socialIcons = [
    { Icon: Instagram, color: "text-pink-500", delay: "0s", position: "top-1/4 left-5", duration: "10s" },
    { Icon: Twitter, color: "text-blue-400", delay: "1s", position: "top-1/3 right-10", duration: "11s" },
    { Icon: Linkedin, color: "text-blue-600", delay: "2s", position: "top-2/3 left-1/4", duration: "12s" },
    { Icon: MessageCircle, color: "text-green-500", delay: "1.5s", position: "bottom-1/4 right-1/4", duration: "10.5s" },
    { Icon: Mail, color: "text-red-500", delay: "2.5s", position: "bottom-1/3 left-10", duration: "11.5s" },
    { Icon: Facebook, color: "text-blue-500", delay: "0.5s", position: "top-1/2 right-1/3", duration: "10.2s" },
    { Icon: Youtube, color: "text-red-600", delay: "1.8s", position: "bottom-1/4 left-1/3", duration: "11.2s" },
    { Icon: Share2, color: "text-purple-500", delay: "2.2s", position: "top-1/4 right-1/4", duration: "10.8s" },
  ];

  return (
    <div className="fixed inset-0 -z-40 overflow-hidden pointer-events-none">
      {/* Floating Social Media Icons */}
      {socialIcons.map((item, idx) => {
        const { Icon, color, delay, position, duration } = item;
        return (
          <div
            key={idx}
            className={`absolute ${position} opacity-10 hover:opacity-20 transition-opacity duration-300`}
            style={{
              animation: `float ${duration} ease-in-out infinite`,
              animationDelay: delay,
            }}
          >
            <div className={`p-6 rounded-full border-2 ${color} border-opacity-30`}>
              <Icon className={`w-12 h-12 ${color}`} strokeWidth={1.5} />
            </div>
          </div>
        );
      })}

      {/* Large Background Icons */}
      <div className="absolute -top-20 -left-20 opacity-5 pointer-events-none">
        <Instagram className="w-96 h-96 text-pink-500" strokeWidth={0.5} />
      </div>
      <div className="absolute -bottom-20 -right-20 opacity-5 pointer-events-none">
        <Twitter className="w-96 h-96 text-blue-400" strokeWidth={0.5} />
      </div>
      <div className="absolute top-1/2 -right-40 opacity-5 pointer-events-none rotate-45">
        <MessageCircle className="w-80 h-80 text-green-500" strokeWidth={0.5} />
      </div>
      <div className="absolute bottom-1/4 -left-40 opacity-5 pointer-events-none">
        <Linkedin className="w-72 h-72 text-blue-600" strokeWidth={0.5} />
      </div>

      {/* Animated Social Media Dots */}
      <div className="absolute top-1/3 left-1/2 w-4 h-4 bg-pink-500/40 rounded-full animate-float" style={{ animationDelay: "0s" }}></div>
      <div className="absolute top-2/3 right-1/4 w-3 h-3 bg-blue-500/40 rounded-full animate-float-reverse" style={{ animationDelay: "1s" }}></div>
      <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-green-500/40 rounded-full animate-float" style={{ animationDelay: "2s" }}></div>
      <div className="absolute top-1/4 right-1/3 w-4 h-4 bg-red-500/40 rounded-full animate-float-reverse" style={{ animationDelay: "1.5s" }}></div>
      <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-purple-500/40 rounded-full animate-float" style={{ animationDelay: "2.5s" }}></div>

      {/* Marketing Text Highlights (subtle) */}
      <div className="absolute top-1/4 right-20 opacity-5 text-white font-bold text-6xl whitespace-nowrap" style={{
        animation: "float 10s ease-in-out infinite",
        animationDelay: "0s"
      }}>
        Follow Us
      </div>
      <div className="absolute bottom-1/3 left-20 opacity-5 text-white font-bold text-5xl whitespace-nowrap" style={{
        animation: "float-reverse 12s ease-in-out infinite",
        animationDelay: "1s"
      }}>
        Connect
      </div>
      <div className="absolute top-2/3 right-1/4 opacity-5 text-white font-bold text-4xl whitespace-nowrap" style={{
        animation: "float 11s ease-in-out infinite",
        animationDelay: "2s"
      }}>
        Share
      </div>

      {/* Subtle connecting lines between icons */}
      <svg className="absolute inset-0 w-full h-full opacity-5" style={{ pointerEvents: "none" }}>
        <line x1="5%" y1="25%" x2="25%" y2="33%" stroke="white" strokeWidth="1" />
        <line x1="25%" y1="33%" x2="50%" y2="50%" stroke="white" strokeWidth="1" />
        <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="white" strokeWidth="1" />
        <line x1="75%" y1="25%" x2="95%" y2="67%" stroke="white" strokeWidth="1" />
        <circle cx="25%" cy="33%" r="3" fill="white" opacity="0.3" />
        <circle cx="50%" cy="50%" r="3" fill="white" opacity="0.3" />
        <circle cx="75%" cy="25%" r="3" fill="white" opacity="0.3" />
      </svg>
    </div>
  );
}
