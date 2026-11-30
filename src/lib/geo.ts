/** Silent country detection for contact forms. Visitors never see or fill in a country field. */

type HeaderGetter = (name: string) => string | undefined | null;

/** Two-letter country code → English country name ("ZA" → "South Africa"). */
export function countryName(code: string): string {
  const c = code.trim().toUpperCase();
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(c) ?? c;
  } catch {
    return c;
  }
}

/** Reads the visitor's country from hosting geo headers (Netlify, Cloudflare, Vercel). Null when none is present. */
export function countryFromHeaders(get: HeaderGetter): string | null {
  const nf = get("x-nf-geo");
  if (nf) {
    for (const raw of [nf, safeBase64(nf)]) {
      try {
        const geo = JSON.parse(raw ?? "") as { country?: { code?: string; name?: string } };
        if (geo.country?.name) return geo.country.name;
        if (geo.country?.code) return countryName(geo.country.code);
      } catch { /* try next form */ }
    }
  }
  for (const h of ["x-country", "cf-ipcountry", "x-vercel-ip-country"]) {
    const code = get(h)?.trim();
    if (code && /^[A-Za-z]{2}$/.test(code) && !["XX", "T1"].includes(code.toUpperCase())) return countryName(code);
  }
  return null;
}

function safeBase64(v: string): string | null {
  try {
    return atob(v);
  } catch {
    return null;
  }
}

/** Browser time zone, e.g. "Africa/Johannesburg" — a backup hint when no geo header arrives. */
export function browserTimezone(): string | undefined {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || undefined;
  } catch {
    return undefined;
  }
}
