import React from 'react';
import { useMaison } from '../../lib/stateStore';
import { ArrowRight } from 'lucide-react';

export const CollectionsView: React.FC = () => {
  const { collections, navigate } = useMaison();

  return (
    <div id="collections-index-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] min-h-screen text-[#16151A]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-20">
          <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
            Seasonal Archives
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal uppercase tracking-wider">
            Maison Collections
          </h1>
          <p className="text-sm text-[#8D857D] mt-3 font-light">
            Each collection represents a bespoke narrative chapter exploring architectural drapery, heritage textiles, and the emotional resonance of modern form.
          </p>
        </div>

        {/* Collections Stack */}
        <div className="space-y-16 sm:space-y-24 lg:space-y-32">
          {collections.map((collection, idx) => {
            const isReversed = idx % 2 !== 0;
            return (
              <div
                key={collection.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16 items-center"
              >
                {/* Image */}
                <div
                  onClick={() => navigate(`/collections/${collection.slug}`)}
                  className={`lg:col-span-7 relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] overflow-hidden bg-neutral-200 cursor-pointer group ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <img
                    src={collection.heroImage}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </div>

                {/* Text & Narrative */}
                <div className={`lg:col-span-5 space-y-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block mb-2">
                      {collection.season} {collection.year}
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase font-normal tracking-wide">
                      {collection.name}
                    </h2>
                  </div>

                  <p className="font-serif italic text-lg text-[#542C3A] leading-snug">
                    &ldquo;{collection.tagline}&rdquo;
                  </p>

                  <p className="text-xs sm:text-sm text-[#8D857D] leading-relaxed font-light">
                    {collection.description}
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => navigate(`/collections/${collection.slug}`)}
                      className="w-full sm:w-auto px-6 sm:px-8 py-3.5 bg-[#16151A] text-[#F6F1EA] text-xs font-medium tracking-[0.2em] sm:tracking-[0.25em] uppercase hover:bg-[#542C3A] transition-colors flex items-center justify-center sm:justify-start gap-3"
                    >
                      <span>Explore Lookbook</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
