import React, { useState, useMemo, useEffect } from 'react';
import { useMaison } from '../../lib/stateStore';
import { Search, X, ArrowRight } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    products,
    collections,
    journalPosts,
    navigate
  } = useMaison();

  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isSearchOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isSearchOpen, setIsSearchOpen]);

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.collectionName && p.collectionName.toLowerCase().includes(q))
    ).slice(0, 4);
  }, [products, query]);

  const filteredCollections = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return collections.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.season.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    ).slice(0, 2);
  }, [collections, query]);

  const filteredArticles = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return journalPosts.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.category.toLowerCase().includes(q) ||
        j.excerpt.toLowerCase().includes(q)
    ).slice(0, 2);
  }, [journalPosts, query]);

  if (!isSearchOpen) return null;

  const handleSelectProduct = (slug: string) => {
    setIsSearchOpen(false);
    navigate(`/product/${slug}`);
  };

  const handleSelectCollection = (slug: string) => {
    setIsSearchOpen(false);
    navigate(`/collections/${slug}`);
  };

  const handleSelectArticle = (slug: string) => {
    setIsSearchOpen(false);
    navigate(`/journal/${slug}`);
  };

  const handleCategoryClick = (category: string) => {
    setIsSearchOpen(false);
    navigate(`/shop?category=${encodeURIComponent(category)}`);
  };

  return (
    <div
      id="search-modal-backdrop"
      onClick={() => setIsSearchOpen(false)}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-start justify-center pt-6 sm:pt-16 lg:pt-24 px-3 sm:px-6 pb-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F6F1EA] text-[#16151A] w-full max-w-3xl max-h-[88dvh] overflow-y-auto overscroll-contain border border-[#16151A]/10 shadow-2xl p-4 sm:p-8 animate-fadeIn"
      >
        {/* Search Input Bar */}
        <div className="flex items-center justify-between border-b border-[#16151A] pb-3 sm:pb-4 gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 flex-1 min-w-0">
            <Search className="w-5 h-5 text-[#8D857D] shrink-0" />
            <input
              id="global-search-input"
              type="text"
              autoFocus
              placeholder="Search gowns, tailoring, collections..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full min-w-0 bg-transparent font-serif text-lg sm:text-2xl text-[#16151A] placeholder-[#8D857D]/70 focus:outline-hidden"
            />
          </div>
          <button
            id="close-search-modal-btn"
            onClick={() => setIsSearchOpen(false)}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#8D857D] hover:text-[#16151A] shrink-0"
            aria-label="Close search"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Quick Suggestions when empty */}
        {!query.trim() && (
          <div className="py-6 sm:py-8 space-y-6">
            <div>
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#8D857D] block mb-3 font-semibold">
                Popular Searches
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                {['Silk Gowns', 'Tailored Blazers', 'Midnight Bloom', 'Corsetry', 'Bridal Robes', 'Atelier Story'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3.5 py-2 bg-white border border-[#16151A]/10 hover:border-[#542C3A] hover:text-[#542C3A] transition-colors rounded-xs"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#8D857D] block mb-3 font-semibold">
                Browse Categories
              </span>
              <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-medium">
                {['EVENING WEAR', 'DRESSES', 'READY TO WEAR', 'SIGNATURE PIECES'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className="p-3 text-left bg-[#EDE7DF] hover:bg-[#16151A] hover:text-[#F6F1EA] transition-colors"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Live Search Results */}
        {query.trim() && (
          <div className="py-5 sm:py-6 space-y-6 sm:space-y-8 divide-y divide-[#16151A]/10">
            {/* Products */}
            {filteredProducts.length > 0 && (
              <div>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#8D857D] block mb-4 font-semibold">
                  Products ({filteredProducts.length})
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleSelectProduct(product.slug)}
                      className="flex gap-3 p-2 bg-white/60 hover:bg-white border border-transparent hover:border-[#16151A]/15 cursor-pointer transition-all group min-w-0"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-16 h-20 object-cover shrink-0 bg-[#EDE7DF]"
                      />
                      <div className="flex flex-col justify-between py-1 min-w-0 flex-1">
                        <div>
                          <h5 className="font-serif text-base group-hover:text-[#542C3A] transition-colors font-medium truncate">
                            {product.name}
                          </h5>
                          <span className="text-[11px] text-[#8D857D] block truncate">
                            {product.category}
                          </span>
                        </div>
                        <span className="text-xs font-semibold tabular-nums">${product.price.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Collections */}
            {filteredCollections.length > 0 && (
              <div className="pt-4">
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#8D857D] block mb-3 font-semibold">
                  Collections
                </span>
                <div className="space-y-2">
                  {filteredCollections.map((col) => (
                    <button
                      key={col.id}
                      onClick={() => handleSelectCollection(col.slug)}
                      className="w-full text-left p-3 bg-white hover:bg-[#542C3A] hover:text-white flex items-center justify-between gap-3 group transition-colors"
                    >
                      <div className="min-w-0">
                        <span className="font-serif text-lg font-medium block truncate">{col.name}</span>
                        <span className="text-xs opacity-75 block">{col.season} {col.year}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 opacity-60 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Journal */}
            {filteredArticles.length > 0 && (
              <div className="pt-4">
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#8D857D] block mb-3 font-semibold">
                  Editorial Journal
                </span>
                <div className="space-y-2">
                  {filteredArticles.map((article) => (
                    <button
                      key={article.id}
                      onClick={() => handleSelectArticle(article.slug)}
                      className="w-full text-left p-3 bg-white hover:bg-[#16151A] hover:text-white flex items-center justify-between gap-3 group transition-colors"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] tracking-wider uppercase text-[#B89A62] block">
                          {article.category}
                        </span>
                        <span className="font-serif text-base block truncate">{article.title}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 opacity-60 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredProducts.length === 0 &&
              filteredCollections.length === 0 &&
              filteredArticles.length === 0 && (
                <div className="py-10 text-center">
                  <p className="font-serif text-xl text-[#8D857D] italic">
                    No results found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-xs text-[#8D857D] mt-2">
                    Try searching for &quot;gowns&quot;, &quot;silk&quot;, &quot;corset&quot;, or &quot;atelier&quot;.
                  </p>
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
};
