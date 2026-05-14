import { motion } from "framer-motion";
import { LogOut, Sparkles } from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
              <Sparkles className="h-4 w-4 text-cyan-200/80" />
              Premium Auth Dashboard
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">
              Welcome, {user?.full_name || "User"}
            </h1>
            <p className="mt-1 text-sm text-white/55">
              Your session is protected with JWT authentication.
            </p>
          </div>

          <motion.button
            whileTap={{ scale: 0.99 }}
            onClick={logout}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </motion.button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-5 shadow-neon">
            <div className="text-xs text-white/55">Profile</div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                <span className="text-xs text-white/55">Username</span>
                <span className="text-sm text-white/85">{user?.username}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                <span className="text-xs text-white/55">Gmail</span>
                <span className="text-sm text-white/85">{user?.gmail}</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="text-xs text-white/55">Security status</div>
            <div className="mt-3 space-y-3 text-sm text-white/70">
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                ✅ Passwords hashed with <span className="text-white/90">bcrypt</span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                ✅ Routes protected via <span className="text-white/90">JWT middleware</span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                ✅ Data stored in local <span className="text-white/90">PostgreSQL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
