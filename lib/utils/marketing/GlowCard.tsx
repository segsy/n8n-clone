import { motion } from "framer-motion";

export function GlowCard({ children }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="relative rounded-2xl bg-white/[0.04] border border-white/10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 opacity-0 hover:opacity-100 transition-opacity blur-xl" />
      <div className="relative p-6">{children}</div>
    </motion.div>
  );
}
