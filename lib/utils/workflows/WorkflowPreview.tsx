"use client";
import { motion } from "framer-motion";

export function WorkflowPreview({ src }: { src: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 120 }}
      className="glow-hover rounded-xl border border-white/10 bg-black/40 p-4"
    >
      <img
        src={src}
        alt="Workflow preview"
        className="w-full opacity-90"
      />
    </motion.div>
  );
}
