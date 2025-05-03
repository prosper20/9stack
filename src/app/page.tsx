import { Clients } from "@/components/Clients";
import { ContactForm } from "@/components/ContactForm";
import { Testimonials } from "@/components/CustomerTestimonials";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { PortfolioSection } from "@/components/PortfolioSection";
import { PracticeProjects } from "@/components/PracticeProjects";
import { ServicesSection } from "@/components/ServicesSection";


export default function HomePage() {
  return (
    <>
      <Hero title="We Build Smart, Fast, and Scalable Web Solutions" image="/images/home-hero.jpg" align="center" />
      <PortfolioSection />
      <Testimonials />
      <ServicesSection />
      <PracticeProjects />
      <Mission />
      <Clients />
      <ContactForm />
    </>
  )
}
