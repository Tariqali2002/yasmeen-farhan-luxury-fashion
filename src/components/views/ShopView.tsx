import React, { useState, useMemo, useEffect } from 'react';
import { useMaison } from '../../lib/stateStore';
import { ProductCard } from '../common/ProductCard';
import { ProductCategory } from '../../types';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';

export const ShopView: React.FC = () => {
  const { products, collections, currentPath } = useMaison();

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedCollection, setSelectedCollection] = useState<string>('ALL');
  const [selectedSize, setSelectedSize] = useState<string>('ALL');
  const [selectedColor, setSelectedColor] = useState<string>('ALL');
  const [priceRange, setPriceRange] = useState<number>(6000);
  const [sortBy, setSortBy] = useState<'FEATURED' | 'NEWEST' | 'PRICE_LOW' | 'PRICE_HIGH'>('FEATURED');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('category');
      if (cat) {
        setSelectedCategory(decodeURIComponent(cat));
      }
      const col = params.get('collection');
      if (col) {
        setSelectedCollection(col);
      }
    } catch {}
  }, [currentPath]);

  useEffect(() => {
    if (!isMobileFilterOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileFilterOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isMobileFilterOpen]);

  const categories: ProductCategory[] = [
    'ALL',
    'NEW ARRIVALS',
    'DRESSES',
    'EVENING WEAR',
    'READY TO WEAR',
    'SIGNATURE PIECES',
    'ACCESSORIES'
  ];

  const availableSizes = ['XS', 'S', 'M', 'L', 'XL'];
  const availableColors = [
    { name: 'Midnight Ink', hex: '#16151A' },
    { name: 'Porcelain', hex: '#F6F1EA' },
    { name: 'Mulberry Wine', hex: '#542C3A' },
    { name: 'Antique Gold', hex: '#B89A62' },
    { name: 'Dusty Mauve', hex: '#A77A83' },
    { name: 'Stone Taupe', hex: '#8D857D' }
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (p.status !== 'ACTIVE') return false;

        if (selectedCategory !== 'ALL') {
          if (selectedCategory === 'NEW ARRIVALS' && !p.isNewArrival && p.category !== 'NEW ARRIVALS') {
            return false;
          } else if (selectedCategory !== 'NEW ARRIVALS' && p.category !== selectedCategory) {
            return false;
          }
        }

        if (selectedCollection !== 'ALL') {
          if (p.collectionId !== selectedCollection && p.collectionName !== selectedCollection) {
            return false;
          }
        }

        if (selectedSize !== 'ALL' && !p.sizes.includes(selectedSize)) {
          return false;
        }

        if (selectedColor !== 'ALL') {
          const hasColor = p.colors.some((c) => c.name.toLowerCase() === selectedColor.toLowerCase());
          if (!hasColor) return false;
        }

        if (p.price > priceRange) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'NEWEST') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        if (sortBy === 'PRICE_LOW') {
          return a.price - b.price;
        }
        if (sortBy === 'PRICE_HIGH') {
          return b.price - a.price;
        }
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, selectedCategory, selectedCollection, selectedSize, selectedColor, priceRange, sortBy]);

  const clearAllFilters = () => {
    setSelectedCategory('ALL');
    setSelectedCollection('ALL');
    setSelectedSize('ALL');
    setSelectedColor('ALL');
    setPriceRange(6000);
    setSortBy('FEATURED');
  };

  const hasActiveFilters =
    selectedCategory !== 'ALL' ||
    selectedCollection !== 'ALL' ||
    selectedSize !== 'ALL' ||
    selectedColor !== 'ALL' ||
    priceRange < 6000;

  const renderFilterControls = () => (
    <div className="space-y-7">
      {/* Sorting */}
      <div>
        <label className="text-[11px] tracking-[0.2em] uppercase font-bold text-[#16151A] block mb-3">
          Sort By
        </label>
        <select
          value={sortBy}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setSortBy(e.target.value as 'FEATURED' | 'NEWEST' | 'PRICE_LOW' | 'PRICE_HIGH')
          }
          className="w-full bg-white border border-[#16151A]/20 p-2.5 text-xs text-[#16151A] focus:outline-hidden focus:border-[#542C3A]"
        >
          <option value="FEATURED">Featured Creations</option>
          <option value="NEWEST">Newest Arrivals</option>
          <option value="PRICE_LOW">Price: Low to High</option>
          <option value="PRICE_HIGH">Price: High to Low</option>
        </select>
      </div>

      {/* Collection Filter */}
      <div>
        <label className="text-[11px] tracking-[0.2em] uppercase font-bold text-[#16151A] block mb-3">
          Collection
        </label>
        <div className="space-y-2 text-xs">
          <button
            onClick={() => setSelectedCollection('ALL')}
            className={`w-full text-left py-1.5 hover:text-[#542C3A] flex justify-between ${
              selectedCollection === 'ALL' ? 'font-bold text-[#542C3A]' : 'text-[#8D857D]'
            }`}
          >
            <span>All Collections</span>
          </button>
          {collections.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCollection(c.id)}
              className={`w-full text-left py-1.5 hover:text-[#542C3A] flex justify-between ${
                selectedCollection === c.id ? 'font-bold text-[#542C3A]' : 'text-[#8D857D]'
              }`}
            >
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div>
        <label className="text-[11px] tracking-[0.2em] uppercase font-bold text-[#16151A] block mb-3">
          Size
        </label>
        <div className="grid grid-cols-5 gap-1.5 text-xs">
          {availableSizes.map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSize(selectedSize === s ? 'ALL' : s)}
              className={`py-2.5 border text-center font-medium transition-colors ${
                selectedSize === s
                  ? 'bg-[#542C3A] text-white border-[#542C3A]'
                  : 'bg-white border-[#16151A]/15 text-[#16151A] hover:border-[#16151A]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <label className="text-[11px] tracking-[0.2em] uppercase font-bold text-[#16151A] block mb-3">
          Palette Color
        </label>
        <div className="space-y-1.5 text-xs">
          {availableColors.map((c) => (
            <button
              key={c.name}
              onClick={() => setSelectedColor(selectedColor === c.name ? 'ALL' : c.name)}
              className={`w-full flex items-center gap-2.5 py-1.5 px-2 text-left transition-colors ${
                selectedColor === c.name ? 'bg-white font-bold text-[#542C3A]' : 'text-[#8D857D] hover:text-[#16151A]'
              }`}
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                style={{ backgroundColor: c.hex }}
              />
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Filter Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-[11px] tracking-[0.2em] uppercase font-bold text-[#16151A]">
            Max Price
          </label>
          <span className="text-xs font-semibold tabular-nums">${priceRange.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min={800}
          max={6000}
          step={100}
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full accent-[#542C3A]"
        />
        <div className="flex justify-between text-[10px] text-[#8D857D] mt-1 tabular-nums">
          <span>$800</span>
          <span>$6,000</span>
        </div>
      </div>
    </div>
  );

  return (
    <div id="shop-catalog-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] min-h-screen text-[#16151A]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="border-b border-[#16151A]/10 pb-6 sm:pb-8 mb-6 sm:mb-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
              Maison Catalog
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal uppercase tracking-wider">
              {selectedCategory === 'ALL' ? 'The Complete Collection' : selectedCategory}
            </h1>
            <p className="text-xs text-[#8D857D] uppercase tracking-widest mt-2 font-light tabular-nums">
              Showing {filteredProducts.length} curated luxury {filteredProducts.length === 1 ? 'creation' : 'creations'}
            </p>
          </div>

          {/* Quick Clear & Mobile/Tablet Filter Button */}
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-4 shrink-0">
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="text-xs text-[#542C3A] hover:underline flex items-center gap-1 font-medium uppercase tracking-wider py-2 whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}

            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden px-4 py-2.5 bg-[#16151A] text-[#F6F1EA] text-xs font-medium uppercase tracking-widest flex items-center gap-2 whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#B89A62]" />
              <span>Filter &amp; Sort ({filteredProducts.length})</span>
            </button>
          </div>
        </div>

        {/* Category Navigation Tabs (Responsive horizontal scroll on mobile/tablet) */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-4 mb-6 sm:mb-8 border-b border-[#16151A]/10 text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 sm:px-4 py-2 transition-all duration-200 whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#16151A] text-[#F6F1EA] font-semibold'
                  : 'text-[#8D857D] hover:text-[#16151A] hover:bg-white/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Mobile & Tablet Filter Drawer */}
        {isMobileFilterOpen && (
          <div
            onClick={() => setIsMobileFilterOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs lg:hidden animate-fadeIn"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-y-0 left-0 w-full max-w-sm h-[100dvh] bg-[#FAF7F2] text-[#16151A] shadow-2xl flex flex-col border-r border-[#16151A]/10 animate-slideRight"
            >
              <div className="p-4 sm:p-6 border-b border-[#16151A]/10 flex items-center justify-between gap-3 shrink-0">
                <div>
                  <h2 className="font-serif text-xl uppercase tracking-wider">Filter &amp; Sort</h2>
                  <p className="text-[11px] text-[#8D857D] tabular-nums">{filteredProducts.length} pieces matched</p>
                </div>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center hover:text-[#542C3A]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6">
                {renderFilterControls()}
              </div>

              <div className="p-4 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#16151A]/10 bg-[#F6F1EA] flex gap-3 shrink-0">
                {hasActiveFilters && (
                  <button
                    onClick={clearAllFilters}
                    className="px-4 py-3 border border-[#16151A]/20 text-xs uppercase tracking-wider font-medium hover:border-[#16151A]"
                  >
                    Reset
                  </button>
                )}
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="flex-1 py-3 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#16151A] transition-colors"
                >
                  Show {filteredProducts.length} Pieces
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Grid: Sidebar Filters + Products */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28 bg-[#FAF7F2] p-6 border border-[#16151A]/10">
            {renderFilterControls()}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9 min-w-0">
            {filteredProducts.length === 0 ? (
              <div className="bg-[#FAF7F2] p-10 sm:p-16 text-center border border-[#16151A]/10">
                <h3 className="font-serif text-2xl text-[#8D857D] italic">No creations match these criteria.</h3>
                <p className="text-xs text-[#8D857D] mt-2 max-w-sm mx-auto">
                  Try adjusting your size, color or collection filters to view available atelier pieces.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="mt-6 px-6 py-3 bg-[#16151A] text-[#F6F1EA] text-xs font-medium uppercase tracking-widest hover:bg-[#542C3A] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
