import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStartup Inc',
      content:
        'AXION transformed our vision into reality. Their innovative approach and attention to detail resulted in a product that exceeded our expectations. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager, Digital Solutions',
      content:
        'Working with AXION was a game-changer. They delivered a scalable solution that improved our efficiency by 40%. Their team is professional and responsive.',
      rating: 5,
    },
    {
      name: 'Emma Rodriguez',
      role: 'Founder, Creative Agency',
      content:
        'The quality of work and communication throughout the project was outstanding. AXION brought technical expertise and creative problem-solving to our challenging requirements.',
      rating: 5,
    },
  ];

  return (
    <section className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="section-title">Testimonials</h2>
          <p className="section-subtitle">
            Trusted by leading businesses and innovators
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="glass-dark p-8 rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all card-hover"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Testimonial */}
              <p className="text-slate-300 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="pt-4 border-t border-cyan-500/20">
                <p className="font-semibold text-slate-100">{testimonial.name}</p>
                <p className="text-sm text-cyan-400">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
