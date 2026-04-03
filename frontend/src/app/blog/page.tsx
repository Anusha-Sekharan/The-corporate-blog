import React from 'react';
import Link from 'next/link';

export const revalidate = 900; // Week 2 Day 1 ISR

export default async function BlogPage() {
  // Fetch posts from BE
  // For the sake of implementation, this simulates the fetch
  let posts = [];
  try {
    const res = await fetch(`http://localhost:5000/api/posts`, { next: { revalidate: 900 } });
    if (res.ok) posts = await res.json();
  } catch (err) {
    console.error(err);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-6">The Corporate Blog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts?.map((post: any) => (
          <div key={post.id} className="border p-4 rounded shadow">
            <h2 className="text-2xl font-semibold"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
            <p className="text-gray-600 mt-2">{post.excerpt}</p>
          </div>
        ))}
        {posts.length === 0 && <p>No posts available.</p>}
      </div>
    </div>
  );
}
