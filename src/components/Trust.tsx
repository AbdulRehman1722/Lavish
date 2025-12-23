import { StatBadge } from './StatBadge';
import { CheckCircle2 } from 'lucide-react';

export function Trust() {
  return (
    <section className="section-padding bg-luxury-800">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-2">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in-up">
              Trusted by Men Who Demand Excellence
            </h2>
            <div className="flex items-start gap-4 mb-6 animate-fade-in-up">
              <CheckCircle2 className="w-6 h-6 text-luxury-gold flex-shrink-0 mt-1" />
              <p className="text-gray-300 text-lg">
                Rated 5 stars by clients who value quality and precision.
              </p>
            </div>
            <div className="flex items-start gap-4 animate-fade-in-up">
              <CheckCircle2 className="w-6 h-6 text-luxury-gold flex-shrink-0 mt-1" />
              <p className="text-gray-300 text-lg">
                Verified customer satisfaction with consistent, exceptional results.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <StatBadge rating={5.0} label="Google Reviews" />
          </div>
        </div>
      </div>
    </section>
  );
}
