import React from 'react';
import { useMaison } from '../../lib/stateStore';
import { ArrowLeft, Clock, Share2, Sparkles } from 'lucide-react';

interface JournalDetailViewProps {
  slug: string;
}

export const JournalDetailView: React.FC<JournalDetailViewProps> = ({ slug }) => {
  const { getJournalPostBySlug, journalPosts, navigate, showToast } = useMaison();

  const post = getJournalPostBySlug(slug);

  if (!post) {
    return (
      <div className="min-h-screen pt-36 pb-24 text-center px-4 flex flex-col items-center justify-center bg-[#F6F1EA]">
        <h2 className="font-serif text-3xl">Article Not Found</h2>
        <button
          onClick={() => navigate('/journal')}
          className="mt-6 px-8 py-3 bg-[#16151A] text-[#F6F1EA] text-xs uppercase tracking-widest"
        >
          BACK TO JOURNAL
        </button>
      </div>
    );
  }

  const relatedPosts = journalPosts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 2);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link Copied', 'Journal article link copied to clipboard.');
    }
  };

  return (
    <article id="journal-article-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation back */}
        <button
          onClick={() => navigate('/journal')}
          className="text-xs uppercase tracking-widest text-[#8D857D] hover:text-[#16151A] flex items-center gap-2 mb-6 sm:mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Magazine</span>
        </button>

        {/* Header Title */}
        <header className="space-y-4 text-center sm:text-left mb-8 sm:mb-12">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 text-xs text-[#8D857D] uppercase tracking-widest">
            <span className="text-[#542C3A] font-bold">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight">
            {post.title}
          </h1>

          <p className="font-serif italic text-base sm:text-xl text-[#542C3A] font-light">
            {post.excerpt}
          </p>

          <div className="pt-4 border-t border-[#16151A]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8D857D]">
            <span>By <strong>{post.author}</strong></span>
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 hover:text-[#16151A] uppercase tracking-wider whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Article</span>
            </button>
          </div>
        </header>

        {/* Hero Image */}
        <div className="aspect-[16/9] w-full overflow-hidden bg-neutral-200 mb-8 sm:mb-12">
          <img
            src={post.heroImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main Editorial Content */}
        <div className="prose prose-neutral max-w-none text-[#16151A] space-y-6 text-sm sm:text-base leading-relaxed font-light">
          {post.content.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('## ')) {
              return (
                <h2 key={index} className="font-serif text-2xl sm:text-3xl font-normal text-[#16151A] pt-6 mb-2">
                  {paragraph.replace('## ', '')}
                </h2>
              );
            }
            if (paragraph.startsWith('> ')) {
              return (
                <blockquote
                  key={index}
                  className="p-6 my-6 border-l-2 border-[#542C3A] bg-[#FAF7F2] font-serif italic text-lg text-[#542C3A]"
                >
                  {paragraph.replace('> ', '')}
                </blockquote>
              );
            }
            return <p key={index} className="text-[#3A3733]">{paragraph}</p>;
          })}
        </div>

        {/* Tags */}
        <div className="mt-12 pt-6 border-t border-[#16151A]/10 flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-[#8D857D] mr-2">Topics:</span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] uppercase tracking-wider px-3 py-1 bg-white border border-[#16151A]/10 text-[#16151A]"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-20 pt-12 border-t border-[#16151A]/10">
            <h3 className="font-serif text-2xl uppercase mb-8">Related Editorial Stories</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {relatedPosts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => navigate(`/journal/${rel.slug}`)}
                  className="group cursor-pointer space-y-2"
                >
                  <img
                    src={rel.heroImage}
                    alt={rel.title}
                    className="w-full aspect-16/10 object-cover"
                  />
                  <span className="text-[10px] uppercase tracking-wider text-[#B89A62] block">
                    {rel.category}
                  </span>
                  <h4 className="font-serif text-lg group-hover:text-[#542C3A] transition-colors">
                    {rel.title}
                  </h4>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};
