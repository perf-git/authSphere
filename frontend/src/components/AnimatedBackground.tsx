import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="bg-blob left-[-140px] top-[-160px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(168,85,247,0.9), rgba(168,85,247,0) 70%)",
        }}
        animate={{ x: [0, 60, 0], y: [0, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="bg-blob right-[-180px] top-[140px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(34,211,238,0.85), rgba(34,211,238,0) 70%)",
        }}
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="bg-blob left-[20%] bottom-[-220px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(59,130,246,0.9), rgba(59,130,246,0) 70%)",
        }}
        animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 opacity-[0.22] [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] [background-size:28px_28px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/0 to-black/50" />
    </div>
  );
}

