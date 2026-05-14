// AI-ish username suggestion generator (local, deterministic, no external calls)
// Goals: relevant to user's name, short/readable, modern/professional, varied formats.
//
// Allowed chars are aligned with backend validation: letters, numbers, underscore, dot.

function stripDiacritics(input: string) {
  // Normalize accents (e.g. "José" -> "Jose")
  return input.normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
}

function normalizeNameToParts(name: string): string[] {
  const cleaned = stripDiacritics(String(name || ""))
    .trim()
    // Keep letters/numbers/spaces; replace the rest with spaces
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

  if (!cleaned) return [];
  return cleaned.split(" ").filter(Boolean);
}

function hash32(s: string) {
  // Simple deterministic hash for stable numeric suffixes
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function clampLen(s: string, maxLen: number) {
  return s.length <= maxLen ? s : s.slice(0, maxLen);
}

function slugUsername(s: string) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9_.]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_+|_+$/g, "");
}

/**
 * Generate 3–4 smart username suggestions based on a Full Name.
 * - Handles: single names, extra spaces, special characters, diacritics.
 * - Avoids duplicates.
 */
export function generateUsernameSuggestions(name: string, seed = 0): string[] {
  const parts = normalizeNameToParts(name);
  if (!parts.length) return [];

  const first = parts[0];
  const last = parts.length > 1 ? parts[parts.length - 1] : "";
  const initials = parts.map((p) => p[0]).join("");

  const h = hash32(`${parts.join(" ")}|${seed}`);
  const num2 = String(h % 100).padStart(2, "0");
  const num3 = String(h % 1000).padStart(3, "0");

  // Build candidates (some may collapse to the same value after slug/truncation)
  const rawCandidates: string[] = [
    last ? `${first}${last}` : first,
    last ? `${first}_${num2}` : `${first}_${num2}`,
    last ? `${first[0]}${last}` : `${first}_${num3}`,
    last ? `${initials}${last}` : `${initials}_${num2}`,
    last ? `${first}_${last}_dev` : `${first}_dev`,
    last ? `${first}.${last}` : `${first}.${num2}`,
  ];

  const MAX_LEN = 24;
  const out: string[] = [];
  const seen = new Set<string>();

  for (const c of rawCandidates) {
    const slug = clampLen(slugUsername(c), MAX_LEN);
    if (!slug) continue;
    if (slug.length < 3) continue;
    if (seen.has(slug)) continue;
    seen.add(slug);
    out.push(slug);
    if (out.length >= 4) break;
  }

  // If we still have too few (very short/single-letter names), pad with safe variants.
  if (out.length < 3) {
    const base = clampLen(slugUsername(first || "user"), 18) || "user";
    const pad = [`${base}_${num2}`, `${base}_${num3}`, `${base}.dev`]
      .map((v) => clampLen(slugUsername(v), MAX_LEN))
      .filter((v) => v.length >= 3);
    for (const v of pad) {
      if (out.length >= 3) break;
      if (!seen.has(v)) {
        seen.add(v);
        out.push(v);
      }
    }
  }

  return out.slice(0, 4);
}

