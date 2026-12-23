import React from 'react';
import { useMaison } from '../../lib/stateStore';
import { ProductCard } from '../common/ProductCard';
import { ArrowRight, ChevronDown, Sparkles, ArrowUpRight, Scissors, Feather, Compass, Gem } from 'lucide-react';

export const HomeView: React.FC = () => {
  const { products, collections, journalPosts, navigate } = useMaison();

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const featuredCollection = collections.find((c) => c.slug === 'midnight-bloom') || collections[0];
  const recentArticles = journalPosts.slice(0, 3);

  const categories = [
    {
      name: 'EVENING WEAR',
      slug: 'EVENING WEAR',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
      desc: 'Liquid silks, architectural trains & midnight drapery'
    },
    {
      name: 'DRESSES',
      slug: 'DRESSES',
      image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop',
      desc: 'Sunburst pleating & bias-cut columns'
    },
    {
      name: 'READY TO WEAR',
      slug: 'READY TO WEAR',
      image: 'https://images.unsplash.com/photo-1548624149-f9b1859aa9d0?q=80&w=800&auto=format&fit=crop',
      desc: 'Sharp pagode shoulders & fluid silk trousers'
    },
    {
      name: 'SIGNATURE PIECES',
      slug: 'SIGNATURE PIECES',
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop',
      desc: 'Boned silk corsetry & velvet trench capes'
    },
    {
      name: 'NEW ARRIVALS',
      slug: 'NEW ARRIVALS',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop',
      desc: 'Latest releases from the Spring/Summer atelier'
    },
    {
      name: 'ACCESSORIES',
      slug: 'ACCESSORIES',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop',
      desc: 'Hand-hammered brass clutches & gilded details'
    }
  ];

  return (
    <div id="home-page" className="min-h-screen text-[#16151A]">
      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-[#16151A] pt-24 pb-20 sm:py-28">
        {/* Background Image with Dark Vignette Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop"
            alt="Yasmeen Farhan Spring Summer Campaign"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-75 scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16151A] via-black/40 to-black/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#F6F1EA] flex flex-col items-center animate-fadeIn">
          <span className="text-[10px] sm:text-xs md:text-sm tracking-[0.28em] sm:tracking-[0.4em] uppercase text-[#B89A62] mb-3 sm:mb-4 font-medium">
            Spring / Summer 2026 Couture
          </span>

          <h1 className="font-serif text-3xl min-[380px]:text-4xl sm:text-6xl md:text-7xl xl:text-8xl tracking-[0.1em] sm:tracking-[0.15em] uppercase font-normal leading-[1.05] max-w-4xl">
            YASMEEN FARHAN
          </h1>

          <p className="font-serif italic text-base min-[380px]:text-lg sm:text-2xl lg:text-3xl text-[#F6F1EA]/90 mt-3 sm:mt-4 tracking-wide max-w-2xl font-light">
            The New Era of Elegance
          </p>

          <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-5 w-full max-w-xs sm:max-w-none sm:w-auto">
            <button
              id="hero-explore-collection-btn"
              onClick={() => navigate('/collections/midnight-bloom')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.2em] sm:tracking-[0.25em] uppercase hover:bg-[#F6F1EA] hover:text-[#16151A] transition-all duration-300 shadow-lg whitespace-nowrap"
            >
              Explore Collection
            </button>
            <button
              id="hero-shop-arrivals-btn"
              onClick={() => navigate('/shop')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 border border-white/40 text-[#F6F1EA] text-xs font-medium tracking-[0.2em] sm:tracking-[0.25em] uppercase hover:border-white hover:bg-white/10 transition-all duration-300 backdrop-blur-xs whitespace-nowrap"
            >
              Shop New Arrivals
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-5 sm:bottom-8 left-1/2 transform -translate-x-1/2 text-[#F6F1EA]/70 hidden min-[520px]:flex flex-col items-center gap-1.5 animate-bounce">
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </section>

      {/* 2. OVERSIZED EDITORIAL BRAND STATEMENT */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#F6F1EA] border-b border-[#16151A]/10">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Oversized Quote */}
            <div className="lg:col-span-8">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-3 sm:mb-4">
                The Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl xl:text-6xl font-normal leading-[1.15] text-[#16151A] tracking-tight">
                &ldquo;Fashion is a language.
                <br />
                <span className="italic text-[#542C3A]">Wear your story.</span>&rdquo;
              </h2>
            </div>

            {/* Asymmetrical Description */}
            <div className="lg:col-span-4 lg:pl-6 space-y-4 border-l-0 lg:border-l border-[#16151A]/15">
              <p className="text-sm sm:text-base text-[#8D857D] leading-relaxed font-light">
                Yasmeen Farhan articulates contemporary luxury through architectural discipline, sumptuous Italian silks, and uncompromising tailoring.
              </p>
              <p className="text-sm text-[#8D857D] leading-relaxed font-light">
                Every silhouette is designed for the woman who inhabits spaces with quiet authority, emotional intelligence, and timeless grace.
              </p>
              <button
                onClick={() => navigate('/about')}
                className="text-xs uppercase tracking-[0.2em] font-semibold text-[#542C3A] hover:text-[#16151A] flex items-center gap-2 group pt-2"
              >
                <span>Read the Maison Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLECTION: MIDNIGHT BLOOM */}
      {featuredCollection && (
        <section className="py-16 sm:py-24 lg:py-28 bg-[#FAF7F2] border-b border-[#16151A]/10">
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 lg:mb-16 gap-4 sm:gap-6">
              <div>
                <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
                  Featured Collection · {featuredCollection.season} {featuredCollection.year}
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl xl:text-6xl uppercase tracking-wider font-normal">
                  {featuredCollection.name}
                </h2>
              </div>
              <p className="text-sm text-[#8D857D] max-w-md font-light">
                {featuredCollection.tagline}
              </p>
            </div>

            {/* Asymmetric Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <div
                onClick={() => navigate(`/collections/${featuredCollection.slug}`)}
                className="md:col-span-7 relative aspect-[4/5] md:aspect-auto md:min-h-[460px] lg:min-h-[600px] overflow-hidden bg-neutral-200 cursor-pointer group"
              >
                <img
                  src={featuredCollection.heroImage}
                  alt={featuredCollection.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex items-end p-5 sm:p-8 lg:p-12 text-[#F6F1EA]">
                  <div>
                    <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#B89A62] block mb-1">
                      Lookbook Preview
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl uppercase">The Nocturnal Silhouette</h3>
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 flex flex-col justify-between gap-6">
                <div
                  onClick={() => navigate(`/collections/${featuredCollection.slug}`)}
                  className="relative aspect-[4/3] overflow-hidden bg-neutral-200 cursor-pointer group"
                >
                  <img
                    src={featuredCollection.lookbookImages[0]}
                    alt="Lookbook 1"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="bg-[#16151A] text-[#F6F1EA] p-6 sm:p-8 lg:p-10 flex flex-col justify-between flex-1">
                  <div className="space-y-3 sm:space-y-4">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62]">
                      Atelier Notes
                    </span>
                    <p className="font-serif italic text-lg sm:text-xl text-[#F6F1EA]/90 leading-relaxed font-light">
                      &ldquo;Heavy 40-millimetre silks draped with architectural restraint.&rdquo;
                    </p>
                    <p className="text-xs text-[#8D857D] leading-relaxed">
                      {featuredCollection.description}
                    </p>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => navigate(`/collections/${featuredCollection.slug}`)}
                      className="w-full py-3.5 sm:py-4 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.2em] sm:tracking-[0.25em] uppercase hover:bg-[#B89A62] hover:text-[#16151A] transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Discover Collection</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. SHOP CATEGORIES (Large visual blocks) */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#F6F1EA] border-b border-[#16151A]/10">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
              Maison Catalog
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl uppercase tracking-wider font-normal">
              Shop Categories
            </h2>
            <p className="text-sm text-[#8D857D] mt-3 font-light">
              Explore bespoke silhouettes crafted from the finest European mills and master ateliers.
            </p>
          </div>

          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {categories.map((cat) => (
              <div
                key={cat.slug}
                onClick={() => navigate(`/shop?category=${encodeURIComponent(cat.slug)}`)}
                className="group relative aspect-[4/5] overflow-hidden bg-[#EDE7DF] cursor-pointer"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5 sm:p-7 lg:p-8 text-[#F6F1EA]">
                  <h3 className="font-serif text-xl sm:text-2xl uppercase tracking-wider group-hover:text-[#B89A62] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#E5DFD7]/85 mt-1 font-light group-hover:text-white transition-colors">
                    {cat.desc}
                  </p>
                  <div className="mt-3 sm:mt-4 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#B89A62]">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS GRID */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#FAF7F2] border-b border-[#16151A]/10">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-16 gap-4">
            <div>
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
                Curated Selection
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl uppercase tracking-wider font-normal">
                Signature Silhouettes
              </h2>
            </div>
            <button
              onClick={() => navigate('/shop')}
              className="text-xs tracking-[0.2em] uppercase font-semibold text-[#542C3A] hover:text-[#16151A] flex items-center gap-2 group whitespace-nowrap self-start sm:self-auto"
            >
              <span>View All Pieces</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. EDITORIAL CRAFT SECTION: "THE ART OF THE DETAIL" */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#16151A] text-[#F6F1EA]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block">
                Meticulous Atelier Craft
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl xl:text-6xl font-normal leading-tight">
                The Art of the Detail
              </h2>
              <p className="text-sm text-[#A8A097] leading-relaxed font-light">
                True luxury is defined not by ornamentation, but by the rigor of craftsmanship. In the ateliers of Yasmeen Farhan, every seam, pleat, and hand-stitched seed pearl is positioned with sculptural precision.
              </p>

              {/* 4 Detail Pillars */}
              <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-5 sm:gap-6 pt-5 border-t border-white/10">
                <div>
                  <div className="flex items-center gap-2 text-[#B89A62] text-xs font-semibold uppercase tracking-wider mb-1">
                    <Scissors className="w-4 h-4 shrink-0" />
                    <span>Silk &amp; Fabric</span>
                  </div>
                  <p className="text-xs text-[#A8A097]">Heavy 40mm mulberry crepes, Italian velvets and french organza.</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[#B89A62] text-xs font-semibold uppercase tracking-wider mb-1">
                    <Gem className="w-4 h-4 shrink-0" />
                    <span>Embroidery</span>
                  </div>
                  <p className="text-xs text-[#A8A097]">Hand-applied freshwater pearls and gilded cord threadwork.</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[#B89A62] text-xs font-semibold uppercase tracking-wider mb-1">
                    <Compass className="w-4 h-4 shrink-0" />
                    <span>Silhouette</span>
                  </div>
                  <p className="text-xs text-[#A8A097]">Internal boned corsetry and pagode shoulder shaping.</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[#B89A62] text-xs font-semibold uppercase tracking-wider mb-1">
                    <Feather className="w-4 h-4 shrink-0" />
                    <span>Movement</span>
                  </div>
                  <p className="text-xs text-[#A8A097]">Bias-cut columns that flow with fluid grace at every stride.</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigate('/atelier')}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#B89A62] hover:text-[#16151A] transition-colors"
                >
                  Discover the Atelier
                </button>
              </div>
            </div>

            {/* Right Asymmetrical Visuals */}
            <div className="lg:col-span-7 grid grid-cols-1 min-[420px]:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-4 sm:space-y-6">
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop"
                  alt="Craft detail embroidery"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[3/4] object-cover"
                />
                <div className="bg-white/5 p-4 sm:p-6 border border-white/10 text-xs">
                  <span className="text-[10px] tracking-widest uppercase text-[#B89A62] block mb-1">
                    Bespoke Tailoring
                  </span>
                  <p className="text-[#A8A097]">Over 60 hours of hand-construction per couture gown.</p>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6 min-[420px]:pt-8 sm:pt-12">
                <div className="bg-white/5 p-4 sm:p-6 border border-white/10 text-xs">
                  <span className="text-[10px] tracking-widest uppercase text-[#B89A62] block mb-1">
                    Purity of Form
                  </span>
                  <p className="text-[#A8A097]">Uncompromising fabric selection sourced from heritage mills.</p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop"
                  alt="Craft detail silhouette"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. JOURNAL PREVIEW */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#F6F1EA]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-16 gap-4">
            <div>
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
                Editorial Journal
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl uppercase tracking-wider font-normal">
                Stories from the Maison
              </h2>
            </div>
            <button
              onClick={() => navigate('/journal')}
              className="text-xs tracking-[0.2em] uppercase font-semibold text-[#542C3A] hover:text-[#16151A] flex items-center gap-2 group whitespace-nowrap self-start sm:self-auto"
            >
              <span>Read Full Magazine</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {recentArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => navigate(`/journal/${article.slug}`)}
                className="group cursor-pointer flex flex-col min-w-0"
              >
                <div className="aspect-[16/10] overflow-hidden bg-neutral-200 mb-4">
                  <img
                    src={article.heroImage}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#8D857D] uppercase tracking-widest mb-2">
                  <span className="text-[#542C3A] font-semibold">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readingTime}</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium leading-snug group-hover:text-[#542C3A] transition-colors mb-2">
                  {article.title}
                </h3>
                <p className="text-xs text-[#8D857D] line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
