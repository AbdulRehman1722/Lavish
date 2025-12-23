import { Phone, MapPin, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-luxury-900 border-t border-luxury-700 py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Lavish Men's Salon
            </h3>
            <p className="text-gray-400 font-light">
              The elite standard in men's grooming. Premium experience. Uncompromising quality.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <div className="space-y-4">
              <a
                href="tel:+923039632139"
                className="flex items-center gap-3 text-gray-400 hover:text-luxury-gold transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>0303-9632139</span>
              </a>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5" />
                <span>Lavish Men's Salon</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Hours</h4>
            <div className="flex items-start gap-3 text-gray-400">
              <Clock className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <p>Monday - Friday: 10 AM - 10 PM</p>
                <p>Saturday: 10 AM - 10 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-luxury-700 pt-8 text-center text-gray-500 text-sm">
          <p>
            Rated 5.0 on Google. Premium grooming for the discerning gentleman.
          </p>
          <p className="mt-4">
            © 2024 Lavish Men's Salon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
