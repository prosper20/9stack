import { Clients } from "@/components/Clients";
import { ContactForm } from "@/components/ContactForm";
import { Testimonials } from "@/components/CustomerTestimonials";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { PortfolioSection } from "@/components/PortfolioSection";
import { SelfTestimonialCard } from "@/components/SelfTestimonialCard";
import { ServicesSection } from "@/components/ServicesSection";


export default function HomePage() {
  return (
    <>
      <Hero title="We build high-performance websites that make your brand stand out." align="left" />
      <PortfolioSection />
      <Testimonials />
      <ServicesSection />
      <SelfTestimonialCard />
      <Mission isHomePage className="!px-[5%]" />
      <Clients />
      <ContactForm />
    </>
  )
}
