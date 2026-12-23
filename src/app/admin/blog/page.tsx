"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  slug: string;
  date: string;
  published: boolean;
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  async function load() {
    const response = await fetch("/api/admin/posts");
    if (!response.ok) return;
    const data = await response.json();
    setPosts(data.posts);
  }

  useEffect(() => {
    let ignore = false;
    void (async () => {
      const response = await fetch("/api/admin/posts");
      if (!response.ok) return;
      const data = await response.json();
      if (!ignore) setPosts(data.posts);
    })();
    return () => {
      ignore = true;
    };
  }, []);

  async function onDelete(id: number) {
    if (!confirm("Delete this post?")) return;
    await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "1rem",
          alignItems: "center",
        }}
      >
        <h1>Blog</h1>
        <Link className="admin-btn" href="/admin/blog/new">
          Add
        </Link>
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>{post.title}</td>
                <td>{new Date(post.date).toLocaleDateString()}</td>
                <td>{post.published ? "Published" : "Draft"}</td>
                <td style={{ display: "flex", gap: "0.4rem" }}>
                  <Link
                    className="admin-btn secondary"
                    href={`/admin/blog/${post.id}`}
                  >
                    Edit
                  </Link>
                  <button
                    className="admin-btn secondary"
                    type="button"
                    onClick={() => onDelete(post.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {posts.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ color: "var(--muted)" }}>
                  No posts yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </>
  );
}
