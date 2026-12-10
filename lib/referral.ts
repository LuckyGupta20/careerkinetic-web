// Browser helpers for the referral cookie set by /r/[code]
export function getReferralCookie(): string {
  if (typeof document === "undefined") return "";
  const m = document.cookie.match(/(?:^|;\s*)mbq_ref=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : "";
}

export function clearReferralCookie() {
  document.cookie = "mbq_ref=; Max-Age=0; path=/";
}