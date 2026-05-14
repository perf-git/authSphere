import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Spinner from "./Spinner";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthed, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="grid min-h-screen place-items-center bg-ink-950 text-white">
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
          <Spinner />
          <div className="text-sm text-white/80">Loading secure session…</div>
        </div>
      </div>
    );
  }

  if (!isAuthed) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

