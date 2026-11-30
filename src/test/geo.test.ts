import { describe, expect, it } from "vitest";
import { countryFromHeaders } from "@/lib/geo";

const from = (h: Record<string, string>) => (n: string) => h[n];

describe("countryFromHeaders", () => {
  it("reads Netlify's base64 geo header", () => {
    const v = btoa(JSON.stringify({ country: { code: "ZA", name: "South Africa" } }));
    expect(countryFromHeaders(from({ "x-nf-geo": v }))).toBe("South Africa");
  });
  it("falls back to Cloudflare's country code", () => {
    expect(countryFromHeaders(from({ "cf-ipcountry": "DE" }))).toBe("Germany");
  });
  it("returns null for unknown or missing country", () => {
    expect(countryFromHeaders(from({ "cf-ipcountry": "XX" }))).toBeNull();
    expect(countryFromHeaders(from({}))).toBeNull();
  });
});
