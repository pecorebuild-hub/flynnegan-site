import { redirect } from "next/navigation";
import { ImageToImageGenerator } from "@/components/admin/ImageToImageGenerator";
import { isAdminAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function ImageToImagePage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  return (
    <>
      <h1>Image-to-Image</h1>
      <p>Generate and refine images using up to two visual references.</p>
      <ImageToImageGenerator />
    </>
  );
}
