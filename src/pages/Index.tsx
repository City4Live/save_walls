import Header from "@/components/Header";
import InfoSection from "@/components/InfoSection";
import AppealViewer from "@/components/AppealViewer";
import Instructions from "@/components/Instructions";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <InfoSection />
        <AppealViewer />
        <Instructions />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
