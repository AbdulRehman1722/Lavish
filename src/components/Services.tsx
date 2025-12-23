import { ServiceCard } from './ServiceCard';
import { SectionHeading } from './SectionHeading';
import { Scissors, Feather, Droplet, Sparkles, Package } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Signature Haircuts',
    description: 'Precision cuts tailored to your face shape and lifestyle. Every detail perfected.',
  },
  {
    icon: Feather,
    title: 'Beard Sculpting & Styling',
    description: 'Expert grooming and shaping for the distinguished gentleman. Premium finishes.',
  },
  {
    icon: Droplet,
    title: 'Luxury Shaves',
    description: 'Traditional straight-razor techniques with premium products for ultimate comfort.',
  },
  {
    icon: Sparkles,
    title: 'Hair Treatments',
    description: 'Advanced conditioning and scalp therapies. Elite-grade products exclusively.',
  },
  {
    icon: Package,
    title: 'Complete Grooming Packages',
    description: 'Comprehensive experiences combining multiple services at premium value.',
  },
];

export function Services() {
  return (
    <section className="section-padding bg-luxury-900">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          centered
          subtitle="Each service is an experience in premium grooming and attention to detail."
        >
          Premium Services
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {services.map((service, index) => (
            <div key={index} style={{ animationDelay: `${index * 100}ms` }}>
              <ServiceCard {...service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
