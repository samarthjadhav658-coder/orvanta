import MarketingNav from '@/components/navigation/MarketingNav';
import Hero from '@/components/landing/Hero';
import FeatureShowcase from '@/components/landing/FeatureShowcase';
import HowItWorks from '@/components/landing/HowItWorks';
import WhyOrvanta from '@/components/landing/WhyOrvanta';
import FinalCta from '@/components/landing/FinalCta';
import Footer from '@/components/navigation/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-base">
      <MarketingNav />
      <main>
        <Hero />
        <FeatureShowcase />
        <HowItWorks />
        <WhyOrvanta />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
