import { redirect } from "next/navigation";
import { BlogPostForm } from "@/components/admin/BlogPostForm";
import { isAdminAuthenticated } from "@/lib/auth";

export default async function NewBlogPostPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  return (
    <>
      <h1>New post</h1>
      <BlogPostForm />
    </>
  );
}
