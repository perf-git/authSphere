// "Llama-inspired" username suggestions (local + deterministic-ish).
// No external AI dependency required.

const adjectives = [
  "nova",
  "neon",
  "lunar",
  "astro",
  "cipher",
  "glow",
  "prime",
  "velvet",
  "quantum",
  "aura",
];

function normalizeBase(username) {
  return String(username || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 18);
}

function generateUsernameSuggestions(username, count = 3) {
  const base = normalizeBase(username) || "user";
  const now = Date.now();

  const suggestions = [];
  for (let i = 0; i < count; i += 1) {
    const adj = adjectives[(now + i * 13) % adjectives.length];
    const num = String((now + i * 997) % 10000).padStart(4, "0");
    suggestions.push(`${base}_${adj}${num}`);
  }

  return Array.from(new Set(suggestions)).slice(0, count);
}

module.exports = { generateUsernameSuggestions };

