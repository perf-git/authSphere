import React from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthLayout from "../layouts/AuthLayout";
import TextField from "../components/TextField";
import PasswordStrength from "../components/PasswordStrength";
import Spinner from "../components/Spinner";
import { api } from "../lib/api";

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function validateUsername(v: string) {
  if (v.length < 3) return "Min 3 chars";
  if (v.length > 24) return "Max 24 chars";
  if (!/^[a-zA-Z0-9_]+$/.test(v)) return "Only letters, numbers, _";
  return "";
}

function validatePassword(v: string) {
  if (!v) return "Password required";
  if (v.length < 8) return "Min 8 characters";
  if (!/[A-Z]/.test(v)) return "Add 1 uppercase letter";
  if (!/[a-z]/.test(v)) return "Add 1 lowercase letter";
  if (!/[0-9]/.test(v)) return "Add 1 number";
  // Symbols are optional on backend; keep optional here too.
  return "";
}

export default function RegisterPage() {
  const nav = useNavigate();

  const [fullName, setFullName] = React.useState("");
  const [username, setUsername] = React.useState("");
  const [gmail, setGmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const [usernameExists, setUsernameExists] = React.useState(false);
  const [gmailExists, setGmailExists] = React.useState(false);
  const [suggestions, setSuggestions] = React.useState<string[]>([]);
  const [serverFieldErrors, setServerFieldErrors] = React.useState<Record<string, string>>({});

  const fullNameErr = fullName.trim().length >= 2 ? "" : "Enter your full name";
  const usernameErr = username ? validateUsername(username) : "Username required";
  const gmailErr = gmail ? (isEmail(gmail) ? "" : "Invalid email") : "Gmail required";
  const passwordErr = validatePassword(password);
  const confirmErr = confirm ? (confirm === password ? "" : "Passwords don’t match") : "Confirm password";

  const canSubmit =
    !loading &&
    !fullNameErr &&
    !usernameErr &&
    !gmailErr &&
    !passwordErr &&
    !confirmErr &&
    !usernameExists &&
    !gmailExists &&
    password.length >= 8;

  // Real-time uniqueness check (debounced)
  React.useEffect(() => {
    const t = setTimeout(async () => {
      setSuggestions([]);
      if (!username && !gmail) return;
      try {
        const { data } = await api.get("/api/auth/check", { params: { username, gmail } });
        setUsernameExists(!!data.usernameExists);
        setGmailExists(!!data.gmailExists);
        if (data.usernameExists && username) {
          const s = await api.get("/api/auth/suggestions", { params: { username } });
          setSuggestions(s.data.suggestions || []);
        }
      } catch {
        // ignore
      }
    }, 500);
    return () => clearTimeout(t);
  }, [username, gmail]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setServerFieldErrors({});
    const t = toast.loading("Creating your account…");
    try {
      await api.post("/api/auth/register", { fullName, username, gmail, password });
      toast.success("Account created! Redirecting to login…", { id: t });
      setTimeout(() => nav("/login"), 700);
    } catch (err: any) {
      const data = err?.response?.data;
      if (data?.code === "USERNAME_EXISTS" && Array.isArray(data.suggestions)) {
        setSuggestions(data.suggestions);
      }
      if (Array.isArray(data?.errors) && data.errors.length) {
        const map: Record<string, string> = {};
        for (const e of data.errors) {
          if (e?.field && e?.message) map[String(e.field)] = String(e.message);
        }
        setServerFieldErrors(map);
        toast.error(data.errors[0]?.message || "Validation failed", { id: t });
      } else {
        toast.error(data?.message || "Registration failed", { id: t });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-white">Create account</h1>
        <p className="mt-1 text-sm text-white/55">
          A premium, secure login system powered by JWT + PostgreSQL.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <TextField
          label="Full Name"
          value={fullName}
          onChange={setFullName}
          placeholder="your name"
          error={serverFieldErrors.fullName || (fullName && fullNameErr ? fullNameErr : "")}
          autoComplete="name"
        />
        <TextField
          label="Username"
          value={username}
          onChange={setUsername}
          placeholder="your name "
          error={
            serverFieldErrors.username ||
            (username ? usernameErr || (usernameExists ? "Username already exists" : "") : "")
          }
          autoComplete="username"
        />

        {suggestions.length ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-3"
          >
            <div className="text-xs text-white/60">Llama suggestions</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setUsername(s);
                    setSuggestions([]);
                    toast.success("Suggestion applied");
                  }}
                  className="rounded-xl border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-white/80 transition hover:bg-white/10"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}

        <TextField
          label="Gmail"
          value={gmail}
          onChange={setGmail}
          placeholder="you@gmail.com"
          type="email"
          error={
            serverFieldErrors.gmail ||
            (gmail ? gmailErr || (gmailExists ? "Gmail already exists" : "") : "")
          }
          autoComplete="email"
        />
        <TextField
          label="Password"
          value={password}
          onChange={setPassword}
          placeholder="••••••••"
          type="password"
          error={serverFieldErrors.password || (password ? passwordErr : "")}
          autoComplete="new-password"
        />
        <PasswordStrength password={password} />
        <TextField
          label="Confirm Password"
          value={confirm}
          onChange={setConfirm}
          placeholder="••••••••"
          type="password"
          error={confirm ? confirmErr : ""}
          autoComplete="new-password"
        />

        <motion.button whileTap={{ scale: 0.99 }} disabled={!canSubmit} className="btn-neon w-full" type="submit">
          <span className="relative z-10 inline-flex items-center justify-center gap-2">
            {loading ? <Spinner className="h-4 w-4" /> : null}
            {loading ? "Creating…" : "Create account"}
          </span>
        </motion.button>
      </form>

      <div className="mt-6 text-center text-sm text-white/55">
        Already have an account?{" "}
        <Link to="/login" className="text-white/85 underline-offset-4 hover:underline">
          Login
        </Link>
      </div>
    </AuthLayout>
  );
}
