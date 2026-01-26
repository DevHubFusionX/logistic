import Hero from "@/components/landing/Hero/Hero";
import Features from "@/components/landing/Features/Features";
import Services from "@/components/landing/Services/Services";
import GlobalReach from "@/components/landing/GlobalReach/GlobalReach";
import OurDifferences from "@/components/landing/OurDifferences/OurDifferences";
import HowItWorks from "@/components/landing/HowItWorks/HowItWorks";
import Testimonials from "@/components/landing/Testimonials/Testimonials";
import CTA from "@/components/landing/CTA/CTA";
import FAQ from "@/components/landing/FAQ/FAQ";
import Partners from "@/components/landing/Partners/Partners";
import WhyChooseUs from "@/components/landing/WhyChooseUs/WhyChooseUs";


export default function LandingPage() {
  return (
    <main>
      <Hero />
      <Features />
      <Services />
      <GlobalReach />
      <OurDifferences />
      <HowItWorks />
      <Testimonials />
      <Partners />
      <WhyChooseUs />
      <FAQ />
      <CTA />
    </main>
  );
}
