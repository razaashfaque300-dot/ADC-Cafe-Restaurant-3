import { categories, type MenuItem } from "../data/menu";

/* Map category id -> readable label for searching */
const catLabel: Record<string, string> = Object.fromEntries(
  categories.map((c) => [c.id, c.label.toLowerCase()])
);

/* Common synonyms / alternate spellings customers might type */
const synonyms: Record<string, string[]> = {
  chicken: ["chiken", "chikan", "murgh", "murg", "checken"],
  paneer: ["panner", "panir", "cottage cheese"],
  biryani: ["biriyani", "biryhani", "briyani", "biriani", "biryai"],
  mutton: ["muton", "lamb", "gosht", "bakra"],
  noodles: ["noodle", "noddles", "chowmein", "chow mein", "hakka"],
  rice: ["ricee", "riz"],
  schezwan: ["schezuan", "shezwan", "szechuan", "sechwan"],
  manchurian: ["manchuria", "manchurin", "manchurian"],
  sandwich: ["sandwitch", "sandwhich", "sandwic"],
  coffee: ["cofee", "coffe", "coffee"],
  omelette: ["omlet", "omelet", "omlette"],
  paratha: ["paratta", "prantha", "parota"],
  masala: ["masaala", "masalla"],
  veg: ["vegetarian", "vegetable"],
  nonveg: ["non veg", "non-veg", "nonvegetarian"],
  soup: ["shorba", "soop"],
  egg: ["anda", "eggs"],
  pakora: ["pakoda", "bhajiya", "bhaji"],
  lollipop: ["lolypop", "lollypop"],
};

/* Levenshtein distance for typo tolerance */
function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();

/* Expand a token into itself + any canonical synonym match */
function expandToken(token: string): string[] {
  const out = new Set<string>([token]);
  for (const [canonical, alts] of Object.entries(synonyms)) {
    if (token === canonical || alts.includes(token)) {
      out.add(canonical);
      alts.forEach((a) => out.add(a));
    }
  }
  return [...out];
}

/* Does a single search token match this item? (with typo tolerance) */
function tokenMatches(token: string, haystack: string, words: string[]): boolean {
  const variants = expandToken(token);
  for (const v of variants) {
    if (v.length === 0) continue;
    // direct substring match anywhere
    if (haystack.includes(v)) return true;
    // fuzzy match against individual words (typo tolerance)
    const tol = v.length <= 3 ? 0 : v.length <= 5 ? 1 : 2;
    for (const w of words) {
      if (w.includes(v)) return true;
      if (Math.abs(w.length - v.length) <= tol && levenshtein(w, v) <= tol) return true;
    }
  }
  return false;
}

/* Public: filter menu by a free-text query. Every typed word must match (AND). */
export function searchMenu(items: MenuItem[], query: string): MenuItem[] {
  const q = norm(query);
  if (!q) return items;

  const tokens = q.split(" ").filter(Boolean);

  return items.filter((item) => {
    const haystack = norm(
      `${item.name} ${item.desc ?? ""} ${catLabel[item.category] ?? ""} ${item.tag ?? ""} ${
        item.veg ? "veg vegetarian" : "non veg nonveg non-veg"
      }`
    );
    const words = haystack.split(" ").filter(Boolean);
    return tokens.every((t) => tokenMatches(t, haystack, words));
  });
}
