import { redirect } from "next/navigation";
import { CardDeckManager } from "@/components/admin/CardDeckManager";
import { GamesNav } from "@/components/admin/GamesNav";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCardDecks } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function AdminCardDecksPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  const cardDecks = await getCardDecks();

  return (
    <>
      <h1>Card Decks</h1>
      <GamesNav active="card-decks" />
      <div style={{ marginTop: "1.5rem" }}>
        <CardDeckManager initialCardDecks={cardDecks} />
      </div>
    </>
  );
}
