"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/app/providers";
import UnderlineText from "@/components/ui/UnderlineText";

const faqs = [
  {
    id: 1,
    question: "What's your typical turnaround time for video editing?",
    answer: "We typically deliver edited videos within 2-3 business days. For urgent projects, we offer 24-hour rush delivery at a slightly higher rate. The timeline may vary depending on the video length and complexity of the project.",
  },
  {
    id: 2,
    question: "Do you work with creators from different niches?",
    answer: "Absolutely! We work with creators across all niches - fashion, fitness, tech, lifestyle, gaming, music, and more. Our team specializes in adapting editing styles to match your brand's unique aesthetic and target audience.",
  },
  {
    id: 3,
    question: "Can you provide samples or revisions?",
    answer: "Yes! We provide multiple revision rounds included in our packages. We also have a portfolio of work samples you can review before hiring us. We're committed to getting your vision just right.",
  },
  {
    id: 4,
    question: "What formats and platforms do you optimize for?",
    answer: "We optimize content for all major platforms: Instagram Reels, TikTok, YouTube Shorts, YouTube, Facebook, LinkedIn, and more. Each video is formatted with the perfect aspect ratio, resolution, and specifications for maximum reach.",
  },
  {
    id: 5,
    question: "Do you provide color grading and audio enhancement?",
    answer: "Yes! Color grading, audio enhancement, and sound design are included in our editing services. We use professional tools to ensure your videos look cinematic and sound crisp. We also provide royalty-free music options.",
  },
  {
    id: 6,
    question: "How do we get started?",
    answer: "Getting started is simple! Just book a free consultation with us. We'll discuss your project, understand your vision, share our pricing, and answer any questions. If we're a good fit, we'll send you an invoice and get started on your project.",
  },
  {
    id: 7,
    question: "What if I'm not happy with the final edit?",
    answer: "Your satisfaction is our priority! We include revision rounds in all our packages. If you need changes, just let us know and we'll make them. We're committed to delivering work you love.",
  },
  {
    id: 8,
    question: "Do you offer package deals or discounts for bulk projects?",
    answer: "We absolutely do! For creators who need multiple videos edited regularly, we offer special package pricing and discounts. Contact us to discuss a custom plan that fits your needs and budget.",
  },
];

export default function FAQs() {
  const [openId, setOpenId] = useState<number | null>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className={`py-20 px-6 transition-colors ${isDark ? "bg-black" : "bg-white"}`}>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className={`bg-clip-text text-transparent ${
              isDark
                ? "bg-gradient-to-r from-white to-purple-300"
                : "bg-gradient-to-r from-black to-purple-700"
            }`}>
              <UnderlineText className={isDark ? "text-white" : "text-black"}>Frequently Asked Questions</UnderlineText>
            </span>
          </h2>
          <p className={`text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Everything you need to know about our video editing services
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className={`group border rounded-lg overflow-hidden transition-all duration-300 ${
                isDark
                  ? "border-white/10 hover:border-white/30"
                  : "border-black/10 hover:border-black/30"
              }`}
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className={`w-full px-6 py-4 flex items-center justify-between transition-all duration-300 text-left ${
                  isDark
                    ? "bg-white/5 hover:bg-white/10"
                    : "bg-black/5 hover:bg-black/10"
                }`}
                aria-expanded={openId === faq.id}
              >
                <span className={`font-semibold text-lg pr-4 ${isDark ? "text-white" : "text-black"}`}>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                    isDark ? "text-purple-400" : "text-purple-600"
                  } ${openId === faq.id ? "rotate-180" : ""}`}
                />
              </button>

              {/* Answer */}
              {openId === faq.id && (
                <div className={`px-6 py-4 border-t animate-in fade-in slide-in-from-top-2 duration-200 ${
                  isDark
                    ? "bg-white/5 border-white/10"
                    : "bg-black/5 border-black/10"
                }`}>
                  <p className={`leading-relaxed ${isDark ? "text-gray-300" : "text-gray-700"}`}>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6">Didn't find your answer?</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-lg hover:shadow-2xl hover:shadow-white/20 transition-all"
          >
            Contact Us
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
