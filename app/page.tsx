import { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { MembershipPreview } from "@/components/sections/MembershipPreview";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Correy's Automotive Detailing | Premium Auto Detailing Near Me",
  description:
    "Professional automotive detailing, paint correction, ceramic coatings, and interior restoration. Mobile & shop-based services. Book online today.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesPreview />
      <BeforeAfterSection />
      <ProcessSection />
      <TestimonialsSection />
      <MembershipPreview />
      <CTASection />
    </>
  );
}
