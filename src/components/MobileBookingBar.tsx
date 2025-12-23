import { useState, useEffect } from 'react';
import { Button } from './Button';

export function MobileBookingBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsVisible(window.scrollY > heroHeight);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-luxury-800 border-t border-luxury-gold shadow-2xl z-40 md:hidden">
      <div className="flex gap-3 p-4 w-full">
        <Button
          variant="primary"
          onClick={() => {
            const ctaSection = document.getElementById('cta-section');
            ctaSection?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex-1 py-3"
        >
          Book
        </Button>
        <Button
          variant="secondary"
          href="tel:+923039632139"
          className="flex-1 py-3"
        >
          Call
        </Button>
      </div>
    </div>
  );
}
