import { Hero } from './components/Hero';
import { Trust } from './components/Trust';
import { Services } from './components/Services';
import { WhyLavish } from './components/WhyLavish';
import { PeakHours } from './components/PeakHours';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { MobileBookingBar } from './components/MobileBookingBar';

function App() {
  return (
    <div className="min-h-screen bg-luxury-900 text-white">
      <Hero />
      <Trust />
      <Services />
      <WhyLavish />
      <PeakHours />
      <FinalCTA />
      <Footer />
      <MobileBookingBar />
    </div>
  );
}

export default App;
