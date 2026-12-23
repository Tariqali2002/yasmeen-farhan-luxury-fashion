import React from 'react';
import { useMaison } from '../../lib/stateStore';
import { ShieldCheck, Truck, RotateCcw, Lock } from 'lucide-react';

export const LegalView: React.FC<{ type: 'privacy' | 'terms' | 'shipping' }> = ({ type }) => {
  const { navigate } = useMaison();

  return (
    <div id="legal-policy-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {type === 'privacy' && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <header className="border-b border-[#16151A]/10 pb-6">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
                Legal &amp; Compliance
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal uppercase tracking-wider">
                Privacy Policy
              </h1>
              <p className="text-xs text-[#8D857D] uppercase tracking-widest mt-1">
                Last updated: March 2026 · Maison Yasmeen Farhan
              </p>
            </header>

            <div className="space-y-6 text-xs sm:text-sm text-[#3A3733] leading-relaxed font-light">
              <h3 className="font-serif text-xl font-semibold uppercase text-[#16151A]">1. Data Protection Commitment</h3>
              <p>
                Maison Yasmeen Farhan respects the confidential nature of our clientele. We collect only necessary personal data required to process garment commissions, arrange white-glove logistics, and provide personalized salon fittings.
              </p>

              <h3 className="font-serif text-xl font-semibold uppercase text-[#16151A]">2. Information We Collect</h3>
              <p>
                - Client contact details (Full Name, Telephone, Email, Delivery Destination)
                <br />
                - Bespoke tailoring measurements and sizing preferences
                <br />
                - Transaction and order fulfillment records
              </p>

              <h3 className="font-serif text-xl font-semibold uppercase text-[#16151A]">3. Open Source &amp; Zero-Cost Security</h3>
              <p className="break-words">
                In accordance with our architecture guidelines, all communications and client inquiries are securely routed to the designated administrative contact (<strong className="break-all">ta5877286@gmail.com</strong>) without selling or renting client data to third-party advertising brokers.
              </p>
            </div>
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <header className="border-b border-[#16151A]/10 pb-6">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
                TERMS OF E-COMMERCE &amp; SALON
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal uppercase tracking-wider">
                Terms of Service
              </h1>
              <p className="text-xs text-[#8D857D] uppercase tracking-widest mt-1">
                Effective March 2026
              </p>
            </header>

            <div className="space-y-6 text-xs sm:text-sm text-[#3A3733] leading-relaxed font-light">
              <h3 className="font-serif text-xl font-semibold uppercase text-[#16151A]">1. Atelier Orders & Bespoke Commissions</h3>
              <p>
                Ready-to-wear and evening wear purchases placed through our platform are crafted and inspected in limited small batches. Bespoke made-to-measure commissions require personal fit confirmation prior to final fabric cutting.
              </p>

              <h3 className="font-serif text-xl font-semibold uppercase text-[#16151A]">2. Intellectual Property & Silhouette Rights</h3>
              <p>
                All garment patterns, photography, styling, and editorial texts published by Yasmeen Farhan are protected under international copyright and intellectual property laws.
              </p>
            </div>
          </div>
        )}

        {type === 'shipping' && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <header className="border-b border-[#16151A]/10 pb-6">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
                DELIVERY &amp; RETURNS PROTOCOL
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal uppercase tracking-wider">
                Shipping &amp; Returns
              </h1>
              <p className="text-xs text-[#8D857D] uppercase tracking-widest mt-1">
                White-Glove International Protocol
              </p>
            </header>

            <div className="space-y-6 text-xs sm:text-sm text-[#3A3733] leading-relaxed font-light">
              <h3 className="font-serif text-xl font-semibold uppercase text-[#16151A]">1. White-Glove Global Dispatch</h3>
              <p>
                We provide worldwide express courier delivery across Europe, the Middle East, North America, and Asia. Orders over $1,500 benefit from complimentary shipping.
              </p>

              <h3 className="font-serif text-xl font-semibold uppercase text-[#16151A]">2. 14-Day Return Privilege</h3>
              <p>
                We welcome returns of standard ready-to-wear pieces within 14 calendar days of delivery, provided garments are unworn, in original signature packaging, and with security ribbons intact. Custom bespoke commissions are final sale.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
