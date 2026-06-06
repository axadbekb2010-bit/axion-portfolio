import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-cyan-500/20 py-12 px-4 bg-slate-950/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-8 rounded-lg bg-gradient-to-br from-cyan-500 via-blue-600 to-blue-700 flex items-center justify-center font-bold text-white text-sm">
                AX
              </div>
              <span className="text-lg font-bold gradient-text">AXION</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Building innovative digital solutions and transforming businesses through technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-slate-100 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Services', 'Portfolio', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-slate-100 mb-4">Services</h4>
            <ul className="space-y-2">
              {['Web Development', 'AI Solutions', 'Automation', 'Consulting'].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-slate-100 mb-4">Connect</h4>
            <div className="flex gap-4 mb-4">
              <a
                href="https://github.com"
                className="btn-icon text-slate-400 hover:text-cyan-400 border border-slate-700 hover:border-cyan-500/50"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={18} />
              </a>
              <a
                href="https://linkedin.com"
                className="btn-icon text-slate-400 hover:text-cyan-400 border border-slate-700 hover:border-cyan-500/50"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:hello@axion.dev"
                className="btn-icon text-slate-400 hover:text-cyan-400 border border-slate-700 hover:border-cyan-500/50"
              >
                <Mail size={18} />
              </a>
            </div>
            <p className="text-slate-400 text-sm">hello@axion.dev</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-cyan-500/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} AXION. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-slate-500 hover:text-cyan-400 transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-cyan-400 transition-colors text-sm"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        {/* Back to top button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors text-sm font-medium"
          >
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}

