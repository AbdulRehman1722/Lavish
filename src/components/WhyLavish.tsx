import { SectionHeading } from './SectionHeading';
import { Users, Zap, Shield, Handshake, Star } from 'lucide-react';

const reasons = [
  {
    icon: Users,
    title: 'Experienced Professionals',
    description: 'Master barbers with years of expertise in precision grooming.',
  },
  {
    icon: Zap,
    title: 'Premium Tools & Products',
    description: 'Elite-grade instruments and only the finest grooming products.',
  },
  {
    icon: Shield,
    title: 'Hygienic Modern Environment',
    description: 'Impeccably clean, contemporary facility exceeding all standards.',
  },
  {
    icon: Handshake,
    title: 'Personalized Attention',
    description: 'Every client receives dedicated care tailored to individual needs.',
  },
  {
    icon: Star,
    title: 'Consistent 5-Star Standards',
    description: 'Unwavering commitment to excellence in every service, every time.',
  },
];

export function WhyLavish() {
  return (
    <section className="section-padding bg-luxury-800">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          centered
          subtitle="Why we're the choice for discerning gentlemen."
        >
          Why Lavish
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mt-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxury-900 rounded-full mb-6 group hover:bg-luxury-gold transition-colors duration-300">
                <reason.icon className="w-8 h-8 text-luxury-gold group-hover:text-luxury-900 transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-400 font-light text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
