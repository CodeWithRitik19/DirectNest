import HeroSection from "@/components/HeroSection";
import { FeaturedProperties } from "@/components/FeaturedProperties";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <FeaturedProperties />
      {/* 
        Future Sections:
        - How it Works
        - AI Assistant Teaser
      */}
    </div>
  );
}
