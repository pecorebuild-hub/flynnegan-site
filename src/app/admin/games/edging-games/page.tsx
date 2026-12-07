import { redirect } from "next/navigation";
import { EdgingGamesManager } from "@/components/admin/EdgingGamesManager";
import { GamesNav } from "@/components/admin/GamesNav";
import { isAdminAuthenticated } from "@/lib/auth";
import { getEdgingGames } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function AdminEdgingGamesPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  const edgingGames = await getEdgingGames();

  return (
    <>
      <h1>Edging Games</h1>
      <GamesNav active="edging-games" />
      <div style={{ marginTop: "1.5rem" }}>
        <EdgingGamesManager initialEdgingGames={edgingGames} />
      </div>
    </>
  );
}
