import FlowBackground from "@/components/FlowBackground";
import HeroNav from "@/components/HeroNav";
import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import CustomSoftwareSection from "@/components/CustomSoftwareSection";
import ProblemSection from "@/components/ProblemSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import FlowBizSection from "@/components/FlowBizSection";
import FlowHrmsSection from "@/components/FlowHrmsSection";
import IndustriesSection from "@/components/IndustriesSection";
import VisionSection from "@/components/VisionSection";
import FaqSection from "@/components/FaqSection";
import WormholeCta from "@/components/WormholeCta";
import Footer from "@/components/Footer";
import { MotionProvider } from "@/components/MotionWrappers";

export default function Home() {
  return (
    <MotionProvider>
      <FlowBackground />
      <HeroNav />
      <main>
        {/* The promise, and both products on screen */}
        <Hero />
        <ProductsSection />
        {/* Web software and apps made to order */}
        <CustomSoftwareSection />
        <ProblemSection />
        {/* How it works with Tally, with an entry to try; also holds the #tally link target */}
        <ArchitectureSection />
        <FlowBizSection />
        <FlowHrmsSection />
        <IndustriesSection />
        <VisionSection />
        <FaqSection />
        {/* The demo form */}
        <WormholeCta />
      </main>
      <Footer />
    </MotionProvider>
  );
}
