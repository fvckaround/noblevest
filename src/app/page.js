import PublicShell from "@/components/layout/PublicShell";
import Hero from "@/components/landing/Hero";
import CryptoPrices from "@/components/landing/CryptoPrices";
import Stats from "@/components/landing/Stats";
import HowItWorks from "@/components/landing/HowItWorks";
import Security from "@/components/landing/Security";
import PlansSection from "@/components/landing/PlansSection";
import PlanFinder from "@/components/landing/PlanFinder";
import MoneyFeatures from "@/components/landing/MoneyFeatures";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import CTA from "@/components/landing/CTA";
import About from "@/components/landing/About";
import IntroVideo from "@/components/landing/IntroVideo";
import Certificate from "@/components/landing/Certificate";
import SocialProof from "@/components/landing/SocialProof";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <PublicShell>
      <Hero />
      <CryptoPrices />
      <Stats />
      <IntroVideo />
      <HowItWorks />
      <Security />
      <MoneyFeatures />
      <PlansSection />
      <PlanFinder />
      <About />
      <Testimonials />
      <FAQ />
      <CTA />
      <Certificate />
      <SocialProof />
    </PublicShell>
  );
}
