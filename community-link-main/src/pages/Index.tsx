import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EmergencyTypes from "@/components/EmergencyTypes";
import NearbyHelp from "@/components/NearbyHelp";
import VolunteerRegistration from "@/components/VolunteerRegistration";
import GuidanceSystem from "@/components/GuidanceSystem";
import Footer from "@/components/Footer";
import SOSButton from "@/components/SOSButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <EmergencyTypes />
        <NearbyHelp />
        <VolunteerRegistration />
        <GuidanceSystem />
      </main>
      <Footer />
      <SOSButton />
    </div>
  );
};

export default Index;
