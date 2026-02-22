import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-16">
      <div className="max-w-6xl mx-auto px-6">

        <div className="flex flex-col items-center space-y-8">

          {/* Name */}
          <div className="text-3xl font-semibold text-white tracking-wide">
            SUDALAI MUTHU S
          </div>

          {/* Tagline */}
          <p className="text-gray-400 text-center max-w-md text-sm">
            Engineering intelligent systems with scalable architecture and production clarity.
          </p>

          {/* Social Icons */}
          <div className="flex gap-6">
            <a
              href="https://github.com/SudalaiMuthu05"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-[#161616] border border-white/10 rounded-lg flex items-center justify-center transition-all duration-300 hover:border-white/30 hover:bg-white/5"
            >
              <Github className="w-5 h-5 text-white/70" />
            </a>

            <a
              href="https://www.linkedin.com/in/ssudalaimuthu2005/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-[#161616] border border-white/10 rounded-lg flex items-center justify-center transition-all duration-300 hover:border-white/30 hover:bg-white/5"
            >
              <Linkedin className="w-5 h-5 text-white/70" />
            </a>

            <a
              href="mailto:sudalaimuthu@example.com"
              className="w-12 h-12 bg-[#161616] border border-white/10 rounded-lg flex items-center justify-center transition-all duration-300 hover:border-white/30 hover:bg-white/5"
            >
              <Mail className="w-5 h-5 text-white/70" />
            </a>
          </div>

          {/* Divider */}
          <div className="w-full border-t border-white/10 pt-6 text-center">
            <p className="text-gray-500 text-sm">
              {currentYear} SUDALAI MUTHU S. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;