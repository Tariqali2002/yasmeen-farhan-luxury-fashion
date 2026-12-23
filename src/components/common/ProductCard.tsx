import React, { useState } from 'react';
import { Product } from '../../types';
import { useMaison } from '../../lib/stateStore';
import { Heart, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  showQuickAdd?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, showQuickAdd = true }) => {
  const { navigate, addToCart, toggleWishlist, isInWishlist } = useMaison();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'S');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || { name: 'Standard', hex: '#16151A' });
  const [showSizeQuickSelect, setShowSizeQuickSelect] = useState(false);
  const [imgError, setImgError] = useState(false);

  const inWishlist = isInWishlist(product.id);
  const primaryImage = product.images[0] || '';
  const secondaryImage = product.images[1] || primaryImage;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.sizes.length > 1 && !showSizeQuickSelect) {
      setShowSizeQuickSelect(true);
      return;
    }
    addToCart(product, selectedSize, selectedColor.name, selectedColor.hex, 1);
    setShowSizeQuickSelect(false);
  };

  const handleSizeClick = (e: React.MouseEvent, size: string) => {
    e.stopPropagation();
    setSelectedSize(size);
    addToCart(product, size, selectedColor.name, selectedColor.hex, 1);
    setShowSizeQuickSelect(false);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group flex flex-col relative text-[#16151A] select-none min-w-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowSizeQuickSelect(false);
      }}
    >
      {/* Image Container */}
      <div
        onClick={() => navigate(`/product/${product.slug}`)}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#EDE7DF] cursor-pointer"
      >
        {/* Subtle Image Tag */}
        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 flex flex-col gap-1">
          {product.isNewArrival && (
            <span className="bg-[#16151A] text-[#F6F1EA] text-[9px] font-medium tracking-[0.18em] uppercase px-2 py-0.5 sm:py-1">
              NEW
            </span>
          )}
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="bg-[#542C3A] text-[#F6F1EA] text-[9px] font-medium tracking-[0.18em] uppercase px-2 py-0.5 sm:py-1">
              EXCLUSIVE
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}
          className={`absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 p-2 min-w-[34px] min-h-[34px] flex items-center justify-center rounded-full backdrop-blur-xs transition-all duration-300 ${
            inWishlist
              ? 'bg-[#542C3A] text-[#F6F1EA]'
              : 'bg-white/85 text-[#16151A] hover:bg-white hover:text-[#542C3A]'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${inWishlist ? 'fill-current' : ''}`} />
        </button>

        {/* Product Images with Cross-fade transition and fallback */}
        {imgError || !primaryImage ? (
          <div className="absolute inset-0 bg-gradient-to-br from-[#EDE7DF] via-[#F6F1EA] to-[#E2D8CC] flex flex-col items-center justify-center p-4 text-center">
            <span className="font-serif text-lg text-[#542C3A] leading-snug">{product.name}</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#8D857D] mt-1">{product.category}</span>
          </div>
        ) : (
          <>
            <img
              src={primaryImage}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                isHovered && product.images.length > 1 ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
              }`}
            />
            {product.images.length > 1 && (
              <img
                src={secondaryImage}
                alt={`${product.name} alternate view`}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                  isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
                }`}
              />
            )}
          </>
        )}

        {/* Quick Add Overlay — accessible on hover on desktop and cleanly reachable on touch devices */}
        {showQuickAdd && (
          <div
            className={`absolute inset-x-0 bottom-0 p-2 sm:p-3 z-20 transition-all duration-200 ${
              showSizeQuickSelect
                ? 'opacity-100 translate-y-0'
                : 'opacity-100 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0'
            }`}
          >
            {showSizeQuickSelect ? (
              <div className="bg-[#16151A] text-[#F6F1EA] p-2 flex flex-wrap items-center justify-center gap-1 shadow-lg animate-fadeIn">
                <span className="text-[9px] uppercase tracking-wider text-[#8D857D] w-full text-center mb-0.5 sm:w-auto sm:mb-0 sm:mr-1">
                  Select Size:
                </span>
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={(e) => handleSizeClick(e, s)}
                    className="px-2.5 py-1.5 text-[11px] hover:bg-[#542C3A] hover:text-[#F6F1EA] transition-colors font-medium min-w-[32px]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : (
              <button
                onClick={handleQuickAdd}
                className="w-full py-2 sm:py-2.5 bg-[#16151A]/90 hover:bg-[#542C3A] text-[#F6F1EA] text-[10px] sm:text-[11px] font-medium tracking-[0.16em] sm:tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-1.5 sm:gap-2 backdrop-blur-xs shadow-md whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#B89A62] shrink-0" />
                <span>Quick Add</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Info details */}
      <div className="pt-3 pb-1 flex flex-col justify-between flex-1 min-w-0">
        <div className="min-w-0">
          {/* Collection or Category Tag */}
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#8D857D] font-medium block mb-1 truncate">
            {product.collectionName || product.category}
          </span>

          {/* Title */}
          <h3
            onClick={() => navigate(`/product/${product.slug}`)}
            className="font-serif text-base sm:text-lg font-medium leading-snug cursor-pointer group-hover:text-[#542C3A] transition-colors break-words"
          >
            {product.name}
          </h3>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          {/* Price */}
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-sm font-semibold tracking-tight text-[#16151A]">
              ${product.price.toLocaleString()}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-xs text-[#8D857D] line-through">
                ${product.compareAtPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Color swatches */}
          {product.colors.length > 1 && (
            <div className="flex items-center gap-1.5 shrink-0">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColor(c);
                  }}
                  title={c.name}
                  aria-label={`Select color ${c.name}`}
                  className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                    selectedColor.name === c.name ? 'border-[#16151A] scale-110' : 'border-black/20'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
