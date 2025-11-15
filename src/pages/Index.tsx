import HeroSection from "@/components/HeroSection";
import ImpactStats from "@/components/ImpactStats";
import InfoSection from "@/components/InfoSection";
import WhyItMatters from "@/components/WhyItMatters";
import ProjectVisualization from "@/components/ProjectVisualization";
import AppealViewer from "@/components/AppealViewer";
import Instructions from "@/components/Instructions";
import SocialShare from "@/components/SocialShare";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <HeroSection />
      <main className="flex-grow">
        <ImpactStats />
        <InfoSection />
        <WhyItMatters />
        <ProjectVisualization />
        <AppealViewer />
        <Instructions />
        <SocialShare />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
