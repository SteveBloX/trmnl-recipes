// Le champ `iso_codes` de l'API UNESCO n'a pas un format stable : tantôt
// "AU", tantôt "ES,FR", tantôt une chaîne JSON littérale comme `["AU"]` ou
// `["ES", "FR"]` (vu sur Kakadu, Mont Huangshan, Pyrénées - Mont Perdu...,
// soit ~15 % des sites naturels). Découper sur la virgule donnait des codes
// comme `["AU"]`, que Intl.DisplayNames rejette en levant `invalid_argument`
// — ce qui a fait échouer 5 tirages de suite le 22/10/2026. On extrait donc
// les codes pays (2 lettres) quel que soit le format.
export function parseIsoCodes(raw: unknown): string[] {
  const source = Array.isArray(raw) ? raw.join(",") : String(raw ?? "");
  const matches = source.match(/[A-Za-z]{2}/g) ?? [];
  return [...new Set(matches.map((c) => c.toUpperCase()))];
}
