import { useState } from "react";
import { Github, ExternalLinkIcon, X } from "lucide-react";

interface Project {
  title: string;
  summary: string;
  description: string;
  techStack: string[];
  highlights: string[];
  github?: string;
  featured?: boolean;
}

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title:
        "AI-Driven Smart Tourism Crowd Prediction & Intelligent Redistribution System",
      summary:
        "Predictive and prescriptive AI system that forecasts tourist crowd surges and redistributes visitor flow.",
      description:
        "Designed a Smart Destination Intelligence Platform that predicts tourism crowd surges using ML models and dynamically recommends alternative destinations to prevent overcrowding. Built using a Predict → Analyze → Recommend workflow with scalable REST-based microservices architecture.",
      techStack: [
        "Python",
        "FastAPI",
        "Scikit-learn",
        "RandomForest",
        "Pandas",
        "REST APIs",
      ],
      highlights: [
        "Time-series crowd forecasting engine",
        "Overcrowding detection logic",
        "Intelligent redistribution system",
        "Microservice-based scalable architecture",
      ],
      featured: true,
    },
    {
      title: "AI College Database Management System",
      summary:
        "AI-powered database UI with intelligent querying capabilities.",
      description:
        "Built a structured database system integrated with natural language querying logic and optimized UI workflows.",
      techStack: ["HTML", "JavaScript", "AI Query Processing"],
      highlights: [
        "Natural language query interface",
        "Optimized structured data handling",
        "Interactive dashboard system",
      ],
    },
    {
      title: "Language Agnostic ChatBot",
      summary:
        "Multilingual chatbot with vector database integration.",
      description:
        "Developed a multilingual chatbot leveraging LLaMA-3 with Pinecone-based semantic vector search and scalable backend processing.",
      techStack: ["React", "FastAPI", "LLaMA-3", "Pinecone"],
      highlights: [
        "Multilingual response engine",
        "Vector-based semantic search",
        "Scalable backend design",
      ],
    },
    {
      title: "Toxic Comment Detection System",
      summary:
        "Real-time NLP moderation engine.",
      description:
        "Engineered a classification pipeline for detecting harmful content using optimized evaluation metrics and scalable moderation workflows.",
      techStack: ["Python", "NLP", "React", "Node"],
      highlights: [
        "Multi-class classification model",
        "Real-time moderation workflow",
        "Precision-recall optimization",
      ],
    },
  ];

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-16 h-[2px] bg-white/40 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Production-grade AI systems engineered for predictive intelligence and scalable deployment.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`flex flex-col justify-between min-h-[320px] rounded-xl border transition-all duration-300
              ${
                project.featured
                  ? "bg-[#161616] border-white/30 shadow-lg shadow-white/10"
                  : "bg-[#161616] border-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-white/5"
              }`}
            >
              <div className="p-8 space-y-4">
                {project.featured && (
                  <span className="text-xs text-white/60 uppercase tracking-widest">
                    Featured System
                  </span>
                )}

                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-white/5 text-gray-300 rounded-full text-xs border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-8 pb-8 flex gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="px-4 py-2 border border-white/10 hover:border-white/30 text-gray-300 hover:text-white rounded-lg text-sm flex items-center gap-2 transition"
                >
                  <ExternalLinkIcon size={16} />
                  View
                </button>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-white/10 hover:border-white/30 text-gray-300 hover:text-white rounded-lg text-sm flex items-center gap-2 transition"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#161616] rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-white/10">
            <div className="sticky top-0 bg-[#161616] border-b border-white/10 p-6 flex justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-400 mt-2">
                  {selectedProject.summary}
                </p>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">
                  Description
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-2">
                  Highlights
                </h4>
                <ul className="space-y-2 text-gray-300">
                  {selectedProject.highlights.map((h, i) => (
                    <li key={i}>• {h}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-2">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-white/5 text-gray-300 rounded-lg text-sm border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;