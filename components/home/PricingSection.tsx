"use client";

import { Check, Zap } from "lucide-react";
import { useTheme } from "@/app/providers";
import UnderlineText from "@/components/ui/UnderlineText";

const pricingPlans = [
  {
    name: "Growth Pack",
    description: "Perfect for growing creators",
    price: "Custom",
    period: "per month",
    highlight: false,
    features: [
      "4-6 Video Edits",
      "Platform Optimization",
      "Color Grading & Captions",
      "Monthly Strategy Call",
      "Revision Rounds",
      "Content Calendar Planning",
    ],
  },
  {
    name: "Pro Pack",
    description: "For scaling brands",
    price: "Custom",
    period: "per month",
    highlight: true,
    features: [
      "15-20 Video Edits",
      "Multi-Platform Repurposing",
      "Advanced Motion Graphics",
      "Weekly Check-ins",
      "Unlimited Revisions",
      "Content Strategy & Scripts",
      "Thumbnail Design",
      "Growth Analytics Report",
    ],
  },
  {
    name: "Elite Pack",
    description: "Full-service brand team",
    price: "Custom",
    period: "per month",
    highlight: false,
    features: [
      "60+ Video Edits",
      "Complete Content Flywheel",
      "Brand Strategy",
      "24/7 Priority Support",
      "Creative Direction",
      "Social Media Management",
      "Growth Optimization",
      "Dedicated Account Manager",
    ],
  },
];

export default function PricingSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-20 px-6 relative overflow-hidden transition-colors ${
      isDark ? "bg-black" : "bg-white"
    }`}>
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full blur-3xl"></div>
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
              Simple, Transparent <UnderlineText className={isDark ? "text-white" : "text-black"}>Pricing</UnderlineText>
            </span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Choose the perfect plan for your brand. All plans include our world-class editing and support.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {pricingPlans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                plan.highlight
                  ? `ring-2 ring-purple-500/50 scale-105 shadow-2xl shadow-purple-500/20 ${
                      isDark
                        ? "bg-gradient-to-br from-purple-950/40 to-black"
                        : "bg-gradient-to-br from-purple-100/40 to-white"
                    }`
                  : isDark
                  ? "bg-white/5 hover:bg-white/10"
                  : "bg-black/5 hover:bg-black/10"
              }`}
            >
              {/* Badge */}
              {plan.highlight && (
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 text-center text-white font-semibold text-sm">
                  🎯 Most Popular
                </div>
              )}

              {/* Content */}
              <div className="p-8">
                <h3 className={`text-2xl font-bold mb-2 ${isDark ? "text-white" : "text-black"}`}>{plan.name}</h3>
                <p className={`text-sm mb-6 ${isDark ? "text-gray-400" : "text-gray-600"}`}>{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <div className={`text-4xl font-bold ${isDark ? "text-white" : "text-black"}`}>{plan.price}</div>
                  <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>{plan.period}</div>
                </div>

                {/* CTA Button */}
                <a
                  href="/book"
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 mb-8 inline-block text-center ${
                    plan.highlight
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/50"
                      : isDark
                      ? "bg-white/10 text-white hover:bg-white/20"
                      : "bg-black/10 text-black hover:bg-black/20"
                  }`}
                >
                  Get Started
                </a>

                {/* Features */}
                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? "text-white" : "text-black"}`}>
              <Zap className="w-5 h-5 text-yellow-400" />
              Custom Packages
            </h3>
            <p className={isDark ? "text-gray-400" : "text-gray-600"}>
              Need something specific? We create custom packages tailored to your unique needs and budget. Our flexible approach means we can scale up or down based on your requirements.
            </p>
          </div>
          <div>
            <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? "text-white" : "text-black"}`}>
              <Zap className="w-5 h-5 text-yellow-400" />
              Money-Back Promise
            </h3>
            <p className={isDark ? "text-gray-400" : "text-gray-600"}>
              We're confident in our work. If you're not seeing results in the first 30 days, we'll work with you to make adjustments or offer a full refund.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6">Not sure which plan is right for you?</p>
          <a
            href="/book"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-lg hover:shadow-2xl hover:shadow-white/20 transition-all"
          >
            Book a Free Consultation
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
