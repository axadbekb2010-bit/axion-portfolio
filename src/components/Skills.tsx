import { useEffect, useState } from 'react';

export default function Skills() {
  const [animateSkills, setAnimateSkills] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateSkills(true);
        }
      },
      { threshold: 0.5 }
    );

    const skillsSection = document.getElementById('skills');
    if (skillsSection) observer.observe(skillsSection);

    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: 'HTML/CSS', level: 95 },
    { name: 'JavaScript', level: 92 },
    { name: 'TypeScript', level: 90 },
    { name: 'React', level: 94 },
    { name: 'Next.js', level: 88 },
    { name: 'Python', level: 85 },
    { name: 'Node.js', level: 89 },
    { name: 'PostgreSQL', level: 87 },
    { name: 'Docker', level: 84 },
    { name: 'AI & ML', level: 82 },
  ];

  return (
    <section id="skills" className="relative py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle">
            Technical proficiencies across modern development stacks
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between items-center mb-2">
                <label className="font-semibold text-slate-200">{skill.name}</label>
                <span className="text-sm text-cyan-400 font-bold">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{
                    width: animateSkills ? `${skill.level}%` : '0%',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Technology categories */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="glass-dark p-6 rounded-xl border border-cyan-500/20">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Frontend</h3>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>React & Next.js</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>State Management</li>
              <li>Performance Optimization</li>
            </ul>
          </div>

          <div className="glass-dark p-6 rounded-xl border border-cyan-500/20">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Backend</h3>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>Node.js & Express</li>
              <li>Python & FastAPI</li>
              <li>RESTful APIs</li>
              <li>Authentication</li>
              <li>Database Design</li>
            </ul>
          </div>

          <div className="glass-dark p-6 rounded-xl border border-cyan-500/20">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">DevOps & AI</h3>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>Docker & Kubernetes</li>
              <li>Cloud Deployment</li>
              <li>CI/CD Pipelines</li>
              <li>Machine Learning</li>
              <li>AI Integration</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
