import HeroSection from "./components/HeroSection";
import LogoMarqueeSection from "./components/LogoMarqueeSection";
import BentoGridSection from "./components/BentoGridSection";
import ModelCreatorSection from "./components/ModelCreatorSection";
import FooterSection from "./components/FooterSection";
import MotionProvider from "./components/MotionProvider";

export default function Home() {
  return (
    <MotionProvider>
      <main className="min-h-screen w-full bg-black">
        <HeroSection />
        <LogoMarqueeSection />
        <BentoGridSection />
        <ModelCreatorSection />
        <FooterSection />
      </main>
    </MotionProvider>
  );
}
