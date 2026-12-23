import React, { useEffect } from 'react';
import { useMaison } from '../../lib/stateStore';
import { X, Sparkles } from 'lucide-react';

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, setIsSizeGuideOpen, navigate } = useMaison();

  useEffect(() => {
    if (!isSizeGuideOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSizeGuideOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isSizeGuideOpen, setIsSizeGuideOpen]);

  if (!isSizeGuideOpen) return null;

  const rows = [
    { size: 'XS', fr: '34', uk: '6', us: '2', it: '38', bust: '82 / 32"', waist: '62 / 24.5"', hip: '88 / 34.5"' },
    { size: 'S', fr: '36', uk: '8', us: '4', it: '40', bust: '86 / 34"', waist: '66 / 26"', hip: '92 / 36"' },
    { size: 'M', fr: '38', uk: '10', us: '6', it: '42', bust: '90 / 35.5"', waist: '70 / 27.5"', hip: '96 / 38"' },
    { size: 'L', fr: '40', uk: '12', us: '8', it: '44', bust: '94 / 37"', waist: '74 / 29"', hip: '100 / 39.5"' },
    { size: 'XL', fr: '42', uk: '14', us: '10', it: '46', bust: '98 / 38.5"', waist: '78 / 31"', hip: '104 / 41"' }
  ];

  return (
    <div
      id="size-guide-modal-backdrop"
      onClick={() => setIsSizeGuideOpen(false)}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F6F1EA] text-[#16151A] w-full max-w-2xl border border-[#16151A]/10 shadow-2xl p-4 sm:p-8 animate-fadeIn max-h-[90dvh] overflow-y-auto overscroll-contain"
      >
        <div className="flex items-start justify-between border-b border-[#16151A]/10 pb-4 gap-3">
          <div className="min-w-0">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] block font-medium">
              Maison Size &amp; Fit Guide
            </span>
            <h3 className="font-serif text-xl sm:text-2xl uppercase mt-0.5">International Sizing Chart</h3>
          </div>
          <button
            id="close-size-guide-btn"
            onClick={() => setIsSizeGuideOpen(false)}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#8D857D] hover:text-[#16151A] shrink-0"
            aria-label="Close size guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Size Table */}
        <p className="text-[11px] text-[#8D857D] mt-4 sm:hidden">Swipe horizontally to view all measurements.</p>
        <div className="mt-2 sm:mt-6 overflow-x-auto -mx-1 px-1">
          <table className="w-full min-w-[540px] text-xs text-left border-collapse tabular-nums">
            <thead>
              <tr className="border-b border-[#16151A] text-[11px] tracking-wider uppercase font-semibold text-[#16151A]">
                <th className="py-2.5 px-3 sticky left-0 bg-[#F6F1EA] z-10">Size</th>
                <th className="py-2.5 px-3">FR</th>
                <th className="py-2.5 px-3">UK</th>
                <th className="py-2.5 px-3">US</th>
                <th className="py-2.5 px-3">IT</th>
                <th className="py-2.5 px-3">Bust (cm/in)</th>
                <th className="py-2.5 px-3">Waist (cm/in)</th>
                <th className="py-2.5 px-3">Hip (cm/in)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#16151A]/10">
              {rows.map((r) => (
                <tr key={r.size}>
                  <td className="py-3 px-3 font-semibold sticky left-0 bg-[#F6F1EA] z-10">{r.size}</td>
                  <td className="py-3 px-3">{r.fr}</td>
                  <td className="py-3 px-3">{r.uk}</td>
                  <td className="py-3 px-3">{r.us}</td>
                  <td className="py-3 px-3">{r.it}</td>
                  <td className="py-3 px-3 whitespace-nowrap">{r.bust}</td>
                  <td className="py-3 px-3 whitespace-nowrap">{r.waist}</td>
                  <td className="py-3 px-3 whitespace-nowrap">{r.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Measuring Guide & Bespoke Tailoring Note */}
        <div className="mt-6 sm:mt-8 bg-[#FAF7F2] border border-[#16151A]/10 p-4 sm:p-5 space-y-3 text-xs text-[#8D857D]">
          <div className="flex items-center gap-2 text-[#542C3A] font-semibold">
            <Sparkles className="w-4 h-4 text-[#B89A62] shrink-0" />
            <span className="tracking-wider uppercase">Bespoke Fitting &amp; Custom Tailoring</span>
          </div>
          <p className="leading-relaxed">
            All evening gowns include 4cm interior seam allowances for personal tailoring adjustments.
            For custom made-to-measure bridal and gala silhouettes, our private atelier provides personalized fitting sessions.
          </p>
          <div className="pt-2">
            <button
              onClick={() => {
                setIsSizeGuideOpen(false);
                navigate('/appointment');
              }}
              className="text-[#16151A] underline hover:text-[#542C3A] font-medium tracking-wide uppercase text-left"
            >
              Book a Private Styling &amp; Fitting Appointment &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
