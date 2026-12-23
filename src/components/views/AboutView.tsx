import React from 'react';
import { useMaison } from '../../lib/stateStore';
import { Sparkles, ArrowRight, ShieldCheck, Scissors } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { navigate } = useMaison();

  return (
    <div id="about-maison-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Hero Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-3">
            The Maison Story
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal uppercase tracking-wider leading-tight">
            The Woman Behind the Vision
          </h1>
          <p className="font-serif italic text-base sm:text-xl lg:text-2xl text-[#542C3A] mt-3 sm:mt-4 font-light">
            &ldquo;Crafting timeless garments where architectural discipline meets modern feminine poetry.&rdquo;
          </p>
        </div>

        {/* 1. Designer Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center mb-16 sm:mb-28">
          <div className="lg:col-span-6 relative aspect-[3/4] max-h-[680px] w-full overflow-hidden bg-neutral-200">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop"
              alt="Yasmeen Farhan Atelier Portrait"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 border border-[#16151A]/10 pointer-events-none" />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block">
              FOUNDER & CREATIVE DIRECTOR
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal uppercase">
              Yasmeen Farhan
            </h2>
            <div className="space-y-4 text-sm text-[#8D857D] leading-relaxed font-light">
              <p>
                Founded on the belief that fashion should function as an expressive language of empowerment, Yasmeen Farhan establishes a contemporary perspective on luxury couture.
              </p>
              <p>
                By harmonizing the disciplined tailoring traditions of European ateliers with the flowing, sculptural sensibilities of Middle Eastern heritage, each collection honors the female form with uncompromised sophistication.
              </p>
              <p>
                Rather than chasing seasonal ephemerality, the Maison dedicates hundreds of hours to developing timeless silhouettes designed to be cherished, worn, and passed forward as modern heirlooms.
              </p>
            </div>

            <div className="pt-2 flex flex-col min-[420px]:flex-row items-stretch min-[420px]:items-center gap-4 sm:gap-6">
              <button
                onClick={() => navigate('/appointment')}
                className="px-6 py-3.5 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#16151A] transition-colors text-center whitespace-nowrap"
              >
                Book Private Salon
              </button>
              <button
                onClick={() => navigate('/atelier')}
                className="text-xs uppercase tracking-widest font-semibold text-[#16151A] hover:underline py-2 text-center min-[420px]:text-left whitespace-nowrap"
              >
                View Atelier Craft &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* 2. Core Pillars: Philosophy, Inspiration, Process, Vision */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 sm:py-16 border-y border-[#16151A]/10 mb-16 sm:mb-28">
          <div className="space-y-3">
            <span className="text-xs font-serif italic text-[#542C3A] block">01 / Foundation</span>
            <h3 className="font-serif text-xl uppercase font-semibold">Philosophy</h3>
            <p className="text-xs text-[#8D857D] leading-relaxed font-light">
              Subtlety over volume. We believe authentic luxury communicates through the weight of silk, the precision of a dart, and the ease of motion.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-serif italic text-[#542C3A] block">02 / Aesthetics</span>
            <h3 className="font-serif text-xl uppercase font-semibold">Inspiration</h3>
            <p className="text-xs text-[#8D857D] leading-relaxed font-light">
              Drawn from contemporary architecture, nocturnal flora, desert horizons, and the quiet dignity of classical sculptural drapery.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-serif italic text-[#542C3A] block">03 / Atelier</span>
            <h3 className="font-serif text-xl uppercase font-semibold">Craftsmanship</h3>
            <p className="text-xs text-[#8D857D] leading-relaxed font-light">
              Every garment is created with double-faced Italian silks, hand-sewn seed pearls, and internal spring-steel boning channels engineered for comfort.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-serif italic text-[#542C3A] block">04 / Future</span>
            <h3 className="font-serif text-xl uppercase font-semibold">Vision</h3>
            <p className="text-xs text-[#8D857D] leading-relaxed font-light">
              To build a global luxury house that champions slow couture, ethical atelier working standards, and timeless silhouettes.
            </p>
          </div>
        </div>

        {/* 3. The Design Process */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block">
              FROM CONCEPT TO CREATION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal uppercase">
              The Design Process
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-[#8D857D] leading-relaxed font-light">
              <p>
                <strong>1. Silhouette Sketching:</strong> Freehand charcoal and ink studies that capture gesture, posture, and line before needle touches fabric.
              </p>
              <p>
                <strong>2. Toile Draping:</strong> Direct draping on live mannequins using unbleached calico to sculpt proportion and movement.
              </p>
              <p>
                <strong>3. Textile Formulation:</strong> Sourcing high-grade natural silks from Como and artisanal hand-weavers.
              </p>
              <p>
                <strong>4. Master Hand Construction:</strong> Over 40 to 80 hours of meticulous hand-tailoring, blind hemming, and pearl placement.
              </p>
            </div>

            <div className="pt-4">
              <button
                onClick={() => navigate('/shop')}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#16151A] text-[#F6F1EA] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#542C3A] transition-colors"
              >
                Discover the Creations
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 min-[420px]:grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop"
              alt="Design Process 1"
              referrerPolicy="no-referrer"
              className="w-full aspect-[3/4] object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop"
              alt="Design Process 2"
              referrerPolicy="no-referrer"
              className="w-full aspect-[3/4] object-cover min-[420px]:mt-8"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
