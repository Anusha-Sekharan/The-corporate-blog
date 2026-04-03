import React from 'react';
import { Metadata } from 'next';
import AdSlot from '@/components/AdSlot';

export const revalidate = 900; // Week 2 Day 1 ISR

export async function generateStaticParams() {
  // In a real app we fetch all slugs here for SSG
  return [];
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  // Mock metadata engine (Week 2 Day 2)
  return {
    title: `Post ${params.slug} | The Corporate Blog`,
    description: `Read more about ${params.slug}`,
    openGraph: {
      title: `Post ${params.slug}`,
      description: `Description for ${params.slug}`,
    }
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  // Mock fetching post details
  // const res = await fetch(`http://localhost:5000/api/posts/slug/${params.slug}`);

  return (
    <article className="container mx-auto px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": `Post ${params.slug}`,
            "author": { "@type": "Person", "name": "Admin" },
          })
        }}
      />
      <h1 className="text-4xl font-bold mb-4">{params.slug}</h1>
      <div className="prose max-w-none">
        <p>This is the simulated content block.</p>
        <AdSlot />
        <h2>Section 2</h2>
        <p>More simulated content...</p>
      </div>

      <div className="mt-8">
        <h3 className="text-2xl font-bold">Related Articles</h3>
        {/* Fetch internal-suggestions here */}
      </div>
    </article>
  );
}
