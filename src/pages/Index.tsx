import HeroSection from "@/components/HeroSection";
import ImpactStats from "@/components/ImpactStats";
import InfoSection from "@/components/InfoSection";
import ProposedActions from "@/components/ProposedActions";
import WhyItMatters from "@/components/WhyItMatters";
import ProjectVisualization from "@/components/ProjectVisualization";
import AppealViewer from "@/components/AppealViewer";
import Instructions from "@/components/Instructions";
import SocialShare from "@/components/SocialShare";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <HeroSection />
      <main className="flex-grow">
        <ImpactStats />
        <InfoSection />
        <ProposedActions />
        <ProjectVisualization />
        <AppealViewer />
        <Instructions />
        <WhyItMatters />
        <SocialShare />
      </main>
      <Footer />
      <CookieConsent />
    </div>
  );
};

export default Index;
