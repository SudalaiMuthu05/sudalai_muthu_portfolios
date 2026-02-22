import { motion } from "framer-motion";

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/5">

      <div className="max-w-7xl mx-auto px-10 py-4 flex items-center justify-between">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xl font-semibold text-white tracking-wide">
          SM
        </motion.div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10 font-body text-sm tracking-wide">

          {[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Projects", id: "projects" },
            // { name: "Services", id: "services" },
            { name: "Experience", id: "experience" },
            // { name: "Achievements", id: "achievements" },
            { name: "Contact", id: "contact" },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="relative group text-gray-300 hover:text-accent transition duration-300"
            >
              {item.name}

              {/* Animated underline */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

        </div>

      </div>

      {/* Bottom Accent Line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-accent/40 to-transparent"></div>

    </nav>
  );
};

export default Navigation;