import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthLayout from "../layouts/AuthLayout";
import TextField from "../components/TextField";
import Spinner from "../components/Spinner";
import { useAuth, useRememberDefault } from "../context/AuthContext";
import React from "react";

export default function LoginPage() {
  const nav = useNavigate();
  const { login } = useAuth();
  const { remember, setRemember } = useRememberDefault();

  const [gmail, setGmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const canSubmit = gmail.length > 3 && password.length >= 1 && !loading;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const t = toast.loading("Signing you in…");
    try {
      await login({ gmail, password, rememberMe: remember });
      toast.success("Welcome back ✨", { id: t });
      nav("/");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Login failed", { id: t });
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-white">Login</h1>
        <p className="mt-1 text-sm text-white/55">
          Enter your Gmail and password to access your dashboard.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <TextField
          label="Gmail"
          value={gmail}
          onChange={setGmail}
          placeholder="your@gmail.com"
          type="email"
          autoComplete="email"
        />
        <TextField
          label="Password"
          value={password}
          onChange={setPassword}
          placeholder="••••••••"
          type="password"
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs text-white/60">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-white/5"
            />
            Remember me
          </label>

          <button
            type="button"
            onClick={() => toast("Forgot password UI only (wire up later).")}
            className="text-xs text-white/60 underline-offset-4 transition hover:text-white hover:underline"
          >
            Forgot password?
          </button>
        </div>

        <motion.button
          whileTap={{ scale: 0.99 }}
          disabled={!canSubmit}
          className="btn-neon w-full"
          type="submit"
        >
          <span className="relative z-10 inline-flex items-center justify-center gap-2">
            {loading ? <Spinner className="h-4 w-4" /> : null}
            {loading ? "Logging in…" : "Login"}
          </span>
        </motion.button>
      </form>

      <div className="mt-6 text-center text-sm text-white/55">
        Don’t have an account?{" "}
        <Link to="/register" className="text-white/85 underline-offset-4 hover:underline">
          Create one
        </Link>
      </div>
    </AuthLayout>
  );
}

