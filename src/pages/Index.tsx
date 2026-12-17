import TopBar from "@/components/sections/TopBar";
import SiteHeader from "@/components/sections/SiteHeader";
import HeroSection from "@/components/sections/HeroSection";
import DoctorProfile from "@/components/sections/DoctorProfile";
import ValueSection from "@/components/sections/ValueSection";
import TreatmentsSection from "@/components/sections/TreatmentsSection";
import SurgerySection from "@/components/sections/SurgerySection";
import GallerySection from "@/components/sections/GallerySection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";
import SiteFooter from "@/components/sections/SiteFooter";
import InsoleSimulator from "@/components/InsoleSimulator";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sans antialiased text-foreground">
      <TopBar />
      <SiteHeader />
      <HeroSection />
      <DoctorProfile />
      <ValueSection />
      <TreatmentsSection />
      <SurgerySection />
      <GallerySection />
      <InsoleSimulator />
      <ReviewsSection />
      <FaqSection />
      <ContactSection />
      <SiteFooter />
    </div>
  );
};

export default Index;
