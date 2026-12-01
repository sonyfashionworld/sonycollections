import { useEffect, useMemo, useState } from 'react';
import {
  CalendarCheck,
  Clock,
  Headset,
  Home,
  LayoutGrid,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Scissors,
} from 'lucide-react';
import { AppointmentSection } from './components/AppointmentSection';
import { CatalogCard } from './components/CatalogCard';
import { ReferenceModal } from './components/ReferenceModal';
import {
  BOUTIQUE_INFO,
  CATALOG_ITEMS,
  FILTER_TABS,
  type CatalogItem,
  type FilterKey,
} from './data/catalog';

type SectionKey = 'home' | 'showcase' | 'appointment' | 'contact';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [modalItem, setModalItem] = useState<CatalogItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [activeSection, setActiveSection] = useState<SectionKey>('home');
  const [heroImgError, setHeroImgError] = useState(false);
  const [logoImgError, setLogoImgError] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return CATALOG_ITEMS;
    return CATALOG_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const sectionIds: SectionKey[] = ['home', 'showcase', 'appointment', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionKey);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: SectionKey) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookCategory = (categoryTitle: string) => {
    setModalItem(null);
    setSelectedCategory(categoryTitle);
    scrollToSection('appointment');
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#FDFBF7] text-[#1A1A1A] pb-16 md:pb-0">
      {/* Sticky Header: 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2DDD5] pt-[env(safe-area-inset-top)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1E1E] rounded-lg"
            aria-label="SONY Collections Home"
          >
            {!logoImgError ? (
              <img
                src={BOUTIQUE_INFO.logoUrl}
                alt="SONY collections ladies fashion tailor's"
                onError={() => setLogoImgError(true)}
                className="h-10 md:h-14 w-auto object-contain block"
              />
            ) : (
              <span className="font-serif text-xl md:text-2xl font-bold text-[#6E1E1E] whitespace-nowrap">
                {BOUTIQUE_INFO.brandName}
              </span>
            )}
          </a>

          {/* Zone 2: Desktop Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#1A1A1A]"
          >
            <a
              href="#home"
              className="hover:text-[#6E1E1E] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#6E1E1E]"
            >
              Home
            </a>
            <a
              href="#showcase"
              className="hover:text-[#6E1E1E] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#6E1E1E]"
            >
              Design Showcase
            </a>
            <a
              href="#appointment"
              className="hover:text-[#6E1E1E] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#6E1E1E]"
            >
              Book Appointment
            </a>
            <a
              href="#contact"
              className="hover:text-[#6E1E1E] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#6E1E1E]"
            >
              Location &amp; Contact
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <a
              href="#appointment"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('appointment');
              }}
              className="min-h-[40px] md:min-h-[44px] px-4 md:px-6 py-2 md:py-2.5 rounded-full bg-[#6E1E1E] hover:bg-[#4A1212] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 inline-flex items-center justify-center shadow-sm active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7BE49]"
            >
              Book Fitting
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="relative overflow-hidden bg-[#2C0B0B] text-white"
        >
          {!heroImgError && (
            <img
              src={BOUTIQUE_INFO.heroImage}
              alt="SONY Collections bespoke ladies tailoring atelier"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/80 via-[#1A1A1A]/68 to-[#1A1A1A]/85"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 text-center">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#F7BE49] mb-4">
              Exclusive Ladies Boutique &amp; Tailoring · Kukatpally, Hyderabad
            </p>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.15] text-white mb-5 text-balance">
              Crafted Elegance, Perfect Fit at{' '}
              <span className="text-[#F7BE49]">SONY Collections</span>
            </h1>

            <p className="text-base sm:text-lg text-[#EFECE6] max-w-2xl mx-auto leading-relaxed mb-8">
              Experience master bespoke tailoring for bridal blouses, designer lehengas, ethnic suits, and intricate maggam works in Bhagyanagar Colony, Hyderabad.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-md sm:max-w-none mx-auto">
              <a
                href="#showcase"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('showcase');
                }}
                className="min-h-[48px] px-7 py-3.5 rounded-full bg-[#F7BE49] hover:bg-[#e5ab37] text-[#1A1A1A] font-bold text-base inline-flex items-center justify-center gap-2.5 shadow-lg active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <Scissors className="w-5 h-5" aria-hidden="true" />
                <span>Explore Catalog</span>
              </a>

              <a
                href="#appointment"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('appointment');
                }}
                className="min-h-[48px] px-7 py-3.5 rounded-full border-2 border-white/85 text-white hover:bg-white hover:text-[#1A1A1A] font-bold text-base inline-flex items-center justify-center gap-2.5 active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                <span>Book Appointment</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#EFECE6]">
              <a
                href={`tel:${BOUTIQUE_INFO.primaryPhone}`}
                className="inline-flex items-center gap-1.5 hover:text-[#F7BE49] transition-colors py-1"
              >
                <Phone className="w-3.5 h-3.5 text-[#F7BE49]" aria-hidden="true" />
                <span className="tabular-nums font-medium">{BOUTIQUE_INFO.primaryPhone}</span>
              </a>
              <span aria-hidden="true" className="text-white/35">·</span>
              <a
                href={`tel:${BOUTIQUE_INFO.secondaryPhone}`}
                className="inline-flex items-center gap-1.5 hover:text-[#F7BE49] transition-colors py-1"
              >
                <Phone className="w-3.5 h-3.5 text-[#F7BE49]" aria-hidden="true" />
                <span className="tabular-nums font-medium">{BOUTIQUE_INFO.secondaryPhone}</span>
              </a>
              <span aria-hidden="true" className="text-white/35 hidden sm:inline">·</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#F7BE49]" aria-hidden="true" />
                <span>Opp. K.P.H.B, Kukatpally</span>
              </span>
            </div>
          </div>
        </section>

        {/* Value Highlights Strip */}
        <section
          aria-label="Boutique Promises"
          className="bg-white border-b border-[#E2DDD5] py-8 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FDFBF7] border border-[#E2DDD5] flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#6E1E1E]/10 text-[#6E1E1E] flex items-center justify-center shrink-0">
                <Scissors className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-[#1A1A1A] mb-1">
                  Master Craftsmanship
                </h2>
                <p className="text-sm text-[#666666] leading-relaxed">
                  Custom ladies tailoring with flawless precision and expert cutting techniques.
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#FDFBF7] border border-[#E2DDD5] flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#6E1E1E]/10 text-[#6E1E1E] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-[#1A1A1A] mb-1">
                  Timely Delivery
                </h2>
                <p className="text-sm text-[#666666] leading-relaxed">
                  Dedicated fitting schedules and prompt order handovers for every occasion.
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#FDFBF7] border border-[#E2DDD5] flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#6E1E1E]/10 text-[#6E1E1E] flex items-center justify-center shrink-0">
                <Headset className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-[#1A1A1A] mb-1">
                  Direct Assistance
                </h2>
                <p className="text-sm text-[#666666] leading-relaxed">
                  Call or WhatsApp{' '}
                  <a
                    href={`tel:${BOUTIQUE_INFO.primaryPhone}`}
                    className="font-semibold text-[#6E1E1E] underline-offset-2 hover:underline tabular-nums"
                  >
                    {BOUTIQUE_INFO.primaryPhone}
                  </a>{' '}
                  anytime for styling and fitting queries.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Design Showcase Section */}
        <section
          id="showcase"
          className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A1212] mb-3 text-balance">
              Our Tailoring Categories
            </h2>
            <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
              Browse our bespoke ladies tailoring categories and design works. Tap any category to view reference details or schedule your fitting.
            </p>
          </div>

          {/* Mobile Horizontal Scroll / Desktop Centered Filter Tabs */}
          <div className="mb-8">
            <div
              role="tablist"
              aria-label="Filter tailoring categories"
              className="flex items-center sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1E1E] ${
                      isActive
                        ? 'bg-[#6E1E1E] text-white shadow-sm'
                        : 'bg-white text-[#555555] border border-[#E2DDD5] hover:border-[#6E1E1E]/40 hover:text-[#1A1A1A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="text-center text-xs text-[#666666] mt-3 tabular-nums">
              Showing {filteredItems.length} of {CATALOG_ITEMS.length} tailoring categories
            </p>
          </div>

          {/* Catalog Grid: 1 col mobile, 2 col tablet, 3 col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredItems.map((item) => (
              <CatalogCard
                key={item.id}
                item={item}
                onViewRef={setModalItem}
                onBookItem={handleBookCategory}
              />
            ))}
          </div>
        </section>

        {/* Appointment Booking Section */}
        <AppointmentSection
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Location & Contact Section */}
        <section
          id="contact"
          className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A1212] mb-3 text-balance">
              Visit Our Boutique
            </h2>
            <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
              We welcome you to our store in Kukatpally for fabric consultations and exact body measurements.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="bg-white p-6 sm:p-10 rounded-2xl border border-[#E2DDD5] shadow-[0_8px_24px_rgba(74,18,18,0.06)] flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A1212] mb-2">
                  {BOUTIQUE_INFO.brandName}
                </h3>
                <p className="text-sm sm:text-base text-[#666666] leading-relaxed mb-7">
                  Ladies Fashion Tailor&apos;s specializing in custom bridal wear, designer blouses, ethnic suits, and intricate embroidery works.
                </p>

                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#6E1E1E] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <h4 className="font-sans text-sm font-bold text-[#1A1A1A] mb-0.5">
                        Shop Address
                      </h4>
                      <p className="text-sm text-[#555555] leading-relaxed">
                        {BOUTIQUE_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#6E1E1E] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <h4 className="font-sans text-sm font-bold text-[#1A1A1A] mb-0.5">
                        Cell Numbers
                      </h4>
                      <p className="text-sm text-[#555555] tabular-nums flex flex-wrap items-center gap-x-2 gap-y-1">
                        <a
                          href={`tel:${BOUTIQUE_INFO.primaryPhone}`}
                          className="font-semibold text-[#6E1E1E] hover:underline py-0.5"
                        >
                          {BOUTIQUE_INFO.primaryPhone}
                        </a>
                        <span aria-hidden="true">·</span>
                        <a
                          href={`tel:${BOUTIQUE_INFO.secondaryPhone}`}
                          className="font-semibold text-[#6E1E1E] hover:underline py-0.5"
                        >
                          {BOUTIQUE_INFO.secondaryPhone}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#6E1E1E] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <h4 className="font-sans text-sm font-bold text-[#1A1A1A] mb-0.5">
                        Working Hours
                      </h4>
                      <p className="text-sm text-[#555555]">
                        {BOUTIQUE_INFO.hoursWeekday}
                        <br />
                        {BOUTIQUE_INFO.hoursSunday}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 pt-6 border-t border-[#E2DDD5]">
                <a
                  href={BOUTIQUE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#F4F2EE] hover:bg-[#E9E4DC] border border-[#E2DDD5] text-[#1A1A1A] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#6E1E1E]" aria-hidden="true" />
                  <span>Open in Maps</span>
                </a>

                <a
                  href={`https://wa.me/${BOUTIQUE_INFO.whatsappCountryCode}${BOUTIQUE_INFO.primaryPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#6E1E1E] hover:bg-[#4A1212] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Boutique</span>
                </a>
              </div>
            </div>

            <div className="min-h-[340px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-[#E2DDD5] shadow-[0_8px_24px_rgba(74,18,18,0.06)] bg-[#F4F2EE]">
              <iframe
                title="SONY Collections Location Map"
                src={BOUTIQUE_INFO.mapsEmbedUrl}
                className="w-full h-full min-h-[340px] border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white pt-14 pb-24 md:pb-10 px-4 sm:px-6 lg:px-8 border-t-4 border-[#F7BE49]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <h4 className="font-serif text-lg font-bold text-[#F7BE49] mb-3">
              {BOUTIQUE_INFO.brandName}
            </h4>
            <p className="text-sm text-[#B8B4AC] leading-relaxed">
              Your premier destination for bespoke ladies tailoring, designer blouses, lehengas, and hand-crafted embroidery in Hyderabad.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-[#F7BE49] mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-[#B8B4AC]">
              <li>
                <a href="#home" className="hover:text-[#F7BE49] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#showcase" className="hover:text-[#F7BE49] transition-colors">
                  Design Showcase
                </a>
              </li>
              <li>
                <a href="#appointment" className="hover:text-[#F7BE49] transition-colors">
                  Book Appointment
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F7BE49] transition-colors">
                  Contact &amp; Location
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-[#F7BE49] mb-3">
              Top Categories
            </h4>
            <ul className="space-y-2 text-sm text-[#B8B4AC]">
              <li>
                <a href="#showcase" onClick={() => setActiveFilter('blouses')} className="hover:text-[#F7BE49] transition-colors">
                  Bridal &amp; Custom Blouses
                </a>
              </li>
              <li>
                <a href="#showcase" onClick={() => setActiveFilter('lehengas')} className="hover:text-[#F7BE49] transition-colors">
                  Lehengas &amp; Ghagras
                </a>
              </li>
              <li>
                <a href="#showcase" onClick={() => setActiveFilter('ethnic')} className="hover:text-[#F7BE49] transition-colors">
                  Salwars, Chudis &amp; Patialas
                </a>
              </li>
              <li>
                <a href="#showcase" onClick={() => setActiveFilter('works')} className="hover:text-[#F7BE49] transition-colors">
                  Saree Finishing &amp; Maggam Works
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-[#F7BE49] mb-3">
              Contact Info
            </h4>
            <div className="space-y-2 text-sm text-[#B8B4AC]">
              <p className="tabular-nums">
                <a href={`tel:${BOUTIQUE_INFO.primaryPhone}`} className="hover:text-[#F7BE49]">
                  {BOUTIQUE_INFO.primaryPhone}
                </a>
                ,{' '}
                <a href={`tel:${BOUTIQUE_INFO.secondaryPhone}`} className="hover:text-[#F7BE49]">
                  {BOUTIQUE_INFO.secondaryPhone}
                </a>
              </p>
              <p className="leading-relaxed">{BOUTIQUE_INFO.address}</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 text-center text-xs sm:text-sm text-[#8E8A84]">
          <p>
            &copy; 2026 SONY Collections — Ladies Fashion Tailor&apos;s. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* Mobile Bottom Thumb-Zone Navigation (iOS & Android) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2DDD5] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 h-14">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
              activeSection === 'home' ? 'text-[#6E1E1E] font-semibold' : 'text-[#666666]'
            }`}
          >
            <Home className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] leading-none">Home</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('showcase')}
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
              activeSection === 'showcase' ? 'text-[#6E1E1E] font-semibold' : 'text-[#666666]'
            }`}
          >
            <LayoutGrid className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] leading-none">Catalog</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('appointment')}
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
              activeSection === 'appointment' ? 'text-[#6E1E1E] font-semibold' : 'text-[#666666]'
            }`}
          >
            <CalendarCheck className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] leading-none">Book</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
              activeSection === 'contact' ? 'text-[#6E1E1E] font-semibold' : 'text-[#666666]'
            }`}
          >
            <MapPin className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] leading-none">Visit</span>
          </button>
        </div>
      </nav>

      {/* Design Reference Preview Modal / Mobile Bottom Sheet */}
      <ReferenceModal
        item={modalItem}
        onClose={() => setModalItem(null)}
        onBookItem={handleBookCategory}
      />
    </div>
  );
}
