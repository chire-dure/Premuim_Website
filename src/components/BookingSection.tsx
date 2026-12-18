import React, { useState, useEffect, useMemo } from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { ConsultationFormData } from '../types';
import { Calendar, Clock, MapPin, CheckCircle2, MessageSquare, Phone, Shield, ArrowRight } from 'lucide-react';

interface BookingSectionProps {
  preselectedService?: string;
  onClearPreselect?: () => void;
}

const GOOGLE_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxUIkVh3DSFZwH77rkhhHV1auNM2KyWxVnKnLv_aewj_gU4_ljLzkciis3c7U6HkG8D/exec';

function generateBookingReference(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `VAL-${num}`;
}

const TIME_WINDOW_UTC: Record<string, { start: string; end: string }> = {
  'Morning (9:00 AM – 12:00 PM)': { start: '010000', end: '023000' },     // 09:00–10:30 Asia/Manila (UTC+8)
  'Afternoon (1:00 PM – 4:00 PM)': { start: '050000', end: '063000' },   // 13:00–14:30 Asia/Manila (UTC+8)
  'Twilight (4:00 PM – 7:00 PM)': { start: '080000', end: '093000' },    // 16:00–17:30 Asia/Manila (UTC+8)
};

function formatUtcStamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export const BookingSection: React.FC<BookingSectionProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    phone: '',
    email: '',
    service: preselectedService || 'General Dentistry & Comprehensive Checkup',
    location: CLINIC_INFO.locations[0].name,
    preferredDate: '',
    preferredTime: 'Morning (9:00 AM – 12:00 PM)',
    comfortPreference: 'Standard Comfort',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  // Goal-gradient / Zeigarnik progress state across 3 natural consultation stages
  const progress = useMemo(() => {
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
    const step1Done =
      formData.fullName.trim().length >= 2 &&
      formData.phone.replace(/\D/g, '').length >= 10 &&
      emailValid;
    const step2Done = Boolean(formData.location && formData.service);
    const step3Done = Boolean(formData.preferredDate && formData.preferredTime);
    const completedCount = [step1Done, step2Done, step3Done].filter(Boolean).length;
    return {
      step1Done,
      step2Done,
      step3Done,
      completedCount,
      percent: Math.round((completedCount / 3) * 100),
    };
  }, [formData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please provide your full name.');
      return;
    }

    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid mobile number (e.g. 0917 842 5300).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address so our concierge can send your confirmation.');
      return;
    }

    if (!formData.preferredDate) {
      setErrorMsg('Please select your preferred consultation date.');
      return;
    }

    setIsSubmitting(true);
    try {
      const referenceCode = generateBookingReference();

      await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          reference: referenceCode,
          fullName: trimmedName,
          phone: trimmedPhone,
          email: trimmedEmail,
          suite: formData.location,
          treatment: formData.service,
          comfort: formData.comfortPreference,
          date: formData.preferredDate,
          timeWindow: formData.preferredTime,
          notes: formData.notes.trim(),
        }),
      });

      setBookingRef(referenceCode);
      setSubmitted(true);
    } catch {
      setErrorMsg('Connection interrupted while reaching our scheduling desk. Please try again or reach us via WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const downloadCalendarEvent = () => {
    const cleanDate = formData.preferredDate.replace(/-/g, '');
    const slot = TIME_WINDOW_UTC[formData.preferredTime] ?? TIME_WINDOW_UTC['Morning (9:00 AM – 12:00 PM)'];
    const selectedLocation =
      formData.location === CLINIC_INFO.locations[0].name
        ? `${CLINIC_INFO.locations[0].suite}, ${CLINIC_INFO.locations[0].area}`
        : `${CLINIC_INFO.locations[1].suite}, ${CLINIC_INFO.locations[1].area}`;

    const event = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Valence Dental Atelier//Consultation Concierge//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${bookingRef || 'VAL-PENDING'}@valenceatelier.ph`,
      `DTSTAMP:${formatUtcStamp(new Date())}`,
      `DTSTART:${cleanDate}T${slot.start}Z`,
      `DTEND:${cleanDate}T${slot.end}Z`,
      `SUMMARY:${escapeIcsText(`Valence Dental Atelier — ${formData.service}`)}`,
      `DESCRIPTION:${escapeIcsText(
        `Private 60–90 minute consultation with Dr. Sarah Jenkins. Comfort accommodation: ${formData.comfortPreference}. Reference: ${bookingRef}`
      )}`,
      `LOCATION:${escapeIcsText(selectedLocation)}`,
      'STATUS:TENTATIVE',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([event], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Valence_Consultation_${bookingRef}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const inputBaseClass =
    'w-full px-4 py-3 text-sm bg-[var(--color-ivory-surface)] border border-[var(--color-border-hairline)] focus:border-[var(--color-champagne-gold)] rounded-[2px] transition-colors text-[var(--color-charcoal)] font-normal';

  const labelBaseClass =
    'block text-[11px] uppercase tracking-[0.15em] font-semibold text-[var(--color-warm-grey)] mb-1.5';

  return (
    <section
      id="booking"
      style={{ backgroundColor: 'var(--color-charcoal)' }}
      className="pt-28 md:pt-36 pb-24 md:pb-28 bg-[var(--color-charcoal)] text-[var(--color-ivory)] relative overflow-x-clip"
    >
      <div className="gold-dust-dark" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Invitation & Concierge (5 cols) */}
          <div className="lg:col-span-5 min-w-0 space-y-8">
            <div>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-[var(--color-ivory)] tracking-tight leading-tight text-balance">
                Begin your consultation.
              </h2>
              <p className="mt-5 text-[var(--color-ink-light-muted)] text-sm sm:text-base font-normal leading-[1.78]">
                Step into an unhurried, pressure-free dialogue. We reserve 60 to 90 minutes exclusively for you to discuss anatomy, past sensitivities, and the smile you wish to inhabit.
              </p>
            </div>

            {/* Direct Contact Summary (Clean tonal surfaces without nested borders) */}
            <div className="space-y-5 pt-2">
              <div className="p-6 bg-[#1C1916]/85 rounded-[2px]">
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#C5A869] font-medium mb-2">
                  Atelier Concierge Hotline (Sample)
                </div>
                <a
                  href={`tel:${CLINIC_INFO.mobile}`}
                  className="text-sm text-[var(--color-ivory)] hover:text-[#C5A869] transition-colors flex items-center gap-2 font-medium tabular-slashed"
                >
                  <Phone className="w-4 h-4 text-[#C5A869] shrink-0" />
                  <span>{CLINIC_INFO.mobile} · {CLINIC_INFO.phone}</span>
                </a>
                <div className="text-xs text-[var(--color-ink-light-muted)] mt-2 font-normal leading-[1.7]">
                  Dedicated concierge available Mon – Sat, 8:30 AM – 7:00 PM
                </div>
              </div>

              <div className="p-6 bg-[#1C1916]/85 rounded-[2px]">
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#C5A869] font-medium mb-2">
                  Instant Messaging Assistance
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--color-ivory)] mt-2 font-medium">
                  <a
                    href="https://wa.me/639178425300"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#C5A869] transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#C5A869]" /> WhatsApp Concierge
                  </a>
                  <span aria-hidden="true" className="text-[#C5A869]/50">·</span>
                  <a
                    href="viber://chat?number=639178425300"
                    className="inline-flex items-center gap-1.5 hover:text-[#C5A869] transition-colors whitespace-nowrap"
                  >
                    Viber Concierge
                  </a>
                </div>
              </div>

              {/* Atelier Practice Locations */}
              <div className="p-6 bg-[#1C1916]/85 rounded-[2px] space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-[#C5A869] font-semibold flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C5A869]" />
                    <span>Atelier Practice Locations</span>
                  </div>
                  <span className="text-[11px] text-[var(--color-ink-light-muted)] uppercase tracking-[0.14em] font-medium">
                    Metro Manila
                  </span>
                </div>

                <div className="space-y-4 text-xs">
                  {/* Location 1: BGC */}
                  <div className="border-b border-white/10 pb-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-medium text-[var(--color-ivory)] text-xs sm:text-sm">
                        One Bonifacio High Street Suite
                      </h4>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#C5A869] font-mono tabular-slashed">
                        BGC Penthouse
                      </span>
                    </div>
                    <p className="text-[var(--color-ink-light-muted)] text-xs font-normal mt-1.5 leading-relaxed">
                      Level 14, Penthouse Suite 1408, One Bonifacio High Street, 5th Ave cor. 28th St, BGC, Taguig
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--color-ink-light-muted)] mt-2 font-normal">
                      <span className="flex items-center gap-1.5 text-[var(--color-ivory)]">
                        <Clock className="w-3.5 h-3.5 text-[#C5A869]" /> Mon – Sat: 9:00 AM – 7:00 PM
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#C5A869]">B1 Valet Parking Available</span>
                    </div>
                  </div>

                  {/* Location 2: Makati */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-medium text-[var(--color-ivory)] text-xs sm:text-sm">
                        Ayala Triangle Tower Two Suite
                      </h4>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#C5A869] font-mono tabular-slashed">
                        Makati CBD
                      </span>
                    </div>
                    <p className="text-[var(--color-ink-light-muted)] text-xs font-normal mt-1.5 leading-relaxed">
                      Level 21, Executive Tower Two, Paseo de Roxas cor. Makati Avenue, Makati Central Business District
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--color-ink-light-muted)] mt-2 font-normal">
                      <span className="flex items-center gap-1.5 text-[var(--color-ivory)]">
                        <Clock className="w-3.5 h-3.5 text-[#C5A869]" /> Mon – Fri: 8:30 AM – 6:30 PM
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#C5A869]">Underground Parking via Makati Ave</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reassurance notes */}
            <div className="space-y-2.5 text-xs text-[var(--color-ink-light-muted)] font-normal">
              <div className="flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-[#C5A869] shrink-0" />
                <span>Zero sales pressure or procedure quotas</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C5A869] shrink-0" />
                <span>Concierge confirmations dispatched within 2 business hours</span>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Form Card (7 cols) */}
          <div className="lg:col-span-7 min-w-0 bg-[var(--color-ivory-surface)] text-[var(--color-charcoal)] p-6 sm:p-11 rounded-[2px] shadow-[0_24px_60px_rgba(36,33,29,0.38)] border border-[var(--color-border-hairline)]">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-light text-[var(--color-charcoal)]">
                        Reserve An Appointment
                      </h3>
                      <p className="text-xs text-[var(--color-warm-grey)] mt-1 font-normal">
                        Our concierge coordinator will personally verify private suite availability.
                      </p>
                    </div>
                    <span className="font-mono text-xs font-medium text-[var(--color-warm-grey)] tabular-slashed whitespace-nowrap">
                      {progress.completedCount}/3 stages ready
                    </span>
                  </div>

                  {/* Subtle Goal-Gradient & Zeigarnik Framing Bar */}
                  <div className="space-y-2 pt-1" aria-label="Consultation request completion">
                    <div className="h-1 w-full bg-[var(--color-champagne-cream)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--color-champagne-gold)] transition-transform duration-300 origin-left"
                        style={{ transform: `scaleX(${Math.max(0.12, progress.percent / 100)})` }}
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--color-warm-grey)] tabular-slashed">
                      <span className={progress.step1Done ? 'text-[var(--color-charcoal)] font-semibold' : ''}>
                        01. Guest Contact
                      </span>
                      <span aria-hidden="true" className="text-[#C5A869]">·</span>
                      <span className={progress.step2Done ? 'text-[var(--color-charcoal)] font-semibold' : ''}>
                        02. Suite &amp; Discipline
                      </span>
                      <span aria-hidden="true" className="text-[#C5A869]">·</span>
                      <span className={progress.step3Done ? 'text-[var(--color-charcoal)] font-semibold' : ''}>
                        03. Preferred Window
                      </span>
                    </div>
                  </div>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#FBF2F0] border border-[#C26D5E]/40 text-[#8B3A2E] text-xs font-medium rounded-[2px]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="booking-fullName" className={labelBaseClass}>
                      Full Name *
                    </label>
                    <input
                      id="booking-fullName"
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Sofia Laurel"
                      autoComplete="name"
                      required
                      className={inputBaseClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-phone" className={labelBaseClass}>
                      Phone Number (Mobile) *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 0917 842 5300"
                      autoComplete="tel"
                      required
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="booking-email" className={labelBaseClass}>
                      Email Address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="name@domain.com"
                      autoComplete="email"
                      required
                      className={inputBaseClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-location" className={labelBaseClass}>
                      Suite Location
                    </label>
                    <select
                      id="booking-location"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className={inputBaseClass}
                    >
                      {CLINIC_INFO.locations.map(loc => (
                        <option key={loc.name} value={loc.name}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="booking-service" className={labelBaseClass}>
                      Treatment Focus
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className={inputBaseClass}
                    >
                      <option value="General Dentistry & Comprehensive Checkup">General Dentistry &amp; Checkup</option>
                      <option value="Professional Teeth Cleaning & Oral Prophylaxis">Teeth Cleaning &amp; Prophylaxis</option>
                      <option value="Tooth-Colored Dental Fillings">Tooth-Colored Dental Fillings</option>
                      <option value="Root Canal Treatment & Endodontic Therapy">Root Canal &amp; Endodontic Care</option>
                      <option value="Tooth Extraction & Wisdom Tooth Removal">Tooth Extraction &amp; Wisdom Teeth</option>
                      <option value="Dental Braces & Clear Aligners">Dental Braces &amp; Clear Aligners</option>
                      <option value="Dental Crowns & Bridges">Dental Crowns &amp; Bridges</option>
                      <option value="Cosmetic Dentistry: Veneers & Teeth Whitening">Veneers &amp; Teeth Whitening</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="booking-comfort" className={labelBaseClass}>
                      Patient Comfort Preference
                    </label>
                    <select
                      id="booking-comfort"
                      name="comfortPreference"
                      value={formData.comfortPreference}
                      onChange={handleInputChange}
                      className={inputBaseClass}
                    >
                      <option value="Standard Comfort">Standard Unhurried Care</option>
                      <option value="High Anxiety / Sensitive">High Dental Anxiety (Request Extra Reassurance)</option>
                      <option value="Low Pain Threshold">Low Pain Tolerance (Request Topical Pre-Numbing)</option>
                      <option value="Sound Sensitive">Sound Sensitive (Request Noise-Canceling Bose)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="booking-date" className={labelBaseClass}>
                      Preferred Date *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      name="preferredDate"
                      min={minDate}
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      required
                      className={inputBaseClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-time" className={labelBaseClass}>
                      Preferred Time Window
                    </label>
                    <select
                      id="booking-time"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      className={inputBaseClass}
                    >
                      <option value="Morning (9:00 AM – 12:00 PM)">Morning (9:00 AM – 12:00 PM)</option>
                      <option value="Afternoon (1:00 PM – 4:00 PM)">Afternoon (1:00 PM – 4:00 PM)</option>
                      <option value="Twilight (4:00 PM – 7:00 PM)">Twilight (4:00 PM – 7:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-notes" className={labelBaseClass}>
                    Specific Concerns or Aesthetic Goals (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Share previous dental experiences, specific tooth concerns, or upcoming timelines..."
                    className={`${inputBaseClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-[18px] px-7 bg-[#C5A869] hover:bg-[#B39454] text-[var(--color-charcoal)] font-semibold text-[13px] tracking-[0.18em] uppercase rounded-[2px] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 shadow-[0_8px_22px_rgba(197,168,105,0.32)] hover:shadow-[0_12px_28px_rgba(197,168,105,0.42)] flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  <span>{isSubmitting ? 'Confirming Concierge Slot...' : 'Submit Consultation Request'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </form>
            ) : (
              /* Peak-End Rule Confirmation Card */
              <div className="py-4 sm:py-6 text-center space-y-6 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-[var(--color-ivory)] border-2 border-[#C5A869] flex items-center justify-center mx-auto text-[#C5A869]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C5A869]">
                    Consultation Request Received
                  </span>
                  <h4 className="font-serif text-3xl font-light text-[var(--color-charcoal)] mt-1.5">
                    Thank you, {formData.fullName}.
                  </h4>
                  <p className="text-sm text-[var(--color-ink-body)] max-w-md mx-auto mt-2 leading-relaxed font-normal">
                    Your request has been logged for our Lead Clinical Concierge. Expect direct suite confirmation within 2 business hours.
                  </p>
                </div>

                <div className="bg-[var(--color-ivory)] p-5 sm:p-6 border border-[var(--color-border-card)] text-left max-w-md mx-auto space-y-2.5 text-xs rounded-[2px]">
                  <div className="flex justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-2">
                    <span className="text-[var(--color-warm-grey)] font-medium">Reference Code</span>
                    <span className="font-mono font-semibold text-[var(--color-charcoal)] tabular-slashed">
                      {bookingRef}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-2">
                    <span className="text-[var(--color-warm-grey)] font-medium">Procedure Focus</span>
                    <span className="font-medium text-[var(--color-charcoal)] text-right">{formData.service}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-2">
                    <span className="text-[var(--color-warm-grey)] font-medium">Suite</span>
                    <span className="font-medium text-[var(--color-charcoal)] text-right">{formData.location}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-2">
                    <span className="text-[var(--color-warm-grey)] font-medium">Preferred Window</span>
                    <span className="font-medium text-[var(--color-charcoal)] text-right tabular-slashed">
                      {formData.preferredDate} · {formData.preferredTime}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--color-warm-grey)] font-medium">Comfort Setup</span>
                    <span className="font-medium text-[var(--color-charcoal)] text-right">{formData.comfortPreference}</span>
                  </div>
                </div>

                <div className="bg-[var(--color-champagne-cream)]/60 p-5 border border-[var(--color-border-card)] text-left max-w-md mx-auto space-y-2 text-xs text-[var(--color-ink-body)] rounded-[2px]">
                  <div className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[var(--color-charcoal)]">
                    What Happens Next
                  </div>
                  <p className="font-normal leading-relaxed">
                    <span className="font-mono font-semibold text-[#B39454] mr-1.5">01.</span>
                    Our concierge verifies operatory readiness and replies within 2 business hours via SMS or WhatsApp.
                  </p>
                  <p className="font-normal leading-relaxed">
                    <span className="font-mono font-semibold text-[#B39454] mr-1.5">02.</span>
                    You receive a short digital health &amp; sensory preference card prior to arrival.
                  </p>
                  <p className="font-normal leading-relaxed">
                    <span className="font-mono font-semibold text-[#B39454] mr-1.5">03.</span>
                    Complimentary valet and herbal hospitality await in our lounge 10 minutes before your session.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={downloadCalendarEvent}
                    className="w-full sm:w-auto px-6 py-3.5 bg-[#C5A869] hover:bg-[#B39454] text-[var(--color-charcoal)] font-semibold text-xs uppercase tracking-[0.16em] rounded-[2px] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>Add to Calendar (.ics)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs uppercase tracking-[0.14em] font-medium text-[var(--color-warm-grey)] hover:text-[var(--color-charcoal)] underline underline-offset-4 py-2 px-3 cursor-pointer whitespace-nowrap"
                  >
                    Modify Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
