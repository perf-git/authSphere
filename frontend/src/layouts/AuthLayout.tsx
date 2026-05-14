import { motion } from "framer-motion";
import AnimatedBackground from "../components/AnimatedBackground";
import TopNav from "../components/TopNav";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink-950">
      <AnimatedBackground />
      <TopNav />

      <div className="relative mx-auto flex max-w-6xl items-center justify-center px-4 py-10 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          className="w-full max-w-md"
        >
          <div className="glass rounded-3xl p-6 md:p-8">{children}</div>
          <div className="mt-6 text-center text-xs text-white/40">
            Futuristic glass UI • JWT • PostgreSQL • bcrypt
          </div>
        </motion.div>
      </div>
    </div>
  );
}

