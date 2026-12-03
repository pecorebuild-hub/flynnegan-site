import { redirect } from "next/navigation";
import { RitualsManager } from "@/components/admin/RitualsManager";
import { isAdminAuthenticated } from "@/lib/auth";
import { getRituals } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function AdminRitualsPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  const rituals = await getRituals();

  return (
    <>
      <h1>Rituals (HTML Player Builder)</h1>
      <RitualsManager initialRituals={rituals} />
    </>
  );
}
