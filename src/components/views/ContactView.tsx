import React, { useState } from 'react';
import { useMaison } from '../../lib/stateStore';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, Clock } from 'lucide-react';

export const ContactView: React.FC = () => {
  const { createInquiry, navigate } = useMaison();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'GENERAL' as 'GENERAL' | 'BESPOKE' | 'PRESS' | 'ORDER' | 'APPOINTMENT',
    subject: '',
    message: ''
  });

  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitting(true);
    try {
      const inq = await createInquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        category: formData.category,
        subject: formData.subject || 'Client Inquiry',
        message: formData.message
      });
      setSubmittedRef(inq.referenceNumber);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="contact-inquiry-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-20">
          <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
            Client Concierge &amp; Inquiries
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal uppercase tracking-wider">
            Contact the Maison
          </h1>
          <p className="text-sm text-[#8D857D] mt-3 font-light">
            Our client advisors and atelier representatives are at your service for styling advice, order inquiries, bespoke commissions, and press relations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Global Atelier Addresses & Concierge Info */}
          <div className="lg:col-span-5 space-y-8 sm:space-y-10 min-w-0">
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block mb-3">
                Direct Channels
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl uppercase font-normal mb-4">
                Atelier Concierge
              </h2>
              <div className="space-y-3 text-xs text-[#8D857D]">
                <div className="flex items-start gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#542C3A] shrink-0 mt-0.5" />
                  <span className="break-all">General: <strong>concierge@yasmeenfarhan.com</strong></span>
                </div>
                <div className="flex items-start gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#542C3A] shrink-0 mt-0.5" />
                  <span className="break-all">Direct Notifications: <strong>ta5877286@gmail.com</strong></span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#542C3A] shrink-0 mt-0.5" />
                  <span>Telephone: <strong>+33 (0)1 42 68 00 24</strong></span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#542C3A] shrink-0 mt-0.5" />
                  <span>Hours: Monday &ndash; Saturday, 09:00 &ndash; 19:00 CET</span>
                </div>
              </div>
            </div>

            {/* Global Salon Locations */}
            <div className="border-t border-[#16151A]/10 pt-8 space-y-6">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block">
                SALON RESIDENCES
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#8D857D]">
                <div>
                  <h4 className="font-serif text-base font-semibold text-[#16151A] mb-1">PARIS</h4>
                  <p>14 Place Vendôme</p>
                  <p>75001 Paris, France</p>
                  <p className="text-[11px] text-[#542C3A] mt-1 font-medium">Flagship & Haute Couture Atelier</p>
                </div>

                <div>
                  <h4 className="font-serif text-base font-semibold text-[#16151A] mb-1">LONDON</h4>
                  <p>42 Old Bond Street</p>
                  <p>Mayfair, London W1S 4AA</p>
                  <p className="text-[11px] text-[#542C3A] mt-1 font-medium">Private Styling Suite</p>
                </div>

                <div>
                  <h4 className="font-serif text-base font-semibold text-[#16151A] mb-1">DUBAI</h4>
                  <p>Gate Village 08, DIFC</p>
                  <p>Dubai, United Arab Emirates</p>
                  <p className="text-[11px] text-[#542C3A] mt-1 font-medium">Middle East Private Salon</p>
                </div>

                <div>
                  <h4 className="font-serif text-base font-semibold text-[#16151A] mb-1">NEW YORK</h4>
                  <p>Madison Avenue & 68th St</p>
                  <p>New York, NY 10065</p>
                  <p className="text-[11px] text-[#542C3A] mt-1 font-medium">Bespoke Trunk Previews</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7 bg-[#FAF7F2] p-5 sm:p-8 lg:p-12 border border-[#16151A]/10 shadow-xs min-w-0">
            {submittedRef ? (
              <div className="text-center py-8 space-y-6 animate-fadeIn">
                <div className="w-14 h-14 bg-[#542C3A] text-[#F6F1EA] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7 text-[#B89A62]" />
                </div>

                <h3 className="font-serif text-3xl uppercase">Inquiry Transmitted</h3>

                <div className="bg-white p-4 border border-[#16151A]/10 max-w-sm mx-auto text-xs space-y-1">
                  <span className="text-[#8D857D] uppercase tracking-wider">Inquiry Reference:</span>
                  <p className="font-mono text-base font-bold text-[#542C3A]">{submittedRef}</p>
                </div>

                <p className="text-xs text-[#8D857D] leading-relaxed max-w-md mx-auto">
                  A personal client advisor has received your message and will reply to <strong>{formData.email}</strong> within one business day.
                </p>

                <button
                  onClick={() => {
                    setSubmittedRef(null);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      category: 'GENERAL',
                      subject: '',
                      message: ''
                    });
                  }}
                  className="px-6 py-3 bg-[#16151A] text-[#F6F1EA] text-xs uppercase tracking-widest hover:bg-[#542C3A] transition-colors"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block mb-1">
                    CLIENT COMMUNICATION
                  </span>
                  <h3 className="font-serif text-2xl uppercase">Submit an Inquiry</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jacqueline Moreau"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="client@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                      Telephone (Optional)
                    </label>
                    <input
                      type="tel"
                      placeholder="+33 1 42 68 00 00"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                      Department / Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e: any) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                    >
                      <option value="GENERAL">General Inquiries</option>
                      <option value="BESPOKE">Bespoke & Couture Commissions</option>
                      <option value="ORDER">Online Order & Delivery Support</option>
                      <option value="PRESS">Press, Editorial & VIP Dressing</option>
                      <option value="APPOINTMENT">Appointment Rescheduling</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                    Subject Line
                  </label>
                  <input
                    type="text"
                    placeholder="Inquiry regarding Spring/Summer couture piece..."
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How may our Maison advisors assist you today?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.25em] uppercase hover:bg-[#16151A] transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  {isSubmitting ? (
                    <span>TRANSMITTING MESSAGE...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#B89A62]" />
                      <span>SUBMIT INQUIRY</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
