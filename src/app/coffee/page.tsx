"use client";
import ExperienceSection from "@/components/coffee/ExperienceSection";
import HeroSection from "@/components/coffee/HeroSection";
import HotSellingSection from "@/components/coffee/HotSellingSection";
import PromotionSection from "@/components/coffee/PromotionSection";
import ReviewsSection from "@/components/coffee/ReviewsSection";
import Footer from "@/components/footer";
import Header from "@/components/Header";



const Coffee = () => {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <ExperienceSection />
      <HotSellingSection />
      <PromotionSection />
      <ReviewsSection />
    </main>
  );
};
export default Coffee;