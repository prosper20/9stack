import { CallToAction } from "@/components/CallToAction";
import { ContactForm } from "@/components/ContactForm";
import { Testimonials } from "@/components/CustomerTestimonials";
import { Hero } from "@/components/Hero";
import { HowWeWork } from "@/components/HowWeWork";
import { ServiceDetails } from "@/components/ServiceDetails";


export default function ServicesPage() {
  return (
    <>
      <Hero title="Our Services" image="/images/services-hero.jpg" align="left" />
      <ServiceDetails />
      <HowWeWork />
      <Testimonials />
      <CallToAction />
      <ContactForm />
    </>
  )
}
