import Link from "next/link";

export function GamesNav({
  active,
}: {
  active: "games" | "rituals" | "card-decks" | "edging-games";
}) {
  const links = [
    { href: "/admin/games", label: "Games", id: "games" },
    { href: "/admin/games/rituals", label: "Rituals", id: "rituals" },
    {
      href: "/admin/games/card-decks",
      label: "Card Decks",
      id: "card-decks",
    },
    {
      href: "/admin/games/edging-games",
      label: "Edging Games",
      id: "edging-games",
    },
  ] as const;

  return (
    <nav
      aria-label="Games sections"
      style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}
    >
      {links.map((link) => (
        <Link
          key={link.id}
          className="admin-btn secondary"
          href={link.href}
          aria-current={active === link.id ? "page" : undefined}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
