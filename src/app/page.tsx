import Hero from '@/components/landing/Hero';
import Features from '@/components/landing/Features';
import Demo from '@/components/landing/Demo';
import Pricing from '@/components/landing/Pricing';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <Demo />
      <Pricing />
      <Footer />
    </main>
  );
}
