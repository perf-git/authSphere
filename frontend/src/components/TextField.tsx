import { Eye, EyeOff } from "lucide-react";
import React from "react";

type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: "text" | "email" | "password";
  error?: string;
  right?: React.ReactNode;
  autoComplete?: string;
};

export default function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  right,
  autoComplete,
}: Props) {
  const [show, setShow] = React.useState(false);
  const actualType = type === "password" ? (show ? "text" : "password") : type;

  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <label className="text-xs font-medium text-white/70">{label}</label>
        {error ? <span className="text-[11px] text-rose-300">{error}</span> : null}
      </div>

      <div className="relative">
        <input
          className="input pr-12"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          type={actualType}
          autoComplete={autoComplete}
        />

        <div className="absolute inset-y-0 right-2 flex items-center gap-1">
          {right}
          {type === "password" ? (
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="rounded-lg p-2 text-white/45 transition hover:bg-white/10 hover:text-white"
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

