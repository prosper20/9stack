import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { ReasonsSection } from "@/components/ReasonsSection";


export default function WhyUsPage() {
  return (
    <>
      <Hero title="Why Choose 9stack?" align="center" />
      <ReasonsSection />
      <Mission />
      <ContactForm />
    </>
  )
}
