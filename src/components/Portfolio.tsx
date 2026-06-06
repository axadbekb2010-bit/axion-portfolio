import { ExternalLink, Github } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      title: 'AI News Bot',
      description: 'Intelligent news aggregation bot powered by AI that curates and delivers personalized news updates.',
      tags: ['Python', 'AI/ML', 'Telegram API', 'NLP'],
      image: 'https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      title: 'Telegram Automation Platform',
      description: 'Complete automation platform for Telegram workflows with custom bots and integrations.',
      tags: ['Node.js', 'Telegram Bot API', 'Database', 'Webhooks'],
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      title: 'E-Commerce Website',
      description: 'Full-featured e-commerce platform with payment processing and inventory management.',
      tags: ['React', 'Next.js', 'Stripe', 'PostgreSQL'],
      image: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      title: 'Business Dashboard',
      description: 'Real-time analytics dashboard for business metrics and performance tracking.',
      tags: ['React', 'TypeScript', 'Chart.js', 'WebSocket'],
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      title: 'Custom CRM System',
      description: 'Enterprise CRM solution for customer relationship management and sales tracking.',
      tags: ['Next.js', 'PostgreSQL', 'Authentication', 'Real-time Sync'],
      image: 'https://images.pexels.com/photos/5807517/pexels-photo-5807517.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      title: 'Portfolio Website',
      description: 'Modern developer portfolio with showcase of projects and services.',
      tags: ['React', 'Tailwind CSS', 'Animations', 'Responsive'],
      image: 'https://images.pexels.com/photos/3682668/pexels-photo-3682668.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <section id="portfolio" className="relative py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="section-title">Portfolio</h2>
          <p className="section-subtitle">
            Featured projects showcasing innovation and technical excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="glass-dark rounded-xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500/50 card-hover flex flex-col group"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48 bg-gradient-to-br from-blue-900/40 to-cyan-900/20">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
              </div>

              {/* Project Info */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-slate-100 mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4 border-t border-cyan-500/20">
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-medium">
                    <ExternalLink size={16} />
                    Demo
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-slate-100 transition-colors text-sm font-medium">
                    <Github size={16} />
                    Code
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
