import {
  Globe,
  Zap,
  MessageCircle,
  Brain,
  Cpu,
  Code,
  Palette,
  Headphones,
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Modern, responsive websites built with cutting-edge technologies for maximum performance and user experience.',
    },
    {
      icon: Zap,
      title: 'Web Applications',
      description: 'Full-featured web apps with real-time capabilities, scalable architecture, and intuitive interfaces.',
    },
    {
      icon: MessageCircle,
      title: 'Telegram Bots',
      description: 'Intelligent automation bots for Telegram that streamline workflows and enhance communication.',
    },
    {
      icon: Brain,
      title: 'AI Solutions',
      description: 'Machine learning and AI integration for intelligent automation, data analysis, and predictive systems.',
    },
    {
      icon: Cpu,
      title: 'Automation Systems',
      description: 'Custom automation solutions that reduce manual work and improve operational efficiency.',
    },
    {
      icon: Code,
      title: 'API Development',
      description: 'Robust REST and GraphQL APIs designed for scalability, security, and seamless integration.',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, user-centered designs that combine aesthetics with functionality and accessibility.',
    },
    {
      icon: Headphones,
      title: 'Technical Consulting',
      description: 'Expert guidance on architecture, technology stack selection, and implementation strategies.',
    },
  ];

  return (
    <section id="services" className="relative py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="section-title">Services</h2>
          <p className="section-subtitle">
            Comprehensive solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="glass-dark p-8 rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-cyan-500/10 card-hover group"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-100 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
