import { motion } from "framer-motion";

const Hero = () => {
  const scrollToProjects = () => {
    const section = document.getElementById("projects");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a] px-6 md:px-12 lg:px-20">

      {/* Subtle Floating White Glow */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
        className="absolute w-[700px] h-[700px] bg-white/5 blur-3xl rounded-full -top-40 -left-40"
      />

      <motion.div
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 25, ease: "easeInOut" }}
        className="absolute w-[600px] h-[600px] bg-white/5 blur-3xl rounded-full -bottom-40 -right-40"
      />

      <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center w-full">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <p className="text-gray-400 text-xs tracking-[0.3em] uppercase">
            Software Engineer (Developer, Researcher, Architect)
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight"
          >
            SUDALAI <br /> MUTHU S
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-gray-400 text-lg leading-relaxed max-w-xl"
          >
            Architecting production-grade AI systems that transform raw data
            into scalable decision intelligence.
            From algorithm design to deployment, I engineer systems built for performance.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToProjects}
            className="px-8 py-3 bg-white text-black font-semibold rounded-lg shadow-lg hover:bg-gray-200 transition"
          >
            Explore Projects
          </motion.button>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative w-80 h-80 md:w-96 md:h-96">

            {/* Subtle White Pulse Ring */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute inset-0 rounded-full border border-white/20"
            />

            {/* Soft Glow */}
            <div className="absolute inset-0 rounded-full bg-white blur-3xl opacity-10" />

            {/* Image */}
            <img
              src="/profile.jpg"
              alt="Sudalai Muthu"
              className="relative w-full h-full object-cover object-top rounded-full border border-white/20 shadow-[0_0_40px_rgba(255,255,255,0.15)]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;