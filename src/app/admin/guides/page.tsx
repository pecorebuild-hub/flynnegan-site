import { redirect } from "next/navigation";
import { GuidesManager } from "@/components/admin/GuidesManager";
import { isAdminAuthenticated } from "@/lib/auth";
import { getGuides } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function AdminGuidesPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  const guides = await getGuides();

  return (
    <>
      <h1>Guides &amp; Products</h1>
      <GuidesManager initialGuides={guides} />
    </>
  );
}
