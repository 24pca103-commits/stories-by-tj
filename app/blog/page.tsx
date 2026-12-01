import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS, STUDIO_INFO } from '@/data/studioData';

export const metadata = {
  title: `The Journal & Guides | ${STUDIO_INFO.name}`,
  description: 'Editorial insights, wedding planning masterclasses, lighting secrets, and destination guides by TJ.',
};

export default function BlogPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen pt-24 md:pt-28 pb-14 md:pb-16 text-[#171717]">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6 pb-10 md:pb-12">
        <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">
          Stories by TJ Chronicles
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#171717] font-normal mt-3 uppercase tracking-wide">
          The Wedding <span className="gold-gradient-text">Journal</span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#5A5652] font-light max-w-2xl mx-auto leading-relaxed">
          Behind-the-lens reflections, destination wedding blueprints, lighting philosophy, and heirloom curation guides by TJ.
        </p>
      </div>

      {/* Featured Lead Story */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        {BLOG_POSTS.slice(0, 1).map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group block p-6 sm:p-10 bg-white border border-[#EAE4DC] hover:border-[#A5282C] transition-all duration-500 shadow-md hover:shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 relative aspect-[16/10] w-full border border-[#EAE4DC] overflow-hidden">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  priority
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/95 backdrop-blur-md border border-[#EAE4DC] text-[10px] uppercase tracking-widest text-[#A5282C] font-mono shadow-sm">
                  Featured Story
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-center lg:justify-start space-x-3 text-xs text-[#A5282C] uppercase tracking-wider font-medium font-mono">
                  <span>{post.category}</span>
                  <span>•</span>
                  <span className="flex items-center space-x-1 text-[#5A5652]">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <h2 className="text-center lg:text-left font-serif text-2xl sm:text-3xl md:text-4xl text-[#171717] font-normal group-hover:text-[#A5282C] transition-colors leading-tight">
                  {post.title}
                </h2>

                <p className="text-xs sm:text-sm text-[#5A5652] font-light leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Author Info */}
                <div className="flex items-center space-x-3 pt-4 border-t border-[#EAE4DC]">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#A5282C]">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-[#171717] font-semibold">{post.author.name}</p>
                    <p className="text-[10px] text-[#7E1E22] font-mono">{post.author.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Grid of Remaining Articles */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(1).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between p-6 bg-white border border-[#EAE4DC] hover:border-[#A5282C] transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              <div>
                <div className="relative aspect-[16/10] w-full border border-[#EAE4DC] overflow-hidden mb-5">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center space-x-3 text-[10px] uppercase tracking-wider text-[#A5282C] font-mono font-medium mb-2">
                  <span>{post.category}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="font-serif text-xl text-[#171717] font-medium group-hover:text-[#A5282C] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs text-[#5A5652] font-light mt-2 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EAE4DC] flex items-center justify-between text-xs text-[#5A5652]">
                <span>{post.date}</span>
                <span className="text-[#A5282C] flex items-center space-x-1 group-hover:translate-x-1 transition-transform font-semibold">
                  <span>Read Story</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
