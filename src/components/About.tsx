export default function About() {
  const skills = [
    'Full-Stack Development',
    'React & Next.js',
    'Python & Node.js',
    'Database Design',
    'Cloud Architecture',
    'AI Integration',
    'API Development',
    'DevOps & Docker',
  ];

  return (
    <section id="about" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="section-title">About AXION</h2>
          <p className="section-subtitle">
            Innovative digital solutions and cutting-edge technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="glass-dark p-8 rounded-2xl border border-cyan-500/20">
            <p className="text-slate-300 leading-relaxed mb-6 text-lg">
              AXION is a forward-thinking software development brand dedicated to creating innovative digital products that solve real-world problems. We specialize in building scalable applications, intelligent automation systems, and AI-powered solutions that help businesses transform and grow.
            </p>
            <p className="text-slate-400 leading-relaxed mb-6">
              With expertise spanning modern web technologies, cloud infrastructure, and artificial intelligence, we deliver comprehensive solutions that exceed expectations. Our approach combines strategic thinking with technical excellence to create digital products that matter.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Every project is an opportunity to push boundaries and create something extraordinary. From concept to deployment, we ensure quality, performance, and long-term success.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-cyan-400 mb-6">Core Expertise</h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill) => (
                  <div
                    key={skill}
                    className="glass-dark px-4 py-3 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all"
                  >
                    <p className="text-slate-200 font-medium text-sm">{skill}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-3 pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-cyan-400">100%</p>
                <p className="text-xs text-slate-400">Client Satisfaction</p>
              </div>
              <div className="text-center border-l border-r border-cyan-500/20">
                <p className="text-2xl font-bold text-cyan-400">24/7</p>
                <p className="text-xs text-slate-400">Support</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-cyan-400">2026</p>
                <p className="text-xs text-slate-400">Cutting Edge</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
