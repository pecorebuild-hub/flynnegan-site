"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const TALLY_FORM_ID = "BEBXo5";
const SEEN_KEY = "tally_feedback_seen";
const AUTO_OPEN_DELAY_MS = 5000;

type TallyPopupOptions = {
  hiddenFields?: Record<string, string>;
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

export function TallyFeedback() {
  const pathname = usePathname();
  const autoOpened = useRef(false);

  useEffect(() => {
    if (pathname.startsWith("/admin") || pathname.startsWith("/preview")) {
      return;
    }

    const open = () => {
      window.Tally?.openPopup(TALLY_FORM_ID, {
        hiddenFields: {
          originPage: window.location.pathname,
          site: currentSite(),
        },
      });
    };

    const button = document.getElementById("tally-feedback-fab");
    const onClick = (event: Event) => {
      event.preventDefault();
      open();
    };
    button?.addEventListener("click", onClick);

    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const seen = localStorage.getItem(SEEN_KEY) === "1";
      if (!seen && !autoOpened.current) {
        timer = setTimeout(() => {
          if (autoOpened.current || localStorage.getItem(SEEN_KEY) === "1") {
            return;
          }
          if (!isAgeVerified() || !window.Tally) return;
          autoOpened.current = true;
          window.Tally.openPopup(TALLY_FORM_ID, {
            hiddenFields: {
              originPage: window.location.pathname,
              site: currentSite(),
            },
            onClose: () => {
              try {
                localStorage.setItem(SEEN_KEY, "1");
              } catch {
                // ignore
              }
            },
            onSubmit: () => {
              try {
                localStorage.setItem(SEEN_KEY, "1");
              } catch {
                // ignore
              }
            },
          });
        }, AUTO_OPEN_DELAY_MS);
      }
    } catch {
      // localStorage may be blocked
    }

    return () => {
      button?.removeEventListener("click", onClick);
      if (timer) clearTimeout(timer);
    };
  }, [pathname]);

  if (pathname.startsWith("/admin") || pathname.startsWith("/preview")) {
    return null;
  }

  return (
    <button
      id="tally-feedback-fab"
      type="button"
      className="tally-fab"
      data-tally-open={TALLY_FORM_ID}
      data-tally-emoji-text="👋"
      data-tally-emoji-animation="wave"
    >
      Feedback 👋
    </button>
  );
}
