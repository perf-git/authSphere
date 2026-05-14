import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { LogOut } from "lucide-react";
import LogoMark from "./LogoMark";
import { useAuth } from "../context/AuthContext";

export default function TopNav() {
  const { isAuthed, logout } = useAuth();

  return (
    <div className="sticky top-0 z-40 border-b border-white/5 bg-black/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="group inline-flex items-center gap-2">
          <LogoMark className="h-6 w-6" />
          <span className="text-sm font-semibold tracking-wide text-white/90 group-hover:text-white transition">
            AuthSphere
          </span>
        </Link>

        <div className="hidden items-center gap-6 text-sm text-white/60 md:flex">
          {["/login", "/register"].map((to) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `transition hover:text-white ${isActive ? "text-white" : ""}`
              }
            >
              {to === "/login" ? "Login" : "Sign up"}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {isAuthed ? (
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </motion.button>
          ) : (
            <Link to="/register" className="btn-neon text-sm">
              Sign up
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
