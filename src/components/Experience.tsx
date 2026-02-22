import { Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      role: "Artificial Intelligence Intern",
      company: "TANSAM Center of Excellence",
      period: "Feb 2026 – Present",
      description:
        "Developing AI-powered systems and machine learning models for real-world deployment. Focused on intelligent architecture design, optimization, and scalable implementation.",
      technologies: ["Python", "ML Systems", "Deep Learning", "Deployment"],
    },
    {
      role: "Data Analyst",
      company: "CodeAlpha",
      period: "Jul 2025 – Aug 2025",
      description:
        "Performed statistical modeling and exploratory analysis to generate actionable insights and predictive frameworks for business intelligence.",
      technologies: ["Python", "EDA", "Statistical Modeling", "Visualization"],
    },
    {
      role: "Java Developer",
      company: "Alfido Tech",
      period: "Jun 2025 – Jul 2025",
      description:
        "Built backend logic and optimized algorithmic systems with focus on performance, structure, and maintainability.",
      technologies: ["Java", "Backend Systems", "Algorithms", "Architecture"],
    },
    {
      role: "Human Resources Manager",
      company: "Lernx",
      period: "Apr 2025 – May 2025",
      description:
        "Led recruitment processes and operational optimization initiatives using structured workflow systems.",
      technologies: ["Process Optimization", "Team Management", "Analytics"],
    },
    {
      role: "Artificial Intelligence Programmer",
      company: "Elewayte",
      period: "Jun 2023 – Jul 2023",
      description:
        "Engineered AI models and automation pipelines focused on intelligent data processing workflows.",
      technologies: ["Python", "AI Models", "Automation", "Data Pipelines"],
    },
  ];

  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Experience
          </h2>
          <div className="w-16 h-[2px] bg-white/40 mx-auto"></div>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10"></div>

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-10 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Empty spacing */}
                <div className="md:w-1/2"></div>

                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-white rounded-full border-4 border-[#0f0f0f] transform -translate-x-1.5 md:-translate-x-2"></div>

                {/* Card */}
                <div className="md:w-1/2 ml-10 md:ml-0">
                  <div className="bg-[#161616] border border-white/10 rounded-xl p-8 transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-white/5">

                    {/* Header */}
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-6 h-6 text-white/70" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-gray-400">{exp.company}</p>
                        <p className="text-gray-500 text-sm">{exp.period}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 mb-6 leading-relaxed text-sm">
                      {exp.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-white/5 text-gray-300 rounded-full text-xs border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;