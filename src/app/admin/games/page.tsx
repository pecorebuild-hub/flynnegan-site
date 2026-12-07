import Link from "next/link";
import { redirect } from "next/navigation";
import { GamesNav } from "@/components/admin/GamesNav";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCardDecks, getEdgingGames, getRituals } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function AdminGamesPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  const [rituals, cardDecks, edgingGames] = await Promise.all([
    getRituals(),
    getCardDecks(),
    getEdgingGames(),
  ]);

  return (
    <>
      <h1>Games</h1>
      <GamesNav active="games" />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1rem",
          marginTop: "1.5rem",
        }}
      >
        <article className="admin-card admin-games-card">
          <h2>Rituals</h2>
          <p>{rituals.length} saved rituals</p>
          <Link className="admin-btn" href="/admin/games/rituals">
            Manage Rituals
          </Link>
        </article>
        <article className="admin-card admin-games-card">
          <h2>Card Decks</h2>
          <p>{cardDecks.length} saved card decks</p>
          <Link className="admin-btn" href="/admin/games/card-decks">
            Manage Card Decks
          </Link>
        </article>
        <article className="admin-card admin-games-card">
          <h2>Edging Games</h2>
          <p>{edgingGames.length} saved edging games</p>
          <Link className="admin-btn" href="/admin/games/edging-games">
            Manage Edging Games
          </Link>
        </article>
      </div>
    </>
  );
}
