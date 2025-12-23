import { Clock } from 'lucide-react';

export function PeakHours() {
  return (
    <section className="section-padding bg-luxury-900">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in-up">
              Evenings Fill Fast
            </h2>
            <p className="text-xl text-gray-400 font-light mb-8 animate-fade-in-up leading-relaxed">
              Our most in-demand time slot is 8 PM, our busiest hour. Slots fill quickly.
            </p>
            <p className="text-lg text-gray-300 animate-fade-in-up">
              Book your appointment now to secure your preferred time.
            </p>
          </div>

          <div className="animate-fade-in-up">
            <div className="bg-luxury-800 rounded-lg p-8 border border-luxury-700">
              <div className="space-y-6">
                {[
                  { time: '5:00 PM - 7:00 PM', status: 'Available', color: 'green' },
                  { time: '8:00 PM - 9:00 PM', status: 'Limited Slots', color: 'yellow' },
                  { time: '9:00 PM - 10:00 PM', status: 'Filling Fast', color: 'red' },
                ].map((slot, index) => (
                  <div key={index} className="flex items-center justify-between pb-6 border-b border-luxury-700 last:border-0 last:pb-0">
                    <div className="flex items-center gap-4">
                      <Clock className="w-5 h-5 text-luxury-gold" />
                      <span className="text-lg text-gray-200 font-medium">
                        {slot.time}
                      </span>
                    </div>
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        slot.color === 'green'
                          ? 'bg-green-900/30 text-green-300'
                          : slot.color === 'yellow'
                            ? 'bg-yellow-900/30 text-yellow-300'
                            : 'bg-red-900/30 text-red-300'
                      }`}
                    >
                      {slot.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
