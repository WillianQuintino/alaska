import { Navbar } from '@/features/layout/Navbar';
import { Footer } from '@/features/layout/Footer';
import { WhatsAppButton } from '@/features/layout/WhatsAppButton';
import { Hero } from '@/features/home/Hero';
import { PromoSection } from '@/features/home/PromoSection';
import { AboutSection } from '@/features/home/AboutSection';
import { ProductShowcase } from '@/features/home/ProductShowcase';
import { FactorySection } from '@/features/home/FactorySection';
import { SocialProof } from '@/features/home/SocialProof';
import { LocationSection } from '@/features/home/LocationSection';
import { LeadCapture } from '@/features/marketing/LeadCapture';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col font-body">
      <Navbar />
      
      <div className="flex-grow">
        <Hero />
        <PromoSection />
        <AboutSection />
        <ProductShowcase />
        <SocialProof />
        <FactorySection />
        <LocationSection />
      </div>

      <Footer />
      <WhatsAppButton />
      <LeadCapture />
    </main>
  );
}
