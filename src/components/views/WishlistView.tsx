import React from 'react';
import { useMaison } from '../../lib/stateStore';
import { ProductCard } from '../common/ProductCard';
import { Heart, ArrowRight } from 'lucide-react';

export const WishlistView: React.FC = () => {
  const { wishlist, clearWishlist, navigate } = useMaison();

  return (
    <div id="wishlist-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#16151A]/10 pb-6 sm:pb-8 mb-8 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
              Curated Wishes
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal uppercase tracking-wider">
              Saved Pieces
            </h1>
            <p className="text-xs text-[#8D857D] uppercase tracking-widest mt-1 tabular-nums">
              {wishlist.length} {wishlist.length === 1 ? 'Creation' : 'Creations'} in your private wishlist
            </p>
          </div>

          {wishlist.length > 0 && (
            <button
              onClick={clearWishlist}
              className="text-xs uppercase tracking-widest text-[#8D857D] hover:text-[#542C3A] underline self-start sm:self-auto whitespace-nowrap"
            >
              Clear All Wishlist
            </button>
          )}
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-[#FAF7F2] p-10 sm:p-16 text-center border border-[#16151A]/10 space-y-6">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto border border-[#16151A]/10">
              <Heart className="w-6 h-6 text-[#8D857D]" />
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#8D857D] italic">Your wishlist is currently empty.</h3>
            <p className="text-xs text-[#8D857D] max-w-sm mx-auto font-light">
              Tap the heart icon on any silhouette in our catalog to curate your personal luxury lookbook.
            </p>
            <button
              onClick={() => navigate('/shop')}
              className="px-8 py-3.5 bg-[#16151A] text-[#F6F1EA] text-xs font-medium tracking-[0.25em] uppercase hover:bg-[#542C3A] transition-colors"
            >
              Explore Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
