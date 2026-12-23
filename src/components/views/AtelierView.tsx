import React, { useState } from 'react';
import { useMaison } from '../../lib/stateStore';
import { Scissors, Sparkles, Feather, Compass, CheckCircle2, ArrowRight } from 'lucide-react';

export const AtelierView: React.FC = () => {
  const { navigate } = useMaison();
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 'sketching',
      stepNumber: '01',
      title: 'Silhouette Sketching',
      subtitle: 'Capturing Gesture and Architectural Proportion',
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
      narrative: 'The journey of every Yasmeen Farhan creation begins with freehand charcoal and ink sketches. Rather than focusing on decorative surface treatments, the design team isolates the balance of volume, negative space, and the natural posture of the female spine.',
      details: [
        'Exploration of asymmetric drape lines and cowl contours',
        'Study of pagode shoulder elevation and waist pinch geometry',
        'Direct translation into full-scale 3D pattern canvases'
      ]
    },
    {
      id: 'fabric',
      stepNumber: '02',
      title: 'Fabric Selection & Textile Sourcing',
      subtitle: 'Natural Silks, Heavy Crepes & Italian Velvets',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
      narrative: 'We source exclusively from historic family-owned mills in Como, Lyon, and Yorkshire. We select 40-millimetre mulberry silk crepes for their fluid liquid drape, heavyweight silk faille for sculptural volume, and custom-dyed silk georgettes.',
      details: [
        'Double-faced 100% pure Mulberry silk morocain',
        'Crushed silk-rayon velvets with deep light-absorbing luster',
        'OEKO-TEX certified low-impact natural mineral dyes'
      ]
    },
    {
      id: 'embroidery',
      stepNumber: '03',
      title: 'Hand Embroidery & Pearl Placement',
      subtitle: 'Artisanal Needlework and Gilded Threading',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      narrative: 'Each embroidery motif is mapped onto pattern panels prior to garment assembly. Master embroiderers spend dozens of hours hand-attaching natural freshwater seed pearls, micro-beads, and 24-karat gold-infused cord threading.',
      details: [
        'Individual lock-stitching for every single pearl bead',
        'Three-dimensional bullion embroidery and bullion wirework',
        'Discreet placement designed to catch natural movement'
      ]
    },
    {
      id: 'tailoring',
      stepNumber: '04',
      title: 'Bespoke Tailoring & Corsetry',
      subtitle: 'Floating Canvas Chest Pieces & 18-Channel Boning',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop',
      narrative: 'Internal construction is the invisible soul of our garments. Jackets feature hand-padded natural horsehair canvas chests that adapt to body temperature, while our gowns incorporate lightweight spiral steel stays that provide gentle posture support.',
      details: [
        'Floating internal canvas chest piece construction',
        'Hand-sewn pick-stitched lapels and working sleeve buttonholes',
        'Breathable silk-cotton linings with custom interior ribbons'
      ]
    },
    {
      id: 'finishing',
      stepNumber: '05',
      title: 'Finishing & Hand Hemming',
      subtitle: 'French Seams and Rolled Silk Edges',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
      narrative: 'All internal seams are finished as delicate French seams or bound with pure silk bias tape. Gown hems are rolled and blind-stitched by hand, creating a soft, weightless edge that puddles effortlessly over footwear.',
      details: [
        'Fully enclosed French seams with zero raw edges',
        'Hand-rolled and blind-stitched hems with tailoring allowance',
        'Hand-stitched mother-of-pearl closures and antique brass hardware'
      ]
    },
    {
      id: 'inspection',
      stepNumber: '06',
      title: 'Quality Control & Numbered Archival',
      subtitle: '3-Tier Atelier Inspection and White-Glove Packaging',
      image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop',
      narrative: 'Before leaving the Maison, each finished creation undergoes millimeter-level inspection under calibrated daylight lighting. The master couturier signs the archival certificate before the garment is steamed and placed in cedar-lined packaging.',
      details: [
        'Triple-point tension and seam integrity testing',
        'Numbered certificate of authenticity signed by the atelier master',
        'Delivered with bespoke garment bag, cedar hanger, and spare pearls'
      ]
    }
  ];

  const current = steps[activeStep];

  return (
    <div id="atelier-craft-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
            Maison Savoir-Faire
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal uppercase tracking-wider">
            Inside the Atelier
          </h1>
          <p className="text-sm text-[#8D857D] mt-3 font-light">
            Explore the six stages of meticulous craft that define every Yasmeen Farhan garment, from raw silk fibers to final numbered couture presentation.
          </p>
        </div>

        {/* Step Navigation Tabs */}
        <div className="flex items-center justify-start lg:justify-between border-b border-[#16151A]/15 mb-8 sm:mb-12 overflow-x-auto no-scrollbar snap-x snap-mandatory gap-1 sm:gap-2">
          {steps.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveStep(idx)}
              className={`snap-start pb-3 sm:pb-4 px-3 text-[11px] sm:text-xs tracking-[0.12em] uppercase font-semibold whitespace-nowrap shrink-0 transition-all border-b-2 flex items-center gap-1.5 ${
                activeStep === idx
                  ? 'border-[#542C3A] text-[#542C3A]'
                  : 'border-transparent text-[#8D857D] hover:text-[#16151A]'
              }`}
            >
              <span className="text-[10px] opacity-60 tabular-nums">{s.stepNumber}.</span>
              <span>{s.title}</span>
            </button>
          ))}
        </div>

        {/* Active Step Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16 items-center bg-[#FAF7F2] p-4 sm:p-8 lg:p-12 border border-[#16151A]/10 shadow-xs">
          {/* Image */}
          <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden bg-neutral-200">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover animate-fadeIn"
            />
            <div className="absolute top-4 left-4 bg-[#16151A] text-[#F6F1EA] text-xs px-3 py-1 font-mono">
              STAGE {current.stepNumber} / 06
            </div>
          </div>

          {/* Narrative & Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block mb-1">
                {current.subtitle}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal uppercase">
                {current.title}
              </h2>
            </div>

            <p className="text-sm text-[#8D857D] leading-relaxed font-light">
              {current.narrative}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-[#16151A]/10">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#16151A] font-bold block mb-2">
                Atelier Benchmarks:
              </span>
              {current.details.map((d, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-[#8D857D]">
                  <CheckCircle2 className="w-4 h-4 text-[#542C3A] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </div>
              ))}
            </div>

            {/* Stepper Navigation Buttons */}
            <div className="pt-5 sm:pt-6 flex flex-col-reverse min-[420px]:flex-row items-stretch min-[420px]:items-center justify-between gap-3 border-t border-[#16151A]/10">
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className="text-xs uppercase tracking-widest text-[#8D857D] hover:text-[#16151A] disabled:opacity-30 disabled:pointer-events-none py-2.5 text-center min-[420px]:text-left whitespace-nowrap"
              >
                &larr; Previous Stage
              </button>

              <button
                onClick={() => {
                  if (activeStep < steps.length - 1) {
                    setActiveStep(activeStep + 1);
                  } else {
                    navigate('/appointment');
                  }
                }}
                className="px-6 py-3 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-widest uppercase hover:bg-[#16151A] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>{activeStep === steps.length - 1 ? 'Book Appointment' : 'Next Stage'}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Private Atelier Booking Banner */}
        <div className="mt-14 sm:mt-24 bg-[#16151A] text-[#F6F1EA] p-6 sm:p-12 lg:p-14 text-center space-y-5 sm:space-y-6">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block">
            Private Appointments &amp; Bespoke Commissions
          </span>
          <h3 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal max-w-2xl mx-auto">
            Experience the atelier in person or via private salon.
          </h3>
          <p className="text-sm text-[#A8A097] max-w-xl mx-auto font-light">
            Consult with our master stylists and pattern cutters for bespoke bridal commissions, red carpet galas, or wardrobe curation.
          </p>
          <div className="pt-2 sm:pt-4">
            <button
              onClick={() => navigate('/appointment')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.2em] sm:tracking-[0.25em] uppercase hover:bg-[#F6F1EA] hover:text-[#16151A] transition-colors"
            >
              Schedule a Private Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
