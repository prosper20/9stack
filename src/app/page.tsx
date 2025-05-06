import { Clients } from "@/components/Clients";
import { ContactForm } from "@/components/ContactForm";
import { Testimonials } from "@/components/CustomerTestimonials";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { PortfolioSection } from "@/components/PortfolioSection";
import { PracticeProjects } from "@/components/PracticeProjects";
import { SelfTestimonialCard } from "@/components/SelfTestimonialCard";
import { ServicesSection } from "@/components/ServicesSection";


export default function HomePage() {
  return (
    <>
      <Hero title="We design and build outstanding websites and apps" align="left" />
      <PortfolioSection />
      <Testimonials />
      <ServicesSection />
      <SelfTestimonialCard />
      <Mission />
      <Clients />
    </>
  )
}
