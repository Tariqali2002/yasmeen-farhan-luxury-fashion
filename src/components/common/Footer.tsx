import React, { useState } from 'react';
import { useMaison } from '../../lib/stateStore';
import { ArrowRight, Mail, MapPin, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigate, subscribeNewsletter } = useMaison();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribeNewsletter(email)) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer id="maison-footer" className="bg-[#16151A] text-[#F6F1EA] pt-14 sm:pt-20 pb-10 sm:pb-12 border-t border-[#16151A]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="border-b border-white/10 pb-12 sm:pb-16 mb-12 sm:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] block mb-2 font-medium">
                The Maison Newsletter
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#F6F1EA]">
                Enter the world of Yasmeen Farhan.
              </h3>
              <p className="mt-3 text-sm text-[#8D857D] max-w-xl font-light leading-relaxed">
                Discover private collection previews, atelier narratives, and bespoke styling salon invitations delivered discreetly to your inbox.
              </p>
            </div>

            <div className="lg:col-span-5 w-full">
              {submitted ? (
                <div className="bg-[#542C3A]/50 border border-[#B89A62]/30 p-4 text-center">
                  <p className="font-serif text-lg text-[#F6F1EA]">Welcome to the Private Circle</p>
                  <p className="text-xs text-[#8D857D] mt-1">You will receive our next seasonal preview.</p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <div className="flex items-center border-b border-white/30 focus-within:border-[#B89A62] transition-colors pb-1 gap-2">
                    <input
                      id="newsletter-email-input"
                      type="email"
                      required
                      placeholder="Enter your email address..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 min-w-0 bg-transparent text-sm text-[#F6F1EA] placeholder-[#8D857D] focus:outline-hidden py-2.5"
                    />
                    <button
                      id="newsletter-submit-btn"
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="px-3 sm:px-4 py-2 text-[#F6F1EA] hover:text-[#B89A62] transition-colors flex items-center gap-1 text-xs tracking-widest uppercase font-medium whitespace-nowrap shrink-0"
                    >
                      <span>Join</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[11px] text-[#8D857D]">
                    By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Navigation & Brand Directory */}
        <div className="grid grid-cols-1 min-[440px]:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 sm:gap-10 pb-12 sm:pb-16 border-b border-white/10 text-xs">
          {/* Brand Col */}
          <div className="col-span-1 min-[440px]:col-span-2 md:col-span-4 lg:col-span-2 space-y-4">
            <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] uppercase block">
              YASMEEN FARHAN
            </span>
            <p className="text-[#8D857D] leading-relaxed max-w-sm">
              Contemporary luxury fashion house defined by sculptural architectural silhouettes, exceptional fabrics, and timeless modern femininity.
            </p>
            <div className="pt-2 text-[11px] text-[#8D857D] space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B89A62] shrink-0 mt-0.5" />
                <span>Salons in Paris, London &amp; Dubai</span>
              </div>
              <div className="flex items-start gap-2 min-w-0">
                <Mail className="w-3.5 h-3.5 text-[#B89A62] shrink-0 mt-0.5" />
                <span className="break-all">Customer Care: ta5877286@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Collections & Shop */}
          <div className="space-y-3">
            <h4 className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#B89A62] font-semibold">
              Collections
            </h4>
            <ul className="space-y-2.5 text-[#8D857D]">
              <li>
                <button onClick={() => navigate('/collections/midnight-bloom')} className="hover:text-white transition-colors text-left">
                  Midnight Bloom (SS26)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/collections/desert-silk')} className="hover:text-white transition-colors text-left">
                  Desert Silk (Resort)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/collections/after-the-rose')} className="hover:text-white transition-colors text-left">
                  After the Rose (Couture)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/shop?category=NEW%20ARRIVALS')} className="hover:text-white transition-colors text-left">
                  New Arrivals
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/shop?category=EVENING%20WEAR')} className="hover:text-white transition-colors text-left">
                  Evening Wear
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/shop?category=SIGNATURE%20PIECES')} className="hover:text-white transition-colors text-left">
                  Signature Corsetry
                </button>
              </li>
            </ul>
          </div>

          {/* The Maison & Craft */}
          <div className="space-y-3">
            <h4 className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#B89A62] font-semibold">
              The Maison
            </h4>
            <ul className="space-y-2.5 text-[#8D857D]">
              <li>
                <button onClick={() => navigate('/about')} className="hover:text-white transition-colors text-left">
                  Brand Story &amp; Vision
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/atelier')} className="hover:text-white transition-colors text-left">
                  Atelier &amp; Craftsmanship
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/journal')} className="hover:text-white transition-colors text-left">
                  Fashion Journal
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/appointment')} className="hover:text-white transition-colors text-[#F6F1EA] text-left">
                  Book Private Appointment
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/contact')} className="hover:text-white transition-colors text-left">
                  Contact &amp; Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care & Legal */}
          <div className="space-y-3">
            <h4 className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#B89A62] font-semibold">
              Client Care
            </h4>
            <ul className="space-y-2.5 text-[#8D857D]">
              <li>
                <button onClick={() => navigate('/account')} className="hover:text-white transition-colors text-left">
                  Order Tracking
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/shipping')} className="hover:text-white transition-colors text-left">
                  Complimentary Shipping
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/shipping')} className="hover:text-white transition-colors text-left">
                  Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/contact')} className="hover:text-white transition-colors text-left">
                  Client Advisory
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/privacy')} className="hover:text-white transition-colors text-left">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/terms')} className="hover:text-white transition-colors text-left">
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8D857D] gap-4 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} YASMEEN FARHAN MAISON. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <button onClick={() => navigate('/admin')} className="hover:text-[#B89A62] transition-colors flex items-center gap-1 whitespace-nowrap">
              <Shield className="w-3 h-3" />
              <span>Admin Portal</span>
            </button>
            <button onClick={() => navigate('/privacy')} className="hover:text-white transition-colors whitespace-nowrap">
              Privacy
            </button>
            <button onClick={() => navigate('/terms')} className="hover:text-white transition-colors whitespace-nowrap">
              Legal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
