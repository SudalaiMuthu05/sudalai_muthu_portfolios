import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";

const ResumeBar = () => {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="fixed bottom-0 left-0 w-full bg-[#111111]/90 backdrop-blur-md border-t border-white/10 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Left Content */}
        <div className="flex items-center gap-3">
          <FileText className="text-white/70" size={20} />
          <p className="text-sm text-gray-300">
            Interested in exploring my full technical profile?
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">

          <a
            href="/resume/Sudalai_Muthu_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 border border-white/20 text-white text-sm font-medium rounded-lg hover:border-white/40 hover:bg-white/5 transition"
          >
            View Resume
          </a>

          <a
            href="/resume/Sudalai_Muthu_Resume.pdf"
            download
            className="px-5 py-2 bg-white text-black text-sm font-semibold rounded-lg flex items-center gap-2 hover:bg-gray-200 transition"
          >
            <Download size={16} />
            Download
          </a>

        </div>
      </div>
    </motion.div>
  );
};

export default ResumeBar;