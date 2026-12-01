import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock, Calendar, Share2, Tag, ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS, STUDIO_INFO } from '@/data/studioData';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: `Article Not Found | ${STUDIO_INFO.name}` };
  }
  return {
    title: `${post.title} | ${STUDIO_INFO.name} Journal`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id);

  return (
    <div className="bg-[#101010] min-h-screen pt-24 md:pt-28 pb-14 md:pb-16 text-white">
      {/* Top Breadcrumb & Return */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <Link
          href="/blog"
          className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#C6A56B] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Journal Archives</span>
        </Link>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-4 text-center">
          <div className="inline-flex items-center space-x-3 text-xs text-[#C6A56B] uppercase tracking-widest font-medium">
            <span>{post.category}</span>
            <span>•</span>
            <span className="flex items-center space-x-1 text-neutral-400">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readTime}</span>
            </span>
            <span>•</span>
            <span className="text-neutral-400">{post.date}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-normal leading-tight">
            {post.title}
          </h1>

          {/* Author Block */}
          <div className="pt-4 flex items-center justify-center space-x-3">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#C6A56B]">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="text-left">
              <p className="text-xs text-white font-medium">{post.author.name}</p>
              <p className="text-[10px] text-[#C6A56B] uppercase tracking-wider">{post.author.role}</p>
            </div>
          </div>
        </div>

        {/* Hero Cover Image */}
        <div className="relative aspect-[16/9] w-full border border-neutral-800 shadow-2xl overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(max-width: 1024px) 100vw, 900px"
            priority
            className="object-cover"
          />
        </div>

        {/* Article Body Content */}
        <div className="py-8 space-y-6 text-neutral-300 font-light leading-relaxed text-base sm:text-lg border-b border-neutral-800">
          {post.content.map((paragraph, idx) => (
            <p key={idx} className="first-letter:text-5xl first-letter:font-serif first-letter:text-[#DFCA9B] first-letter:mr-3 first-letter:float-left">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tags & Sharing */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 pb-12 border-b border-neutral-800">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-neutral-400 bg-[#161616] border border-neutral-800 px-3 py-1 uppercase tracking-wider"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center space-x-2 text-xs text-[#C6A56B]">
            <Share2 className="w-4 h-4" />
            <span className="uppercase tracking-widest text-[10px]">Share Article</span>
          </div>
        </div>

        {/* Author Bio Box */}
        <div className="p-8 bg-[#161616] border border-[#C6A56B]/30 flex flex-col sm:flex-row items-center gap-6">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-[#C6A56B] shrink-0">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="text-center sm:text-left space-y-1">
            <p className="text-xs uppercase tracking-widest text-[#C6A56B] font-medium">Written By</p>
            <h4 className="font-serif text-lg text-white font-medium">{post.author.name}</h4>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Contributing photographer and creative artist at Lumière Studio Beverly Hills, chronicling the intersection of European fine art, natural light, and sacred ceremonies.
            </p>
          </div>
        </div>

        {/* More Articles */}
        <div className="pt-10 space-y-6">
          <h3 className="font-serif text-2xl text-white text-center">
            Continue Reading in the Journal
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((rPost) => (
              <Link
                key={rPost.id}
                href={`/blog/${rPost.slug}`}
                className="group p-5 bg-[#141414] border border-neutral-800 hover:border-[#C6A56B]/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#C6A56B]">
                    {rPost.category}
                  </span>
                  <h4 className="font-serif text-base text-white group-hover:text-[#DFCA9B] transition-colors mt-1">
                    {rPost.title}
                  </h4>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-neutral-500">
                  <span>{rPost.readTime}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A56B]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
