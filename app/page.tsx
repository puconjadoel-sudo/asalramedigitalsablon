import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Articles from '@/components/Articles';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-amber-400 selection:text-black">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Articles />
      <Contact />
      <Footer />
    </main>
  );
}