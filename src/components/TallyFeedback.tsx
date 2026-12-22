"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const TALLY_FORM_ID = "BEBXo5";
const SEEN_KEY = "tally_feedback_seen";
const AUTO_OPEN_DELAY_MS = 5000;

type TallyPopupOptions = {
  hiddenFields?: Record<string, string>;
  emoji?: {
    text: string;
    animation:
      | "none"
      | "wave"
      | "tada"
      | "heart-beat"
      | "spin"
      | "flash"
      | "bounce"
      | "rubber-band"
      | "head-shake";
  };
  layout?: "default" | "modal";
  width?: number;
  onClose?: () => void;
  onSubmit?: () => void;
};

declare global {
  interface Window {
    Tally?: {
      openPopup: (formId: string, options?: TallyPopupOptions) => void;
      closePopup: (formId: string) => void;
    };
  }
}

function isAgeVerified(): boolean {
  try {
    const until = Number(localStorage.getItem("age_verified_until"));
    if (Number.isFinite(until) && until > Date.now()) return true;
    if (document.cookie.includes("age_verified_18=true")) return true;
    if (localStorage.getItem("age_verified_18") === "true") return true;
  } catch {
    // localStorage may be blocked
  }
  return false;
}

function currentSite(): "main" | "music" {
  if (typeof window === "undefined") return "main";
  return window.location.hostname.startsWith("falseequivalence.")
    ? "music"
    : "main";
}

function hasSeen(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // sessionStorage may be blocked
  }
}

function isSkippedPath(pathname: string): boolean {
  return (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/preview") ||
    pathname.startsWith("/feedback")
  );
}

export function TallyFeedback() {
  const pathname = usePathname();
  const autoOpened = useRef(false);

  useEffect(() => {
    if (isSkippedPath(pathname)) return;

    const open = () => {
      if (!window.Tally || hasSeen()) return;
      markSeen();
      window.Tally.openPopup(TALLY_FORM_ID, {
        hiddenFields: {
          originPage: window.location.pathname,
          site: currentSite(),
        },
        emoji: { text: "👋", animation: "wave" },
      });
    };

    const onMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 0) open();
    };
    const onVisibilityChange = () => {
      if (document.hidden) open();
    };
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    let timer: ReturnType<typeof setTimeout> | undefined;
    if (!autoOpened.current && !hasSeen() && isAgeVerified() && window.Tally) {
      timer = setTimeout(() => {
        if (autoOpened.current || hasSeen()) return;
        autoOpened.current = true;
        markSeen();
        window.Tally?.openPopup(TALLY_FORM_ID, {
          hiddenFields: {
            originPage: window.location.pathname,
            site: currentSite(),
          },
          emoji: { text: "👋", animation: "wave" },
        });
      }, AUTO_OPEN_DELAY_MS);
    }

    return () => {
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (timer) clearTimeout(timer);
    };
  }, [pathname]);

  if (isSkippedPath(pathname)) {
    return null;
  }

  return (
    <button
      id="tally-feedback-fab"
      type="button"
      className="tally-fab"
      onClick={(event) => {
        event.preventDefault();
        if (!window.Tally) return;
        window.Tally.openPopup(TALLY_FORM_ID, {
          hiddenFields: {
            originPage: window.location.pathname,
            site: currentSite(),
          },
          emoji: { text: "👋", animation: "wave" },
        });
      }}
    >
      Feedback 👋
    </button>
  );
}
