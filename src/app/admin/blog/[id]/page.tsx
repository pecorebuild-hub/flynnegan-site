import { notFound, redirect } from "next/navigation";
import { BlogPostForm } from "@/components/admin/BlogPostForm";
import { isAdminAuthenticated } from "@/lib/auth";
import { readContent } from "@/lib/content/store";

type Props = { params: Promise<{ id: string }> };

export default async function EditBlogPostPage({ params }: Props) {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  const { id } = await params;
  const content = await readContent();
  const post = (content.posts || []).find((p) => p.id === Number(id));
  if (!post) notFound();

  return (
    <>
      <h1>Edit post</h1>
      <BlogPostForm
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          body: post.body,
          coverImage: post.coverImage || "",
          buttonLabel: post.buttonLabel || "",
          buttonUrl: post.buttonUrl || "",
          published: post.published,
          date: post.date,
        }}
      />
    </>
  );
}
