import { redirect } from "next/navigation";
import { GamesNav } from "@/components/admin/GamesNav";
import { RitualsManager } from "@/components/admin/RitualsManager";
import { isAdminAuthenticated } from "@/lib/auth";
import { getRituals } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function AdminGamesRitualsPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  const rituals = await getRituals();

  return (
    <>
      <h1>Rituals (HTML Player Builder)</h1>
      <GamesNav active="rituals" />
      <div style={{ marginTop: "1.5rem" }}>
        <RitualsManager initialRituals={rituals} />
      </div>
    </>
  );
}
