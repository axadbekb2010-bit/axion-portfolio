import { ArrowRight, ExternalLink } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 pb-20 px-4">
      <div className="absolute inset-0 gradient-overlay" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Building Digital</span>
            <br />
            <span className="text-slate-100">Solutions for the Future</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            AXION develops modern websites, web applications, automation systems, bots, AI-powered solutions, and custom software that drive innovation and growth.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-slide-in">
          <button className="btn-primary flex items-center gap-2 group">
            View Projects
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={scrollToContact}
            className="btn-secondary flex items-center gap-2"
          >
            Contact Me
            <ExternalLink size={20} />
          </button>
        </div>

        {/* Featured stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto mb-16">
          <div className="glass-dark p-6 rounded-lg">
            <p className="text-3xl font-bold text-cyan-400">50+</p>
            <p className="text-sm text-slate-400 mt-2">Projects Completed</p>
          </div>
          <div className="glass-dark p-6 rounded-lg">
            <p className="text-3xl font-bold text-cyan-400">30+</p>
            <p className="text-sm text-slate-400 mt-2">Happy Clients</p>
          </div>
          <div className="glass-dark p-6 rounded-lg">
            <p className="text-3xl font-bold text-cyan-400">8+</p>
            <p className="text-sm text-slate-400 mt-2">Years Experience</p>
          </div>
        </div>

        {/* Hero image placeholder */}
        <div className="relative w-full max-w-3xl mx-auto aspect-video rounded-2xl overflow-hidden glass-dark border-2 border-cyan-500/30 hover-glow">
          <div className="w-full h-full bg-gradient-to-br from-blue-900/40 via-cyan-900/20 to-slate-900/40 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                </svg>
              </div>
              <p className="text-slate-300">Premium Development Showcase</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
