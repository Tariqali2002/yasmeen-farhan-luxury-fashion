import React, { useState, useEffect } from 'react';
import { useMaison } from '../../lib/stateStore';
import { ProductCard } from '../common/ProductCard';
import {
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Share2,
  Calendar
} from 'lucide-react';

interface ProductDetailViewProps {
  slug: string;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ slug }) => {
  const {
    getProductBySlug,
    products,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setIsSizeGuideOpen,
    navigate,
    showToast
  } = useMaison();

  const product = getProductBySlug(slug);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string }>({
    name: 'Midnight Ink',
    hex: '#16151A'
  });
  const [quantity, setQuantity] = useState(1);

  // Accordion states
  const [openAccordions, setOpenAccordions] = useState<{ [key: string]: boolean }>({
    description: true,
    material: true,
    fit: false,
    shipping: false,
    returns: false
  });

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || 'S');
      setSelectedColor(product.colors[0] || { name: 'Midnight Ink', hex: '#16151A' });
      setActiveImageIndex(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [slug, product]);

  if (!product) {
    return (
      <div className="min-h-screen pt-36 pb-24 px-4 text-center flex flex-col items-center justify-center bg-[#F6F1EA]">
        <h2 className="font-serif text-3xl text-[#16151A]">Creation Not Found</h2>
        <p className="text-xs text-[#8D857D] mt-2 max-w-sm">
          The piece you are looking for may have been archived or is part of a private preview salon.
        </p>
        <button
          onClick={() => navigate('/shop')}
          className="mt-6 px-8 py-3 bg-[#16151A] text-[#F6F1EA] text-xs uppercase tracking-widest hover:bg-[#542C3A] transition-colors"
        >
          RETURN TO SHOP
        </button>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddToBag = () => {
    if (!selectedSize) {
      showToast('Please select a size', 'Choose your preferred size before adding to bag.', 'error');
      return;
    }
    addToCart(product, selectedSize, selectedColor.name, selectedColor.hex, quantity);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link Copied', 'Product link copied to clipboard.');
    }
  };

  // Related products
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.collectionId === product.collectionId))
    .slice(0, 4);

  return (
    <div id="product-detail-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-[11px] sm:text-xs text-[#8D857D] tracking-widest uppercase mb-6 sm:mb-8 flex flex-wrap items-center gap-x-2 gap-y-1">
          <button onClick={() => navigate('/')} className="hover:text-[#16151A]">Home</button>
          <span aria-hidden="true">/</span>
          <button onClick={() => navigate('/shop')} className="hover:text-[#16151A]">Shop</button>
          <span aria-hidden="true">/</span>
          <button onClick={() => navigate(`/shop?category=${encodeURIComponent(product.category)}`)} className="hover:text-[#16151A]">
            {product.category}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#16151A] truncate max-w-[200px] sm:max-w-xs">{product.name}</span>
        </nav>

        {/* 2-Column Product Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Left: Luxury Editorial Image Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-3 sm:space-y-4">
            {/* Main Stage Image */}
            <div className="relative aspect-[3/4] w-full bg-[#EDE7DF] overflow-hidden">
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-500"
              />

              {/* Wishlist Button Overlay */}
              <button
                onClick={() => toggleWishlist(product)}
                aria-label={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md shadow-md transition-colors ${
                  inWishlist
                    ? 'bg-[#542C3A] text-[#F6F1EA]'
                    : 'bg-white/80 text-[#16151A] hover:bg-white hover:text-[#542C3A]'
                }`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Thumbnail Row */}
            {product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 sm:w-24 aspect-3/4 overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx ? 'border-[#542C3A] opacity-100 scale-95' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details & Purchase Form */}
          <div className="lg:col-span-5 space-y-8">
            {/* Header info */}
            <div>
              {product.collectionName && (
                <button
                  onClick={() => navigate(`/collections/${product.collectionId || 'midnight-bloom'}`)}
                  className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold hover:underline block mb-2"
                >
                  COLLECTION: {product.collectionName}
                </button>
              )}
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
                {product.name}
              </h1>
              {product.tagline && (
                <p className="text-xs sm:text-sm text-[#8D857D] font-light mt-1.5 italic">
                  {product.tagline}
                </p>
              )}

              {/* Price & SKU */}
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#16151A]/10 pb-4">
                <div className="flex items-baseline gap-3 tabular-nums">
                  <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#16151A]">
                    ${product.price.toLocaleString()}
                  </span>
                  {product.compareAtPrice && product.compareAtPrice > product.price && (
                    <span className="text-base text-[#8D857D] line-through">
                      ${product.compareAtPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-mono text-[#8D857D]">SKU: {product.sku}</span>
              </div>
            </div>

            {/* Color Selector */}
            <div className="space-y-3">
              <div className="flex justify-between text-xs">
                <span className="uppercase tracking-widest font-semibold text-[#16151A]">
                  Color: <span className="font-normal text-[#8D857D]">{selectedColor.name}</span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`group flex items-center gap-2 p-2 border rounded-xs transition-all ${
                      selectedColor.name === color.name
                        ? 'border-[#542C3A] bg-white shadow-xs'
                        : 'border-transparent hover:border-[#16151A]/20'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-xs text-[#16151A] pr-1 whitespace-nowrap">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector + Size Guide */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="uppercase tracking-widest font-semibold text-[#16151A]">
                  Size: <span className="font-normal text-[#8D857D]">{selectedSize}</span>
                </span>
                <button
                  id="open-size-guide-btn"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-[11px] uppercase tracking-wider text-[#542C3A] underline font-medium hover:text-[#16151A]"
                >
                  Size & Measurement Guide
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2 text-xs">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 font-semibold transition-all uppercase tracking-wider border ${
                      selectedSize === size
                        ? 'bg-[#16151A] text-[#F6F1EA] border-[#16151A]'
                        : 'bg-white text-[#16151A] border-[#16151A]/15 hover:border-[#16151A]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <div className="flex flex-col min-[480px]:flex-row min-[480px]:items-center justify-between gap-1 text-[11px] text-[#8D857D] pt-1">
                <span className="text-emerald-700 font-medium tabular-nums">
                  In Stock in Paris Atelier ({product.inventory} available)
                </span>
                <span>Complimentary Tailoring Available</span>
              </div>
            </div>

            {/* Add to Bag Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-col min-[380px]:flex-row gap-3">
                {/* Quantity */}
                <div className="flex items-center justify-between min-[380px]:justify-start border border-[#16151A]/20 bg-white shrink-0">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3.5 hover:bg-[#F6F1EA]"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-semibold tabular-nums">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3.5 hover:bg-[#F6F1EA]"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag */}
                <button
                  id="add-to-bag-btn"
                  onClick={handleAddToBag}
                  className="flex-1 py-4 px-4 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.18em] sm:tracking-[0.22em] uppercase hover:bg-[#16151A] transition-all flex items-center justify-center gap-2 shadow-lg whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4 text-[#B89A62] shrink-0" />
                  <span>Add to Shopping Bag</span>
                </button>
              </div>

              {/* Appointment / Bespoke fitting option */}
              <button
                onClick={() => navigate('/appointment')}
                className="w-full py-3.5 px-4 border border-[#16151A]/20 text-[#16151A] text-xs font-medium tracking-[0.14em] uppercase hover:border-[#16151A] hover:bg-white transition-colors flex items-center justify-center gap-2 text-center"
              >
                <Calendar className="w-3.5 h-3.5 text-[#B89A62] shrink-0" />
                <span>Book Private Fitting Appointment</span>
              </button>
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-4 py-4 border-y border-[#16151A]/10 text-xs text-[#8D857D]">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-[#B89A62] shrink-0" />
                <span>White-Glove Insured Delivery</span>
              </div>
              <div className="flex items-center gap-2.5">
                <RotateCcw className="w-4 h-4 text-[#B89A62] shrink-0" />
                <span>Complimentary 14-Day Returns</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="divide-y divide-[#16151A]/10 text-xs">
              {/* Description */}
              <div className="py-3.5">
                <button
                  onClick={() => toggleAccordion('description')}
                  className="w-full flex justify-between items-center text-left uppercase tracking-widest font-bold text-[#16151A]"
                >
                  <span>DESCRIPTION</span>
                  {openAccordions.description ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openAccordions.description && (
                  <div className="mt-3 text-[#8D857D] leading-relaxed font-light space-y-2 animate-fadeIn">
                    <p>{product.description}</p>
                    <p className="italic text-[#542C3A]">Origin: {product.details.origin}</p>
                  </div>
                )}
              </div>

              {/* Material & Care */}
              <div className="py-3.5">
                <button
                  onClick={() => toggleAccordion('material')}
                  className="w-full flex justify-between items-center text-left uppercase tracking-widest font-bold text-[#16151A]"
                >
                  <span>MATERIAL & CARE</span>
                  {openAccordions.material ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openAccordions.material && (
                  <div className="mt-3 text-[#8D857D] leading-relaxed space-y-2 animate-fadeIn">
                    <p><strong>Fabric Composition:</strong> {product.details.material}</p>
                    <p><strong>Garment Care:</strong> {product.details.care}</p>
                  </div>
                )}
              </div>

              {/* Size & Fit */}
              <div className="py-3.5">
                <button
                  onClick={() => toggleAccordion('fit')}
                  className="w-full flex justify-between items-center text-left uppercase tracking-widest font-bold text-[#16151A]"
                >
                  <span>SIZE & FIT</span>
                  {openAccordions.fit ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openAccordions.fit && (
                  <div className="mt-3 text-[#8D857D] leading-relaxed space-y-2 animate-fadeIn">
                    <p>{product.details.fit}</p>
                    <p>The model is 178 cm / 5&apos;10&quot; wearing size Small.</p>
                  </div>
                )}
              </div>

              {/* Shipping */}
              <div className="py-3.5">
                <button
                  onClick={() => toggleAccordion('shipping')}
                  className="w-full flex justify-between items-center text-left uppercase tracking-widest font-bold text-[#16151A]"
                >
                  <span>SHIPPING & DELIVERY</span>
                  {openAccordions.shipping ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openAccordions.shipping && (
                  <div className="mt-3 text-[#8D857D] leading-relaxed space-y-2 animate-fadeIn">
                    <p>{product.details.shippingInfo || 'All orders are dispatched in signature Maison presentation boxes via carbon-neutral express courier.'}</p>
                    <p>Complimentary shipping on orders over $1,500.</p>
                  </div>
                )}
              </div>

              {/* Returns */}
              <div className="py-3.5">
                <button
                  onClick={() => toggleAccordion('returns')}
                  className="w-full flex justify-between items-center text-left uppercase tracking-widest font-bold text-[#16151A]"
                >
                  <span>RETURNS & EXCHANGES</span>
                  {openAccordions.returns ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openAccordions.returns && (
                  <div className="mt-3 text-[#8D857D] leading-relaxed space-y-2 animate-fadeIn">
                    <p>We welcome returns within 14 days of receipt for all unworn garments with security tags attached. Custom bespoke bridal creations are non-refundable.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* YOU MAY ALSO LIKE */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 sm:mt-24 lg:mt-28 pt-12 sm:pt-16 border-t border-[#16151A]/10">
            <div className="text-center mb-8 sm:mb-12">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
                Curated Selections
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl uppercase">You May Also Admire</h3>
            </div>

            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {relatedProducts.map((relProduct) => (
                <ProductCard key={relProduct.id} product={relProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
