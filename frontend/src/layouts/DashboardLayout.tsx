import { motion } from "framer-motion";
import { LayoutDashboard, Shield, User2 } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedBackground from "../components/AnimatedBackground";
import LogoMark from "../components/LogoMark";
import { useAuth } from "../context/AuthContext";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-ink-950">
      <AnimatedBackground />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-6 md:grid-cols-[280px_1fr] md:py-10">
        <motion.aside
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          className="glass sticky top-6 h-fit rounded-3xl p-5 md:top-10"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
              <LogoMark className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white/90">AuthSphere</div>
              <div className="text-xs text-white/50">Secure Dashboard</div>
            </div>
          </div>

          <div className="mt-5 grid gap-2">
            <Link
              to="/"
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/85 transition hover:bg-white/10"
            >
              <LayoutDashboard className="h-4 w-4 text-cyan-200/80" />
              Dashboard
            </Link>
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
              <User2 className="h-4 w-4 text-purple-200/80" />
              {user?.username || "user"}
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
              <Shield className="h-4 w-4 text-blue-200/80" />
              JWT Protected
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-4">
            <div className="text-xs text-white/55">Signed in as</div>
            <div className="mt-1 text-sm font-medium text-white/90">{user?.full_name || "—"}</div>
            <div className="mt-1 text-xs text-white/50">{user?.gmail || "—"}</div>
          </div>
        </motion.aside>

        <motion.main
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          className="glass rounded-3xl p-6 md:p-8"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
