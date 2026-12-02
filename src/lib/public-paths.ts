import { isArticlePath } from "@/lib/articles";
import { PRACTICE_BASE } from "@/lib/practice";
import { QUIZ_META } from "@/lib/quiz";

/** Pages that must stay crawlable / open without the age gate. */
export function isGateExemptPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path.startsWith("/admin") || path.startsWith("/api")) return true;
  if (path === QUIZ_META.path) return true;
  if (path === PRACTICE_BASE || path.startsWith(`${PRACTICE_BASE}/`)) {
    return true;
  }
  return isArticlePath(path);
}
