import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import BMCSection from '@/components/BMCSection';
import RisksSection from '@/components/RisksSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <BMCSection />
      <RisksSection />
      <Footer />
    </main>
  );
}
