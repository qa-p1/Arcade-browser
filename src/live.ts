// Live results on selected text: when the selection looks like an amount, a quantity or a date, the "Arcade" entry
// on the selection's menu shows the answer ("Arcade: 5 mi = 8.05 km"), from a running app's quick answer (Link
// `live`, through the helper's `answer`). The extension knows no converters; it only decides which selections are
// worth asking about, so ordinary text never leaves the page.

/** From the selection changing to the menu entry showing the answer (PLAN §4.7). */
export const LIVE_BUDGET_MS = 150;
/** What the helper may spend of it; the rest is messaging and the menu update. */
export const HELPER_BUDGET_MS = 110;
/** The selection menu's title without an answer (`%s` is the selected text). */
export const SELECTION_TITLE = 'Arcade: “%s”';

const DAY_WORDS = new Set(['today', 'tomorrow', 'yesterday']);

/** Whether a selection may have a quick answer: one short line with a digit (or a day word). */
export function mayAnswer(text: string): boolean {
  const t = text.trim();
  if (!t || t.length > 60 || /[\r\n]/.test(t)) return false;
  return /\d/.test(t) || DAY_WORDS.has(t.toLowerCase());
}

/** The selection menu's title for an answer, or the plain title. Ampersands are doubled: Chromium reads one as an
 * access-key marker. */
export function liveTitle(answer: string | null | undefined): string {
  const a = answer?.trim();
  if (!a) return SELECTION_TITLE;
  const short = a.length > 70 ? `${a.slice(0, 69)}…` : a;
  return `Arcade: ${short.replaceAll('&', '&&')}`;
}

/** The browser's name as people know it, for the helper's ping ("Connected" in Arcade Tools): Firefox-family
 * browsers say it themselves; Chromium browsers through their brand list, Brave through `navigator.brave`. */
export function browserName(info: { firefoxName?: string; brands?: { brand: string }[]; brave?: boolean }): string {
  if (info.firefoxName) return info.firefoxName;
  if (info.brave) return 'Brave';
  const brands = (info.brands ?? []).map((b) => b.brand).filter((b) => !/not.?a.?brand/i.test(b));
  for (const known of ['Microsoft Edge', 'Google Chrome', 'Brave', 'Opera', 'Vivaldi']) if (brands.includes(known)) return known;
  return brands.find((b) => b !== 'Chromium') ?? 'Chromium';
}
