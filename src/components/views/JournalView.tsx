import React, { useState, useMemo } from 'react';
import { useMaison } from '../../lib/stateStore';
import { JournalCategory } from '../../types';
import { ArrowRight, Clock, User } from 'lucide-react';

export const JournalView: React.FC = () => {
  const { journalPosts, navigate } = useMaison();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories: string[] = ['ALL', 'Atelier', 'Craft', 'Fashion', 'Inspiration', 'Behind the Scenes', 'Runway'];

  const filteredPosts = useMemo(() => {
    return journalPosts.filter((post) => {
      if (post.status !== 'PUBLISHED') return false;
      if (selectedCategory !== 'ALL' && post.category !== selectedCategory) {
        return false;
      }
      return true;
    });
  }, [journalPosts, selectedCategory]);

  const featuredPost = journalPosts.find((p) => p.featured) || journalPosts[0];

  return (
    <div id="journal-index-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
            The Maison Magazine
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal uppercase tracking-wider">
            Fashion &amp; Atelier Journal
          </h1>
          <p className="text-sm text-[#8D857D] mt-3 font-light">
            Essays on silhouette evolution, textile poetics, craftsmanship heritage, and behind-the-scenes glimpses into the ateliers of Yasmeen Farhan.
          </p>
        </div>

        {/* Featured Cover Story */}
        {featuredPost && selectedCategory === 'ALL' && (
          <div
            onClick={() => navigate(`/journal/${featuredPost.slug}`)}
            className="mb-12 sm:mb-20 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center bg-[#FAF7F2] border border-[#16151A]/10 cursor-pointer group p-4 sm:p-8 lg:p-10 hover:border-[#542C3A]/50 transition-colors"
          >
            <div className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-neutral-200">
              <img
                src={featuredPost.heroImage}
                alt={featuredPost.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#8D857D] uppercase tracking-widest">
                <span className="text-[#542C3A] font-semibold">Cover Story</span>
                <span aria-hidden="true">·</span>
                <span>{featuredPost.category}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredPost.readingTime}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal leading-snug group-hover:text-[#542C3A] transition-colors">
                {featuredPost.title}
              </h2>

              <p className="text-xs sm:text-sm text-[#8D857D] leading-relaxed font-light line-clamp-3">
                {featuredPost.excerpt}
              </p>

              <div className="pt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#542C3A]">
                <span>Read Full Feature</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8 sm:mb-12 border-b border-[#16151A]/10 text-xs font-medium tracking-[0.15em] uppercase">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#16151A] text-[#F6F1EA] font-semibold'
                  : 'text-[#8D857D] hover:text-[#16151A] hover:bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => navigate(`/journal/${post.slug}`)}
              className="group cursor-pointer flex flex-col justify-between bg-white/40 p-4 sm:p-5 border border-transparent hover:border-[#16151A]/15 transition-all min-w-0"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-neutral-200 mb-4 sm:mb-5">
                  <img
                    src={post.heroImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="flex items-center gap-2 text-[10px] text-[#8D857D] uppercase tracking-widest mb-2">
                  <span className="text-[#542C3A] font-semibold">{post.category}</span>
                  <span>•</span>
                  <span>{post.publishedDate}</span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-medium leading-snug group-hover:text-[#542C3A] transition-colors mb-3">
                  {post.title}
                </h3>

                <p className="text-xs text-[#8D857D] line-clamp-3 leading-relaxed font-light">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#16151A]/10 flex items-center justify-between text-[11px] text-[#8D857D]">
                <span>{post.readingTime}</span>
                <span className="text-[#542C3A] font-semibold uppercase tracking-wider group-hover:underline flex items-center gap-1">
                  Read Article &rarr;
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
