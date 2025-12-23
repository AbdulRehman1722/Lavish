import { Button } from './Button';

export function FinalCTA() {
  return (
    <section
      id="cta-section"
      className="relative section-padding bg-luxury-800 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold/10 via-transparent to-luxury-gold/10" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 animate-fade-in-up">
          Your Look Deserves Better
        </h2>

        <p className="text-xl text-gray-300 font-light mb-12 animate-fade-in-up leading-relaxed">
          Don't settle for ordinary. Experience the difference that premium grooming makes.
        </p>

        <div className="animate-fade-in-up flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button
            variant="primary"
            onClick={() => {
              const contactSection = document.getElementById('contact-form');
              contactSection?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Book Appointment
          </Button>
          <Button
            variant="secondary"
            href="tel:+923039632139"
          >
            Call Now 0303-9632139
          </Button>
        </div>
      </div>
    </section>
  );
}
