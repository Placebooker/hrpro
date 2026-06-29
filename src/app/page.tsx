import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Directions from '@/components/Directions';
import WhyUs from '@/components/WhyUs';
import Stages from '@/components/Stages';
import Packages from '@/components/Packages';
import Terms from '@/components/Terms';
import Team from '@/components/Team';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Directions />
      <WhyUs />
      <Stages />
      <Packages />
      <Terms />
      <Team />
      <Footer />
    </main>
  );
}
