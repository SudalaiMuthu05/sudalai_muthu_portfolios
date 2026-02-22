import { Brain, Database, Zap, Code, LineChart, Blocks } from "lucide-react";

const About = () => {
  const interests = [
    { icon: Brain, label: "AI & ML Systems" },
    { icon: Database, label: "Data Science" },
    { icon: Zap, label: "Automation" },
    { icon: Code, label: "Feature Engineering" },
    { icon: LineChart, label: "Predictive Modeling" },
    { icon: Blocks, label: "System Design" },
  ];

  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-16 h-[2px] bg-white/40 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div className="space-y-10">

            {/* Academic Card */}
            <div className="bg-[#161616] border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-white mb-4">
                Academic Foundation
              </h3>

              <div className="space-y-3 text-gray-300 text-sm">
                <p>
                  • B.Tech Information Technology  
                  <span className="text-gray-400"> — Panimalar Engineering College</span>
                </p>
                <p>
                  • Expected Graduation: 2027  
                  <span className="text-gray-400"> | CGPA: 8.88</span>
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-5 text-gray-300 leading-relaxed text-sm">
              <p>
                I design and build intelligent systems that solve structured,
                real-world problems at the intersection of AI, data, and automation.
              </p>

              <p>
                My focus lies in translating machine learning theory into scalable,
                production-ready decision systems — balancing optimization,
                interpretability, and efficiency.
              </p>

              <p>
                I operate with a strong execution mindset, emphasizing
                architecture clarity, system reliability, and measurable impact.
              </p>
            </div>

          </div>

          {/* Right Side – Interest Grid */}
          <div className="grid grid-cols-2 gap-6">
            {interests.map((item, index) => (
              <div
                key={index}
                className="bg-[#161616] border border-white/10 rounded-lg p-6 transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-white/5"
              >
                <item.icon className="w-7 h-7 text-white/70 mb-3" />
                <p className="text-gray-300 text-sm font-medium">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;