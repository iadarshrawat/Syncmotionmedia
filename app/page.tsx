import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import ProductionGlimpse from "@/components/home/ProductionGlimpse";
import SocialMediaMarketing from "@/components/home/SocialMediaMarketing";
import HowItWorks from "@/components/home/HowItWorks";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import PricingSection from "@/components/home/PricingSection";
import FAQs from "@/components/home/FAQs";

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesPreview />
      <PortfolioPreview />
      <ProductionGlimpse />
      <SocialMediaMarketing />
      <HowItWorks />
      <TestimonialsSection />
      <PricingSection />
      <FAQs />
    </main>
  );
}