type IconProps = {
  name: "flame" | "water" | "ribbon" | "sound" | "shield" | "aftercare";
  className?: string;
};

/** Rough handwritten-style icons for ritual cards. */
export function CardIcon({ name, className }: IconProps) {
  const common = {
    className,
    viewBox: "0 0 32 32",
    fill: "none",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "flame":
      return (
        <svg {...common}>
          <path
            d="M16 27c5 0 8-3.8 8-9 0-4.2-2.2-7.2-4.2-9.4-.4-.5-1.2-.2-1.2.4 0 1.6-.5 3-1.6 3.8-1.4-3.6-3.7-6.3-5.8-7.8-.5-.4-1.2.1-1 .7 1 3.2-.2 5.6-1.6 7.5C7.2 15 6 17.6 6 20.4 6 24.4 9.4 27 16 27Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.2 26c2.2 0 3.8-1.5 3.8-3.6 0-1.7-1-2.9-2-3.8-.3 1.4-1.1 2.3-2.2 2.8-.3.1-.6-.2-.5-.5.4-1.4.1-2.5-.6-3.5-.8 1.3-1.7 2.7-1.7 4.3 0 2.2 1.4 4.3 3.2 4.3Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "water":
      return (
        <svg {...common}>
          <path
            d="M16 5c.4 0 7 8.2 7 13.2A7 7 0 0 1 9 18.2C9 13.2 15.6 5 16 5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 19.5c.8 1.8 2.4 2.8 4.2 2.8"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "ribbon":
      return (
        <svg {...common}>
          <path
            d="M8 8c3 0 5 2 8 2s5-2 8-2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M10 10c2.5 1.5 4 4.5 6 8.5 1.5 3 3 5.5 5 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M22 10c-2 1.8-3.2 4.2-4.2 7"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M14.5 20.5c-2 .8-4.2 1-6 .2"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "sound":
      return (
        <svg {...common}>
          <path
            d="M8 12.5v7c0 .8.7 1.5 1.5 1.5H12l5.2 3.2c.7.4 1.5-.1 1.5-.9V9.7c0-.8-.8-1.3-1.5-.9L12 12H9.5C8.7 12 8 12.7 8 12.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M21 12.2c1.1.9 1.8 2.2 1.8 3.8s-.7 2.9-1.8 3.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M23.8 10c1.8 1.5 2.9 3.6 2.9 6s-1.1 4.5-2.9 6"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path
            d="M16 4.5 26 9v7.2c0 6.2-4.2 10.4-10 12.3-5.8-1.9-10-6.1-10-12.3V9l10-4.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 16.2 14.8 19.4 21 12.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "aftercare":
      return (
        <svg {...common}>
          <path
            d="M16 26s-8.5-5.2-8.5-11.2C7.5 11.2 10 9 12.8 9c1.7 0 2.9.8 3.2 1.8C16.4 9.8 17.6 9 19.2 9c2.8 0 5.3 2.2 5.3 5.8C24.5 20.8 16 26 16 26Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 5.5c1.2-1 2.7-1.5 4-1.2"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
