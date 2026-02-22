import { Brain, Globe, BarChart3 } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Brain,
      title: "AI / ML System Engineering",
      description:
        "Designing production-grade predictive and intelligent systems with a focus on scalability, optimization, and deployment reliability.",
      features: [
        "End-to-end ML pipeline design",
        "NLP & intelligent classification systems",
        "Model optimization & evaluation tuning",
        "Deployment-ready architectures",
      ],
    },
    {
      icon: Globe,
      title: "Full-Stack Application Development",
      description:
        "Building scalable web systems that integrate structured backend logic with modern, high-performance frontend interfaces.",
      features: [
        "React + Node architecture",
        "RESTful API engineering",
        "Database schema design",
        "Performance-optimized UI systems",
      ],
    },
    {
      icon: BarChart3,
      title: "Data Intelligence & Predictive Modeling",
      description:
        "Transforming raw datasets into structured decision intelligence through statistical modeling and analytical system design.",
      features: [
        "Advanced statistical modeling",
        "Predictive forecasting systems",
        "Business-focused analytics pipelines",
        "Visualization & reporting dashboards",
      ],
    },
  ];

  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Services
          </h2>
          <div className="w-16 h-[2px] bg-white/40 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Engineering scalable AI systems and structured software architectures
            for real-world deployment.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#161616] border border-white/10 rounded-xl p-8 transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-white/5"
            >
              {/* Icon */}
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center">
                  <service.icon className="w-8 h-8 text-white/70" />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-4 text-center">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-6 leading-relaxed text-center text-sm">
                {service.description}
              </p>

              {/* Features */}
              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="flex items-start text-sm text-gray-300"
                  >
                    <span className="text-white/50 mr-2">•</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;