import React from 'react';
import { useMaison } from '../../lib/stateStore';
import { ProductCard } from '../common/ProductCard';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

interface CollectionDetailViewProps {
  slug: string;
}

export const CollectionDetailView: React.FC<CollectionDetailViewProps> = ({ slug }) => {
  const { getCollectionBySlug, products, navigate } = useMaison();

  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return (
      <div className="min-h-screen pt-36 pb-24 text-center px-4 flex flex-col items-center justify-center bg-[#F6F1EA]">
        <h2 className="font-serif text-3xl">Collection Not Found</h2>
        <button
          onClick={() => navigate('/collections')}
          className="mt-6 px-8 py-3 bg-[#16151A] text-[#F6F1EA] text-xs uppercase tracking-widest"
        >
          VIEW ALL COLLECTIONS
        </button>
      </div>
    );
  }

  // Products belonging to this collection
  const collectionProducts = products.filter(
    (p) => p.collectionId === collection.id || collection.productIds?.includes(p.id) || p.collectionName === collection.name
  );

  return (
    <div id="collection-detail-page" className="pt-[60px] sm:pt-[76px] pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      {/* Full-width Editorial Hero */}
      <section className="relative w-full min-h-[55dvh] sm:min-h-[65dvh] lg:min-h-[75dvh] overflow-hidden bg-[#16151A] flex items-end">
        <img
          src={collection.heroImage}
          alt={collection.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover brightness-75 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16151A] via-black/40 to-transparent" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-16 pt-16 text-[#F6F1EA]">
          <button
            onClick={() => navigate('/collections')}
            className="text-xs uppercase tracking-[0.2em] text-[#B89A62] hover:text-white flex items-center gap-2 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Collections</span>
          </button>
          <span className="text-[10px] sm:text-xs tracking-[0.35em] uppercase text-[#B89A62] block mb-2 font-medium">
            {collection.season} {collection.year}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-7xl font-normal uppercase tracking-wider">
            {collection.name}
          </h1>
          <p className="font-serif italic text-base sm:text-xl lg:text-2xl text-[#F6F1EA]/90 mt-2 max-w-2xl font-light">
            {collection.tagline}
          </p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-12 sm:py-20 lg:py-24 border-b border-[#16151A]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4 sm:space-y-6">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block">
            Editorial Statement
          </span>
          <p className="font-serif text-xl sm:text-3xl lg:text-4xl leading-relaxed text-[#16151A] font-normal">
            &ldquo;{collection.description}&rdquo;
          </p>
        </div>
      </section>

      {/* Lookbook Gallery */}
      {collection.lookbookImages.length > 0 && (
        <section className="py-14 sm:py-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#16151A]/10">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block mb-2">
              Campaign Archive
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl uppercase">The Lookbook</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {collection.lookbookImages.map((img, index) => (
              <div key={index} className="aspect-[3/4] overflow-hidden bg-neutral-200 group">
                <img
                  src={img}
                  alt={`Look ${index + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Included Pieces */}
      <section className="py-14 sm:py-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-3">
          <div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block mb-2">
              Collection Pieces
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl uppercase">Shop the Silhouettes</h3>
          </div>
          <button
            onClick={() => navigate('/shop')}
            className="text-xs uppercase tracking-widest font-semibold text-[#542C3A] hover:underline self-start sm:self-auto whitespace-nowrap"
          >
            View All Catalog &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {collectionProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>
    </div>
  );
};
