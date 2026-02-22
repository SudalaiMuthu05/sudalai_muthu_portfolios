import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  onClick?: () => void;
}

const Button = ({ children, onClick }: Props) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative px-8 py-3 font-semibold tracking-wide text-black bg-accent rounded-md shadow-glow overflow-hidden"
    >
      {children}
    </motion.button>
  );
};

export default Button;