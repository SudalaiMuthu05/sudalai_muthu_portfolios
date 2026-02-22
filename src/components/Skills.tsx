import {
  SiPython,
  SiJavascript,
  SiOpenjdk,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiSqlite,
  SiOracle,
  SiTensorflow,
  SiPytorch,
  SiLangchain,
  SiOpenai,
} from "react-icons/si";

import {
  FaBrain,
  FaRobot,
  FaProjectDiagram,
  FaServer
} from "react-icons/fa";



interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

interface SectionProps {
  title: string;
  items: SkillItem[];
}

const Section = ({ title, items }: SectionProps) => (
  <div className="mb-20">
    <h3 className="text-xl font-semibold text-cyan-400 mb-8 tracking-widest uppercase">
      {title}
    </h3>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {items.map((item, index) => (
        <div
          key={index}
          className="group flex flex-col items-center justify-center p-6 rounded-xl border border-cyan-500/20 bg-white/5 backdrop-blur-md hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] hover:-translate-y-2 transition-all duration-300"
        >
          <div className="group-hover:scale-110 transition-transform duration-300">
            {item.icon}
          </div>

          <p className="mt-4 text-sm text-gray-300 text-center">
            {item.name}
          </p>
        </div>
      ))}
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="px-10 py-24">

      <h2 className="text-4xl md:text-5xl font-bold text-white mb-20">
        Technical Arsenal
      </h2>

      {/* Core + Full Stack */}
      <Section
        title="Core Languages & Full Stack"
        items={[
          { name: "Python", icon: <SiPython size={28} color="#3776AB" /> },
          { name: "Java", icon: <SiOpenjdk size={28} color="#007396" /> },
          { name: "JavaScript", icon: <SiJavascript size={28} color="#F7DF1E" /> },
          { name: "React", icon: <SiReact size={28} color="#61DAFB" /> },
          { name: "Node.js", icon: <SiNodedotjs size={28} color="#339933" /> },
          { name: "Full Stack Architecture", icon: <FaProjectDiagram size={28} color="#00e5ff" /> },
        ]}
      />

      {/* AI / ML Stack */}
      <Section
        title="AI / ML Stack"
        items={[
          { name: "TensorFlow", icon: <SiTensorflow size={28} color="#FF6F00" /> },
          { name: "PyTorch", icon: <SiPytorch size={28} color="#EE4C2C" /> },
          { name: "Scikit-Learn", icon: <FaBrain size={28} color="#00e5ff" /> },
          { name: "NLP Systems", icon: <FaRobot size={28} color="#00e5ff" /> },
        ]}
      />

      {/* Databases */}
      <Section
        title="Databases"
        items={[
          { name: "MongoDB", icon: <SiMongodb size={28} color="#47A248" /> },
          { name: "PostgreSQL", icon: <SiPostgresql size={28} color="#336791" /> },
          { name: "SQLite", icon: <SiSqlite size={28} color="#003B57" /> },
          { name: "Oracle SQL", icon: <SiOracle size={28} color="#F80000" /> },
        ]}
      />

   <Section
  title="AI Tools & LLM Ecosystem"
  items={[
    {
      name: "ChatGPT / OpenAI",
      icon: <SiOpenai size={28} color="#10A37F" />,
    },
    {
      name: "Claude",
      icon: (
        <img
          src="https://cdn.simpleicons.org/anthropic"
          alt="Claude AI logo"
          className="w-7 h-7"
        />
      ),
    },
    {
      name: "Gemini",
      icon: (
        <img
          src="https://cdn.simpleicons.org/googlegemini"
          alt="Gemini AI logo"
          className="w-7 h-7"
        />
      ),
    },
    {
      name: "Perplexity",
      icon: (
        <img
          src="https://cdn.simpleicons.org/perplexity"
          alt="Perplexity AI logo"
          className="w-7 h-7"
        />
      ),
    },
  ]}
/>

      <Section
  title="Orchestration & Automation"
  items={[
    { name: "LangChain", icon: <SiLangchain size={28} color="#00e5ff" /> },
    {
      name: "Ollama",
      icon: (
        <img
          src="https://ollama.com/public/ollama.png"
          alt="Ollama logo"
          className="w-7 h-7 object-contain"
        />
      ),
    },
    {
      name: "n8n",
      icon: (
        <img
          src="https://n8n.io/favicon.ico"
          alt="n8n logo"
          className="w-7 h-7 object-contain"
        />
      ),
    },
    { name: "Workflow Automation", icon: <FaServer size={28} color="#00e5ff" /> },
  ]}
/>

    </section>
  );
};

export default Skills;