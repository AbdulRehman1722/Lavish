import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div className="group relative p-8 md:p-10 bg-luxury-800 rounded-lg border border-luxury-700 hover:border-luxury-gold transition-all duration-500 cursor-pointer animate-fade-in-up hover:shadow-2xl hover:shadow-luxury-gold/20">
      <div className="flex items-start gap-6">
        <Icon className="w-12 h-12 text-luxury-gold flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
        <div>
          <h3 className="text-2xl font-semibold mb-3 text-white">
            {title}
          </h3>
          <p className="text-gray-400 font-light leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
