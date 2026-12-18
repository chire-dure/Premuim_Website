import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, Phone, MessageSquare, ChevronDown } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { ALL_SERVICES_LIST } from '../data/servicesData';
import { Link, useRouter } from '../utils/router';

interface NavbarProps {
  onOpenBooking?: (servicePreselect?: string) => void;
  isServicePage?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const { pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [experienceDropdownOpen, setExperienceDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileExperienceOpen, setMobileExperienceOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesDropdownOpen(false);
    setExperienceDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
      if (experienceRef.current && !experienceRef.current.contains(event.target as Node)) {
        setExperienceDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesDropdownOpen(false);
        setExperienceDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleBookingClick = () => {
    if (onOpenBooking) {
      onOpenBooking();
    } else {
      window.location.href = '/#booking';
    }
  };

  const isHomeActive = pathname === '/';
  const isAboutActive = pathname === '/about/';
  const isServicesActive = pathname.startsWith('/services/');
  const isExperienceActive = pathname === '/experience/';

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 bg-[#24211D] border-b border-[#C5A869]/30 shadow-[0_4px_24px_rgba(36,33,29,0.34)]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single Brand Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 group whitespace-nowrap shrink-0"
            aria-label="Valence Dental Atelier Home"
          >
            <div className="w-8 h-8 text-[#C5A869] group-hover:scale-105 transition-transform duration-200 shrink-0">
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full stroke-current" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M50 12C36 12 24 22 18 36C12 50 14 66 18 80C22 92 32 92 38 82C44 72 46 72 50 72C54 72 56 72 62 82C68 92 78 92 82 80C86 66 88 50 82 36C76 22 64 12 50 12Z" fill="currentColor" fillOpacity="0.15" />
                <path d="M34 32C42 28 58 28 66 32" strokeWidth="4" strokeDasharray="4 4" />
              </svg>
            </div>
            <span className="font-serif text-[23px] tracking-[0.16em] leading-none text-[#C5A869] group-hover:text-[#E5CF92] transition-colors font-normal">
              valence
            </span>
          </Link>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-8 text-[11px] tracking-[0.18em] uppercase font-medium text-[#F7F4EE]"
          >
            <Link
              href="/"
              aria-current={isHomeActive ? 'page' : undefined}
              className={`py-2 hover:text-[#C5A869] transition-colors whitespace-nowrap shrink-0 border-b ${
                isHomeActive ? 'text-[#C5A869] border-[#C5A869]' : 'border-transparent'
              }`}
            >
              Home
            </Link>

            <Link
              href="/about/"
              aria-current={isAboutActive ? 'page' : undefined}
              className={`py-2 hover:text-[#C5A869] transition-colors whitespace-nowrap shrink-0 border-b ${
                isAboutActive ? 'text-[#C5A869] border-[#C5A869]' : 'border-transparent'
              }`}
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              ref={servicesRef}
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <div className="flex items-center gap-1">
                <Link
                  href="/services/"
                  aria-current={isServicesActive ? 'page' : undefined}
                  className={`py-2 hover:text-[#C5A869] transition-colors whitespace-nowrap shrink-0 border-b ${
                    servicesDropdownOpen || isServicesActive ? 'text-[#C5A869] border-[#C5A869]' : 'border-transparent'
                  }`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setServicesDropdownOpen(prev => !prev)}
                  className="p-1.5 hover:text-[#C5A869] text-[#D4CBBF] transition-colors cursor-pointer"
                  aria-expanded={servicesDropdownOpen}
                  aria-label="Toggle Services Menu"
                >
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-[#C5A869]' : ''}`} />
                </button>
              </div>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[760px] bg-[#24211D] border border-[#C5A869]/30 shadow-[0_20px_50px_rgba(36,33,29,0.52)] p-7 mt-1 rounded-[2px] grid grid-cols-2 gap-3.5 animate-fadeIn z-50">
                  <div className="col-span-2 pb-3 mb-1 border-b border-white/10 flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A869]">
                      Eight Dedicated Dental Disciplines
                    </span>
                    <Link
                      href="/services/"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="text-[11px] text-[#D4CBBF] hover:text-[#C5A869] tracking-[0.14em] uppercase flex items-center gap-1 font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>View All Services Directory</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>

                  {ALL_SERVICES_LIST.map((service, idx) => {
                    const isItemActive = pathname === service.url;
                    return (
                      <Link
                        key={service.slug}
                        href={service.url}
                        onClick={() => setServicesDropdownOpen(false)}
                        className={`p-3.5 rounded-[2px] transition-colors border group flex items-start gap-3.5 ${
                          isItemActive
                            ? 'bg-[#2C2722] border-[#C5A869]/60'
                            : 'bg-[#1E1B18] hover:bg-[#2C2722] border-white/5 hover:border-[#C5A869]/40'
                        }`}
                      >
                        <span className="font-mono text-[11px] font-semibold text-[#C5A869] pt-0.5 shrink-0 tabular-slashed">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className={`text-xs font-semibold transition-colors tracking-normal normal-case ${
                            isItemActive ? 'text-[#C5A869]' : 'text-[#F7F4EE] group-hover:text-[#C5A869]'
                          }`}>
                            {service.shortTitle}
                          </div>
                          <div className="text-[11px] text-[#D4CBBF] line-clamp-1 mt-0.5 tracking-normal normal-case font-normal">
                            {service.subtitle}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Experience Dropdown */}
            <div
              className="relative"
              ref={experienceRef}
              onMouseEnter={() => setExperienceDropdownOpen(true)}
              onMouseLeave={() => setExperienceDropdownOpen(false)}
            >
              <div className="flex items-center gap-1">
                <Link
                  href="/experience/"
                  aria-current={isExperienceActive ? 'page' : undefined}
                  className={`py-2 hover:text-[#C5A869] transition-colors whitespace-nowrap shrink-0 border-b ${
                    experienceDropdownOpen || isExperienceActive ? 'text-[#C5A869] border-[#C5A869]' : 'border-transparent'
                  }`}
                >
                  Experience
                </Link>
                <button
                  type="button"
                  onClick={() => setExperienceDropdownOpen(prev => !prev)}
                  className="p-1.5 hover:text-[#C5A869] text-[#D4CBBF] transition-colors cursor-pointer"
                  aria-expanded={experienceDropdownOpen}
                  aria-label="Toggle Experience Menu"
                >
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${experienceDropdownOpen ? 'rotate-180 text-[#C5A869]' : ''}`} />
                </button>
              </div>

              {experienceDropdownOpen && (
                <div className="absolute top-full left-0 w-[350px] bg-[#24211D] border border-[#C5A869]/30 shadow-[0_20px_50px_rgba(36,33,29,0.52)] p-4 mt-1 rounded-[2px] flex flex-col gap-2 animate-fadeIn z-50">
                  <div className="pb-2 border-b border-white/10 px-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A869]">
                      Spatial Sanctuary
                    </span>
                    <Link
                      href="/experience/"
                      onClick={() => setExperienceDropdownOpen(false)}
                      className="text-[11px] text-[#D4CBBF] hover:text-[#C5A869] uppercase font-semibold transition-colors whitespace-nowrap"
                    >
                      Full Tour &rarr;
                    </Link>
                  </div>

                  <Link
                    href="/experience/#lounge"
                    onClick={() => setExperienceDropdownOpen(false)}
                    className="p-2.5 rounded-[2px] bg-[#1E1B18] hover:bg-[#2C2722] border border-white/5 hover:border-[#C5A869]/40 transition-colors block text-left group"
                  >
                    <div className="text-xs font-semibold text-[#F7F4EE] group-hover:text-[#C5A869] transition-colors tracking-normal normal-case">
                      The Arrival Lounge
                    </div>
                    <div className="text-[11px] text-[#D4CBBF] tracking-normal normal-case font-normal mt-0.5">
                      Sensory decompression &amp; herbal hospitality
                    </div>
                  </Link>

                  <Link
                    href="/experience/#operatory"
                    onClick={() => setExperienceDropdownOpen(false)}
                    className="p-2.5 rounded-[2px] bg-[#1E1B18] hover:bg-[#2C2722] border border-white/5 hover:border-[#C5A869]/40 transition-colors block text-left group"
                  >
                    <div className="text-xs font-semibold text-[#F7F4EE] group-hover:text-[#C5A869] transition-colors tracking-normal normal-case">
                      The Treatment Operatory
                    </div>
                    <div className="text-[11px] text-[#D4CBBF] tracking-normal normal-case font-normal mt-0.5">
                      Skyline views &amp; ultra-quiet electric drills
                    </div>
                  </Link>

                  <Link
                    href="/experience/#ceramist"
                    onClick={() => setExperienceDropdownOpen(false)}
                    className="p-2.5 rounded-[2px] bg-[#1E1B18] hover:bg-[#2C2722] border border-white/5 hover:border-[#C5A869]/40 transition-colors block text-left group"
                  >
                    <div className="text-xs font-semibold text-[#F7F4EE] group-hover:text-[#C5A869] transition-colors tracking-normal normal-case">
                      The Ceramist Atelier
                    </div>
                    <div className="text-[11px] text-[#D4CBBF] tracking-normal normal-case font-normal mt-0.5">
                      Hand-layered artisan ceramic restorations
                    </div>
                  </Link>
                </div>
              )}
            </div>

          </nav>

          {/* Zone 3: Single Unmistakable Primary Action (Desktop) & Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleBookingClick}
              className="hidden sm:inline-flex items-center justify-center bg-[#C5A869] hover:bg-[#B39454] text-[#24211D] font-semibold text-[11px] tracking-[0.18em] uppercase px-6 py-3 rounded-[2px] transition-colors duration-200 shadow-[0_4px_16px_rgba(197,168,105,0.25)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden p-2.5 text-[#F7F4EE] hover:text-[#C5A869] transition-colors cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div data-lenis-prevent className="fixed inset-0 z-50 bg-[#24211D] flex flex-col justify-between p-6 text-[#F7F4EE] overflow-y-auto animate-fadeIn">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl tracking-[0.16em] text-[#C5A869] whitespace-nowrap"
            >
              valence
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 text-[#D4CBBF] hover:text-[#F7F4EE] transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="flex flex-col gap-5 py-6">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-serif text-2xl transition-colors ${isHomeActive ? 'text-[#C5A869]' : 'text-[#F7F4EE] hover:text-[#C5A869]'}`}
            >
              Home
            </Link>

            <Link
              href="/about/"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-serif text-2xl transition-colors ${isAboutActive ? 'text-[#C5A869]' : 'text-[#F7F4EE] hover:text-[#C5A869]'}`}
            >
              About Us
            </Link>

            <div>
              <div className="w-full flex items-center justify-between">
                <Link
                  href="/services/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-serif text-2xl transition-colors py-1 ${isServicesActive ? 'text-[#C5A869]' : 'text-[#F7F4EE] hover:text-[#C5A869]'}`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(prev => !prev)}
                  className="p-2.5 text-[#D4CBBF] cursor-pointer"
                  aria-expanded={mobileServicesOpen}
                  aria-label="Expand services"
                >
                  <ChevronDown className={`w-5 h-5 transition-transform ${mobileServicesOpen ? 'rotate-180 text-[#C5A869]' : ''}`} />
                </button>
              </div>

              {mobileServicesOpen && (
                <div className="pl-4 mt-3 space-y-3 border-t border-white/10 pt-3">
                  <Link
                    href="/services/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#C5A869] mb-2"
                  >
                    View Services Directory &rarr;
                  </Link>
                  {ALL_SERVICES_LIST.map((service, idx) => (
                    <Link
                      key={service.slug}
                      href={service.url}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-sm text-[#D4CBBF] hover:text-[#C5A869] transition-colors font-normal"
                    >
                      <span className="font-mono text-xs text-[#C5A869] mr-2 tabular-slashed">0{idx + 1}</span>
                      {service.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="w-full flex items-center justify-between">
                <Link
                  href="/experience/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-serif text-2xl transition-colors py-1 ${isExperienceActive ? 'text-[#C5A869]' : 'text-[#F7F4EE] hover:text-[#C5A869]'}`}
                >
                  Experience
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileExperienceOpen(prev => !prev)}
                  className="p-2.5 text-[#D4CBBF] cursor-pointer"
                  aria-expanded={mobileExperienceOpen}
                  aria-label="Expand experience"
                >
                  <ChevronDown className={`w-5 h-5 transition-transform ${mobileExperienceOpen ? 'rotate-180 text-[#C5A869]' : ''}`} />
                </button>
              </div>

              {mobileExperienceOpen && (
                <div className="pl-4 mt-3 space-y-3 border-t border-white/10 pt-3">
                  <Link href="/experience/" onClick={() => setMobileMenuOpen(false)} className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#C5A869] mb-2">
                    Complete Experience Overview &rarr;
                  </Link>
                  <Link href="/experience/#lounge" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-[#D4CBBF] hover:text-[#C5A869]">
                    The Arrival Lounge
                    <span className="block text-xs text-[#D4CBBF]/80 font-normal">Sensory decompression &amp; herbal hospitality</span>
                  </Link>
                  <Link href="/experience/#operatory" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-[#D4CBBF] hover:text-[#C5A869]">
                    The Treatment Operatory
                    <span className="block text-xs text-[#D4CBBF]/80 font-normal">Skyline views &amp; ultra-quiet electric drills</span>
                  </Link>
                  <Link href="/experience/#ceramist" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-[#D4CBBF] hover:text-[#C5A869]">
                    The Ceramist Atelier
                    <span className="block text-xs text-[#D4CBBF]/80 font-normal">Hand-layered artisan ceramic restorations</span>
                  </Link>
                </div>
              )}
            </div>

          </nav>

          <div className="border-t border-white/10 pt-5 space-y-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleBookingClick();
              }}
              className="w-full py-4 bg-[#C5A869] hover:bg-[#B39454] text-[#24211D] text-xs font-semibold tracking-[0.2em] uppercase flex items-center justify-center gap-2 rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs text-[#D4CBBF] tabular-slashed">
              <a href={`tel:${CLINIC_INFO.mobile}`} className="flex items-center gap-1.5 hover:text-[#C5A869]">
                <Phone className="w-3.5 h-3.5 text-[#C5A869]" /> {CLINIC_INFO.mobile}
              </a>
              <span aria-hidden="true">·</span>
              <a href="https://wa.me/639178425300" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#C5A869]">
                <MessageSquare className="w-3.5 h-3.5 text-[#C5A869]" /> WhatsApp Concierge
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
