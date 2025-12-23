import { Button } from './Button';
import { ScrollIndicator } from './ScrollIndicator';

export function Hero() {
  return (
    <section className="relative w-full h-screen bg-luxury-900 flex flex-col items-center justify-center overflow-hidden">
      <div className="gradient-overlay" />

      <div className="relative z-10 text-center px-6 md:px-12 max-w-5xl">
        <h1 className="animate-fade-in-up text-white mb-6 leading-tight">
          The Elite Standard in Men's Grooming
        </h1>

        <p className="animate-fade-in-up text-xl md:text-2xl text-gray-300 font-light mb-12 leading-relaxed delay-100">
          Precision cuts. Premium care. An experience built for men who demand more.
        </p>

        <div className="animate-fade-in-up flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button
            variant="primary"
            onClick={() => {
              const ctaSection = document.getElementById('cta-section');
              ctaSection?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Book Appointment
          </Button>
          <Button
            variant="secondary"
            href="tel:+923039632139"
          >
            Call 0303-9632139
          </Button>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
