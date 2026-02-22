import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FreeCallSection from "@/components/FreeCallSection";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";
import LeadFormModal from "@/components/LeadFormModal";
import MobileCTA from "@/components/MobileCTA";

const Index = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Header onOpenModal={() => setModalOpen(true)} />
      <main>
        <HeroSection onOpenModal={() => setModalOpen(true)} />
        <ProblemSection />
        <BenefitsSection />
        <TestimonialsSection />
        <FreeCallSection onOpenModal={() => setModalOpen(true)} />
        <PricingSection onOpenModal={() => setModalOpen(true)} />
      </main>
      <Footer />
      <MobileCTA onOpenModal={() => setModalOpen(true)} />
      <LeadFormModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export default Index;
