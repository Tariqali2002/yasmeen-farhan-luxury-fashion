import React, { useState } from 'react';
import { useMaison } from '../../lib/stateStore';
import { Calendar, Clock, MapPin, Sparkles, CheckCircle2, ShieldCheck, Mail, Phone, User } from 'lucide-react';

export const AppointmentView: React.FC = () => {
  const { createAppointment, navigate } = useMaison();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    appointmentType: 'Bespoke Evening & Bridal Commission',
    preferredDate: '',
    preferredTime: '14:00 - 15:30 CET',
    location: 'Paris Flagship Atelier • 14 Place Vendôme',
    notes: ''
  });

  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.preferredDate) {
      return;
    }
    setIsSubmitting(true);
    try {
      const apt = await createAppointment({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        appointmentType: formData.appointmentType as any,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        location: formData.location,
        notes: formData.notes
      });
      setSubmittedRef(apt.referenceNumber);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="appointment-booking-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
            Private Atelier Access
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal uppercase tracking-wider">
            Private Appointments
          </h1>
          <p className="text-sm text-[#8D857D] mt-3 font-light">
            Reserve a dedicated styling session with our master couturiers for made-to-measure bridal commissions, red carpet gala gowns, or private wardrobe consultation.
          </p>
        </div>

        {submittedRef ? (
          /* Confirmation State */
          <div className="bg-[#FAF7F2] p-8 sm:p-12 border border-[#16151A]/10 text-center space-y-6 animate-fadeIn shadow-xs">
            <div className="w-16 h-16 bg-[#542C3A] text-[#F6F1EA] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-[#B89A62]" />
            </div>

            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] block mb-1">
                APPOINTMENT REQUEST RECEIVED
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl uppercase">
                We Await Your Visit
              </h2>
            </div>

            <div className="bg-white p-4 border border-[#16151A]/10 max-w-md mx-auto space-y-1 text-xs">
              <p className="text-[#8D857D] uppercase tracking-wider">Appointment Reference:</p>
              <p className="font-mono text-lg font-bold text-[#542C3A]">{submittedRef}</p>
              <p className="text-[#8D857D] text-[11px] pt-1">
                Notification dispatched to our head concierge team at <strong>ta5877286@gmail.com</strong>.
              </p>
            </div>

            <p className="text-xs text-[#8D857D] max-w-md mx-auto leading-relaxed">
              Our private salon coordinator will contact you within 24 hours at <strong>{formData.email}</strong> to confirm scheduling and discuss preliminary garment selections.
            </p>

            <div className="pt-4 flex justify-center gap-4">
              <button
                onClick={() => navigate('/shop')}
                className="px-6 py-3 bg-[#16151A] text-[#F6F1EA] text-xs font-medium tracking-widest uppercase hover:bg-[#542C3A] transition-colors"
              >
                RETURN TO CATALOG
              </button>
            </div>
          </div>
        ) : (
          /* Booking Form */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-[#FAF7F2] p-5 sm:p-8 lg:p-12 border border-[#16151A]/10 shadow-xs">
            {/* Form Column */}
            <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Lady Jacqueline Moreau"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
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
                    placeholder="client@luxury.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                    Telephone Number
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
                    Appointment Nature
                  </label>
                  <select
                    value={formData.appointmentType}
                    onChange={(e) => setFormData({ ...formData, appointmentType: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  >
                    <option value="Bespoke Evening & Bridal Commission">Bespoke Evening & Bridal Commission</option>
                    <option value="Red Carpet Gala Styling">Red Carpet Gala Styling</option>
                    <option value="Seasonal Wardrobe Curation">Seasonal Wardrobe Curation</option>
                    <option value="Private Atelier Tour & Fitting">Private Atelier Tour & Fitting</option>
                    <option value="Virtual Concierge Styling">Virtual Concierge Styling</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                    Preferred Time Slot
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  >
                    <option value="10:30 - 12:00 CET (Morning Salon)">10:30 - 12:00 CET (Morning Salon)</option>
                    <option value="14:00 - 15:30 CET (Afternoon)">14:00 - 15:30 CET (Afternoon)</option>
                    <option value="16:00 - 17:30 CET (Late Afternoon)">16:00 - 17:30 CET (Late Afternoon)</option>
                    <option value="18:30 - 20:00 CET (Nocturnal Private Viewing)">18:30 - 20:00 CET (Nocturnal Private Viewing)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                  Salon Location
                </label>
                <select
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                >
                  <option value="Paris Flagship Atelier • 14 Place Vendôme">Paris Flagship Atelier • 14 Place Vendôme</option>
                  <option value="London Private Suite • Mayfair">London Private Suite • Mayfair</option>
                  <option value="Dubai Private Salon • DIFC">Dubai Private Salon • DIFC</option>
                  <option value="Virtual High-Definition Consultation">Virtual High-Definition Consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#16151A] mb-2">
                  Garment Preferences or Event Date (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Share details regarding your upcoming gala, silhouette preferences, or color palette..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.25em] uppercase hover:bg-[#16151A] transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                {isSubmitting ? (
                  <span>TRANSMITTING APPOINTMENT...</span>
                ) : (
                  <>
                    <Calendar className="w-4 h-4 text-[#B89A62]" />
                    <span>CONFIRM APPOINTMENT REQUEST</span>
                  </>
                )}
              </button>
            </form>

            {/* Sidebar Service Notes */}
            <div className="lg:col-span-4 space-y-6 border-t lg:border-t-0 lg:border-l border-[#16151A]/10 pt-6 lg:pt-0 lg:pl-8 text-xs text-[#8D857D] min-w-0">
              <div className="space-y-2">
                <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#16151A] block">
                  Private Salon Privileges
                </span>
                <p className="leading-relaxed">
                  Every private appointment includes one-on-one consultation with a senior stylist, archival fabric swatches, and complimentary champagne service.
                </p>
              </div>

              <div className="space-y-2 border-t border-[#16151A]/10 pt-4">
                <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#16151A] block">
                  Bespoke Lead Times
                </span>
                <p className="leading-relaxed">
                  Bespoke evening gowns require 6–8 weeks from initial fitting to final delivery. Rush commissions for specific event dates can be accommodated upon request.
                </p>
              </div>

              <div className="space-y-2 border-t border-[#16151A]/10 pt-4">
                <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#16151A] block">
                  Concierge Desk
                </span>
                <p className="leading-relaxed break-words">
                  For immediate assistance regarding urgent appointments:
                  <br />
                  <strong className="text-[#16151A] break-all">concierge@yasmeenfarhan.com</strong>
                  <br />
                  Notifications routed to: <strong className="text-[#542C3A] break-all">ta5877286@gmail.com</strong>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
