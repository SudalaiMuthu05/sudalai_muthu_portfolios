import { Trophy, Award, Star, Target } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: "Smart India Hackathon 2025",
      subtitle: "Finalist",
      description:
        "Selected as a finalist in the national-level Smart India Hackathon, competing among top engineering teams across India.",
    },
    {
      icon: Award,
      title: "Google Hackathon",
      subtitle: "Top 3 – Full Stack Project",
      description:
        "Secured Top 3 position for engineering a scalable full-stack system with performance-focused architecture.",
    },
    {
      icon: Star,
      title: "International Conference",
      subtitle: "Research Recognition",
      description:
        "Recognized at international conferences for contributions to AI system design and intelligent modeling frameworks.",
    },
    {
      icon: Target,
      title: "Code-A-Thon",
      subtitle: "Top 10 – NLP System",
      description:
        "Ranked Top 10 for developing a real-time Toxic Comment Detection system with optimized NLP classification.",
    },
  ];

  return (
    <section id="achievements" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Achievements
          </h2>
          <div className="w-16 h-[2px] bg-white/40 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Recognition across national competitions and AI-driven system design challenges.
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-2 gap-10">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-[#161616] border border-white/10 rounded-xl p-8 transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-white/5"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                  <achievement.icon className="w-7 h-7 text-white/70" />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-400 font-medium mb-3">
                    {achievement.subtitle}
                  </p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          <div>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              5+
            </div>
            <div className="text-gray-400 text-sm">Internships</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              10+
            </div>
            <div className="text-gray-400 text-sm">Projects</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              4+
            </div>
            <div className="text-gray-400 text-sm">Awards</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              8.88
            </div>
            <div className="text-gray-400 text-sm">CGPA</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Achievements;