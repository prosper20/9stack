import { ContactForm } from "@/components/ContactForm";
import { Testimonials } from "@/components/CustomerTestimonials";
import { Hero } from "@/components/Hero";
import HowWeWork from "@/components/HowWeWork";
import { Mission } from "@/components/Mission";
// import PieCharts from "@/components/PieCharts";
import ServiceDetails from "@/components/ServiceDetails";
import Stats from "@/components/Stats";



export default function ServicesPage() {
  return (
    <>
      <Hero title="Our Services." align="left" />
      <ServiceDetails />
      <HowWeWork />
      <Testimonials />
      <Mission data={["You have an idea or project? We’re the team that can help you bring it to life",
        "We’ve built venture funded companies. Built and marketed software with millions of downloads. We hold software engineering classes at universities and teach our skills through programmes like the Google Study Jam. We’re huge supporters of open source, and are a core contributor to one of the top open source software projects in the world (fastlane). And above all, we always design and build great digital products together as one team."]} className="lg:!px-[15%] !px-[5%]" />
      <Stats />
      {/* <CallToAction /> */}
      <ContactForm />
    </>
  )
}
