import { clsx } from "clsx";

function scorePassword(password: string) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return Math.min(score, 6);
}

const labels = ["Very weak", "Weak", "Okay", "Good", "Strong", "Elite"];

export default function PasswordStrength({ password }: { password: string }) {
  const score = scorePassword(password);
  const pct = (score / 6) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-white/55">Password strength</span>
        <span className="text-white/70">{labels[Math.max(0, score - 1)] || "—"}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className={clsx(
            "h-full rounded-full transition-all",
            score <= 2 && "bg-rose-400",
            score === 3 && "bg-amber-300",
            score === 4 && "bg-emerald-300",
            score >= 5 && "bg-cyan-300"
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="grid grid-cols-2 gap-2 text-[11px] text-white/55">
        <div className={clsx(password.length >= 8 && "text-emerald-200")}>• 8+ characters</div>
        <div className={clsx(/[A-Z]/.test(password) && "text-emerald-200")}>• Uppercase</div>
        <div className={clsx(/[0-9]/.test(password) && "text-emerald-200")}>• Number</div>
        <div className={clsx(/[^A-Za-z0-9]/.test(password) && "text-emerald-200")}>• Symbol</div>
      </div>
    </div>
  );
}
