import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Baby,
  Check,
  ChevronDown,
  Clock,
  CreditCard,
  FlaskConical,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ScanLine,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
  X,
} from 'lucide-react';
import { BookingSection } from './components/BookingSection';
import { ClinicImage } from './components/ClinicImage';
import { LocationSection } from './components/LocationSection';
import {
  CLINIC_DOCTORS,
  CLINIC_FAQS,
  CLINIC_INFO,
  CLINIC_SERVICES,
  CLINIC_TESTIMONIALS,
  ClinicService,
  INSURANCE_PARTNERS,
} from './data/clinicData';

const HERO_IMAGE = '/src/assets/images/hero_kenyan_doctor_patient_1795516141221.jpg';

function ServiceIcon({ name }: { name: ClinicService['iconName'] }) {
  const iconProps = { className: 'w-5 h-5', 'aria-hidden': true as const };
  switch (name) {
    case 'stethoscope':
      return <Stethoscope {...iconProps} />;
    case 'heartPulse':
      return <HeartPulse {...iconProps} />;
    case 'flaskConical':
      return <FlaskConical {...iconProps} />;
    case 'scanLine':
      return <ScanLine {...iconProps} />;
    case 'baby':
      return <Baby {...iconProps} />;
    case 'users':
      return <Users {...iconProps} />;
  }
}

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(CLINIC_SERVICES[0].id);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');
  const [priceFilter, setPriceFilter] = useState<'all' | 'consultations' | 'diagnostics' | 'packages'>('all');
  const [openFaqId, setOpenFaqId] = useState<string>(CLINIC_FAQS[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappGeneralHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello ROKI Clinics Nairobi, I would like to inquire about an appointment.'
  )}`;

  const scrollToBooking = (serviceId?: string, doctorId?: string) => {
    if (serviceId) setSelectedServiceId(serviceId);
    if (doctorId !== undefined) setSelectedDoctorId(doctorId);
    setMobileMenuOpen(false);
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredServices =
    priceFilter === 'all'
      ? CLINIC_SERVICES
      : CLINIC_SERVICES.filter((service) => service.category === priceFilter);

  return (
    <div id="home" className="min-h-screen flex flex-col bg-[#FCF9F5] text-[#241E1A]">
      {/* Emergency Notice Banner (non-sticky to preserve mobile sticky cap) */}
      <div className="bg-[#241E1A] text-[#F7F2EA] text-xs py-2 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-center">
          <AlertCircle className="w-3.5 h-3.5 text-[#E0AD5B] shrink-0" aria-hidden="true" />
          <p>
            Outpatient care only. For medical emergencies, visit the nearest hospital emergency unit immediately or call{' '}
            <span className="font-semibold text-white tabular-nums">{CLINIC_INFO.emergencyNumbers}</span>.
          </p>
        </div>
      </div>

      {/* Desktop Utility Info Bar (Phone, WhatsApp, Hours, Location) */}
      <div className="hidden md:block bg-[#F4EFE8] border-b border-[#E4DDD3] text-xs text-[#5C534B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#241E1A] font-medium hover:text-[#1B5E4A] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#1B5E4A]" aria-hidden="true" />
              {CLINIC_INFO.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-[#C7BCB0]">·</span>
            <a
              href={whatsappGeneralHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1B5E4A] font-medium hover:underline whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              WhatsApp Clinic
            </a>
          </div>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#1B5E4A]" aria-hidden="true" />
              Mon–Fri 8:00–17:00 · Sat 9:00–13:00 · Sun Closed
            </span>
            <span aria-hidden="true" className="text-[#C7BCB0]">·</span>
            <a
              href="#location"
              className="inline-flex items-center gap-1.5 hover:text-[#1B5E4A] transition-colors whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-[#1B5E4A]" aria-hidden="true" />
              {CLINIC_INFO.addressShort}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Header: Compact Top Contact Strip (Mobile) + 3-Zone Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FCF9F5]/95 backdrop-blur-sm border-b border-[#E4DDD3]">
        {/* Mobile-only compact info strip (keeps total sticky bar <= 12% viewport height) */}
        <div className="md:hidden bg-[#F4EFE8] border-b border-[#E4DDD3] px-4 h-7 flex items-center justify-between text-[11px] text-[#241E1A]">
          <div className="flex items-center gap-3 min-w-0">
            <a href={CLINIC_INFO.phoneHref} className="font-semibold text-[#1B5E4A] whitespace-nowrap tabular-nums">
              {CLINIC_INFO.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-[#C7BCB0]">·</span>
            <span className="truncate text-[#5C534B]">Landmark Plaza · Mon–Sat</span>
          </div>
          <a
            href={whatsappGeneralHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1B5E4A] whitespace-nowrap shrink-0 ml-2"
          >
            WhatsApp
          </a>
        </div>

        {/* Main 3-Zone Top Bar */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#241E1A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1B5E4A] rounded"
          >
            ROKI Clinics
          </a>

          {/* Zone 2: Clean Typography Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5C534B]" aria-label="Primary navigation">
            <a href="#home" className="hover:text-[#1B5E4A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Home
            </a>
            <a href="#services" className="hover:text-[#1B5E4A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Services
            </a>
            <a href="#doctors" className="hover:text-[#1B5E4A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Doctors
            </a>
            <a href="#prices" className="hover:text-[#1B5E4A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Prices
            </a>
            <a href="#about" className="hover:text-[#1B5E4A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              About
            </a>
            <a href="#contact" className="hover:text-[#1B5E4A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Contact
            </a>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToBooking()}
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg bg-[#1B5E4A] text-white text-xs sm:text-sm font-semibold hover:bg-[#144738] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4DDD3] bg-white text-[#241E1A] hover:bg-[#F4EFE8] transition-colors"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            className="lg:hidden bg-[#FCF9F5] border-t border-[#E4DDD3] px-4 py-4 space-y-1"
            aria-label="Mobile navigation"
          >
            {[
              { label: 'Home', href: '#home' },
              { label: 'Services', href: '#services' },
              { label: 'Doctors', href: '#doctors' },
              { label: 'Prices', href: '#prices' },
              { label: 'About', href: '#about' },
              { label: 'Location & Directions', href: '#location' },
              { label: 'Contact', href: '#contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#241E1A] hover:bg-[#F4EFE8]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#E4DDD3] text-xs text-[#5C534B] px-3 space-y-1">
              <p className="font-medium text-[#241E1A]">{CLINIC_INFO.addressFull}</p>
              <p>Mon–Fri 8:00–17:00 · Sat 9:00–13:00 · Sun Closed</p>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="py-12 md:py-16 lg:py-20 bg-[#FCF9F5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-[#1B5E4A]">
                  {CLINIC_INFO.tagline} · Landmark Plaza, Argwings Kodhek Rd
                </p>

                <h1
                  className="mt-3 font-display font-semibold tracking-tight text-[#241E1A] text-balance leading-[1.1]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.4rem)' }}
                >
                  Quality Healthcare in the Heart of Nairobi
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#5C534B] leading-relaxed max-w-xl">
                  General consultations, lab tests, ultrasound, antenatal care and more - walk in or book in under 2 minutes.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToBooking()}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1B5E4A] text-white text-sm font-semibold hover:bg-[#144738] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book Appointment
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={whatsappGeneralHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#1B5E4A]/35 bg-[#E8EFEA] text-[#1B5E4A] text-sm font-semibold hover:bg-[#DCE7E0] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp Us
                  </a>

                  <a
                    href="#services"
                    className="inline-flex items-center justify-center px-3 py-3 text-sm font-medium text-[#241E1A] hover:text-[#1B5E4A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    View Services
                  </a>
                </div>

                {/* Unboxed Trust Markers (Zero-Pill Discipline) */}
                <div className="mt-8 pt-6 border-t border-[#E4DDD3] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#5C534B]">
                  <span className="inline-flex items-center gap-1.5 text-[#241E1A] font-medium">
                    <Check className="w-4 h-4 text-[#1B5E4A]" aria-hidden="true" />
                    Licensed Doctors
                  </span>
                  <span aria-hidden="true" className="text-[#C7BCB0]">·</span>
                  <span className="inline-flex items-center gap-1.5 text-[#241E1A] font-medium">
                    <Check className="w-4 h-4 text-[#1B5E4A]" aria-hidden="true" />
                    Same-Day Appointments
                  </span>
                  <span aria-hidden="true" className="text-[#C7BCB0]">·</span>
                  <span className="inline-flex items-center gap-1.5 text-[#241E1A] font-medium">
                    <Check className="w-4 h-4 text-[#1B5E4A]" aria-hidden="true" />
                    Cash / M-Pesa / Insurance Accepted
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 flex">
                <ClinicImage
                  src={HERO_IMAGE}
                  alt="Friendly Kenyan female doctor consulting warmly with a smiling patient inside ROKI Clinics Nairobi"
                  fallbackLabel="ROKI Clinics Consultation Room · Nairobi"
                  className="w-full rounded-2xl border border-[#E4DDD3] aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] lg:min-h-[420px]"
                  imgClassName="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* QUICK BOOKING FORM */}
        <BookingSection
          selectedServiceId={selectedServiceId}
          selectedDoctorId={selectedDoctorId}
          onServiceChange={setSelectedServiceId}
          onDoctorChange={setSelectedDoctorId}
        />

        {/* SERVICES GRID (6 Cards) */}
        <section id="services" className="py-16 md:py-20 bg-[#FCF9F5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#1B5E4A]">
                  Outpatient Medical Services
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#241E1A] text-balance">
                  Essential care under one roof
                </h2>
              </div>
              <p className="text-sm text-[#5C534B] max-w-md">
                From everyday consultations to on-site laboratory testing and obstetric ultrasound, receive attentive outpatient care without long hospital queues.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CLINIC_SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="rounded-2xl border border-[#E4DDD3] bg-white p-6 flex flex-col justify-between hover:border-[#1B5E4A]/45 transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#E8EFEA] text-[#1B5E4A] flex items-center justify-center shrink-0">
                        <ServiceIcon name={service.iconName} />
                      </div>
                      <span className="text-sm font-semibold text-[#1B5E4A] tabular-nums whitespace-nowrap">
                        {service.price}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-[#241E1A]">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#5C534B] leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EDE7DF]">
                    <button
                      type="button"
                      onClick={() => scrollToBooking(service.id)}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#F4EFE8] text-[#1B5E4A] text-sm font-semibold hover:bg-[#E8EFEA] transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      Book This Service
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US / ABOUT */}
        <section id="about" className="py-16 md:py-20 bg-[#F4EFE8] border-y border-[#E4DDD3]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wide text-[#1B5E4A]">
                  About ROKI Clinics
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#241E1A] text-balance">
                  Quality Care, Close to Home
                </h2>
                <p className="mt-4 text-base text-[#5C534B] leading-relaxed">
                  Located right across from The Nairobi Hospital at Landmark Plaza, ROKI Clinics was founded to make trustworthy outpatient care calm, personal, and predictable for Nairobi families and working professionals.
                </p>
                <div className="mt-6 pt-5 border-t border-[#DDD4C8]">
                  <p className="text-xs font-medium text-[#5C534B] mb-2">
                    Accepted Insurance &amp; Payment Options
                  </p>
                  <p className="text-sm font-medium text-[#241E1A] leading-relaxed">
                    {INSURANCE_PARTNERS.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-[#E4DDD3] p-6">
                  <div className="w-10 h-10 rounded-xl bg-[#E8EFEA] text-[#1B5E4A] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#241E1A]">
                    Licensed Doctors
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C534B] leading-relaxed">
                    Every consultation is led by KMPDC-registered clinicians who listen carefully and explain every step clearly.
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#E4DDD3] p-6">
                  <div className="w-10 h-10 rounded-xl bg-[#E8EFEA] text-[#1B5E4A] flex items-center justify-center">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#241E1A]">
                    Same-Day Appointments
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C534B] leading-relaxed">
                    Walk in during clinic hours or request a morning or afternoon slot online for minimal waiting time.
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#E4DDD3] p-6">
                  <div className="w-10 h-10 rounded-xl bg-[#E8EFEA] text-[#1B5E4A] flex items-center justify-center">
                    <CreditCard className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#241E1A]">
                    Affordable Prices
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C534B] leading-relaxed">
                    Clear upfront fees in Kenyan Shillings with zero hidden clinic charges before your tests or treatment.
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#E4DDD3] p-6">
                  <div className="w-10 h-10 rounded-xl bg-[#E8EFEA] text-[#1B5E4A] flex items-center justify-center">
                    <HeartPulse className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#241E1A]">
                    Insurance Accepted
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C534B] leading-relaxed">
                    Seamless cashless billing with major Kenyan medical insurers alongside M-Pesa and card payments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DOCTORS SECTION */}
        <section id="doctors" className="py-16 md:py-20 bg-[#FCF9F5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#1B5E4A]">
                  Our Medical Team
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#241E1A] text-balance">
                  Experienced clinicians who take time to listen
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5C534B] max-w-sm">
                Doctor requests are preferences - availability depends on scheduling.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CLINIC_DOCTORS.map((doc) => (
                <article
                  key={doc.id}
                  className="rounded-2xl border border-[#E4DDD3] bg-white overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <ClinicImage
                      src={doc.image}
                      alt={`${doc.name}, ${doc.role} at ROKI Clinics Nairobi`}
                      fallbackLabel={doc.name}
                      fallbackInitials={doc.initials}
                      className="w-full aspect-[3/4] border-b border-[#EDE7DF]"
                      imgClassName="w-full h-full object-cover object-top"
                    />
                    <div className="p-5">
                      <h3 className="font-display text-lg font-semibold text-[#241E1A]">
                        {doc.name}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#1B5E4A]">
                        {doc.role}
                      </p>
                      <p className="mt-1 text-xs text-[#5C534B]">
                        {doc.specialty} · {doc.languages.join(' · ')}
                      </p>
                      <p className="mt-3 text-sm text-[#5C534B] leading-relaxed">
                        {doc.bio}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => scrollToBooking(undefined, doc.id)}
                      className="w-full py-2 px-3.5 rounded-lg border border-[#D4C9BC] text-xs font-semibold text-[#241E1A] hover:border-[#1B5E4A] hover:text-[#1B5E4A] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Request {doc.name.split(' ').slice(0, 2).join(' ')}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-16 bg-[#F4EFE8] border-y border-[#E4DDD3]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#1B5E4A]">
                Your Visit Made Simple
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#241E1A] text-balance">
                How your appointment works
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="pt-5 border-t-2 border-[#1B5E4A]">
                <p className="font-display text-sm font-semibold text-[#1B5E4A] tabular-nums">
                  01.
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#241E1A]">
                  Book / WhatsApp Us
                </h3>
                <p className="mt-2 text-sm text-[#5C534B] leading-relaxed">
                  Submit the quick booking form above or message our reception desk on WhatsApp. Our team calls you promptly to confirm your slot.
                </p>
              </div>

              <div className="pt-5 border-t-2 border-[#D4C9BC]">
                <p className="font-display text-sm font-semibold text-[#1B5E4A] tabular-nums">
                  02.
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#241E1A]">
                  Visit Clinic — Arrive 10 mins early
                </h3>
                <p className="mt-2 text-sm text-[#5C534B] leading-relaxed">
                  Come to Landmark Plaza on Argwings Kodhek Rd 10 minutes before your time for smooth check-in, insurance verification, and vitals.
                </p>
              </div>

              <div className="pt-5 border-t-2 border-[#D4C9BC]">
                <p className="font-display text-sm font-semibold text-[#1B5E4A] tabular-nums">
                  03.
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#241E1A]">
                  Get Care &amp; Follow-up
                </h3>
                <p className="mt-2 text-sm text-[#5C534B] leading-relaxed">
                  Meet your clinician, complete any on-site lab tests or ultrasound scans, and receive clear follow-up instructions before leaving.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING / PACKAGES TABLE */}
        <section id="prices" className="py-16 md:py-20 bg-[#FCF9F5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#1B5E4A]">
                  Transparent Pricing
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#241E1A] text-balance">
                  Consultation &amp; diagnostic fees
                </h2>
              </div>

              {/* Functional Interactive Filter Tabs */}
              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F4EFE8] border border-[#E4DDD3]">
                {(
                  [
                    { id: 'all', label: 'All Services' },
                    { id: 'consultations', label: 'Consultations' },
                    { id: 'diagnostics', label: 'Lab & Scan' },
                    { id: 'packages', label: 'Antenatal & Packages' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPriceFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      priceFilter === tab.id
                        ? 'bg-white text-[#1B5E4A] shadow-xs border border-[#E4DDD3]'
                        : 'text-[#5C534B] hover:text-[#241E1A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E4DDD3] bg-white">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[#F4EFE8] border-b border-[#E4DDD3] text-xs font-semibold text-[#5C534B]">
                    <th scope="col" className="py-3.5 px-5">Service</th>
                    <th scope="col" className="py-3.5 px-5">Fee (KES)</th>
                    <th scope="col" className="py-3.5 px-5">What&apos;s Included</th>
                    <th scope="col" className="py-3.5 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDE7DF] text-sm">
                  {filteredServices.map((service) => (
                    <tr key={service.id} className="hover:bg-[#FAF6F0] transition-colors">
                      <td className="py-4 px-5 font-display font-semibold text-[#241E1A] whitespace-nowrap">
                        {service.name}
                      </td>
                      <td className="py-4 px-5 font-semibold text-[#1B5E4A] tabular-nums whitespace-nowrap">
                        {service.price}
                      </td>
                      <td className="py-4 px-5 text-[#5C534B]">
                        {service.included}
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => scrollToBooking(service.id)}
                          className="text-xs font-semibold text-[#1B5E4A] hover:underline cursor-pointer"
                        >
                          Request Slot →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs text-[#5C534B]">
              Prices may vary. Clinic team will confirm exact cost.
            </p>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-16 bg-[#F4EFE8] border-t border-[#E4DDD3]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#1B5E4A]">
                Patient Feedback
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#241E1A] text-balance">
                Trusted by Nairobi patients and families
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {CLINIC_TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#E4DDD3] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-[#B87D32]" aria-label={`${item.rating} out of 5 stars`}>
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-[#B87D32] text-[#B87D32]" aria-hidden="true" />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-[#241E1A] tabular-nums">
                        {item.rating}.0 / 5
                      </span>
                    </div>

                    <blockquote className="mt-4 text-sm text-[#241E1A] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EDE7DF]">
                    <p className="font-display text-sm font-semibold text-[#241E1A]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#5C534B]">
                      {item.visitType}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section id="faq" className="py-16 md:py-20 bg-[#FCF9F5] border-t border-[#E4DDD3]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-semibold tracking-wide text-[#1B5E4A]">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#241E1A] text-balance">
                Before your visit to ROKI Clinics
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[#E4DDD3] border-y border-[#E4DDD3]">
              {CLINIC_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 px-2 flex items-center justify-between gap-4 text-left hover:text-[#1B5E4A] transition-colors cursor-pointer"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-[#241E1A]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#1B5E4A] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 px-2 text-sm sm:text-base text-[#5C534B] leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* LOCATION / DIRECTIONS */}
        <LocationSection />
      </main>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="bg-[#241E1A] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <p className="font-display text-xl font-bold tracking-tight">
                ROKI Clinics
              </p>
              <p className="text-sm text-[#D6CCC1] leading-relaxed">
                {CLINIC_INFO.tagline}. Trusted outpatient consultations, laboratory diagnostics, ultrasound imaging, and antenatal care in Kilimani, Nairobi.
              </p>
              <a
                href={whatsappGeneralHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B5E4A] text-white text-sm font-semibold hover:bg-[#144738] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="lg:col-span-4 space-y-3 text-sm">
              <h3 className="font-display text-sm font-semibold text-white">
                Contact &amp; Address
              </h3>
              <ul className="space-y-2.5 text-[#D6CCC1]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E0AD5B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{CLINIC_INFO.addressFull}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#E0AD5B] shrink-0" aria-hidden="true" />
                  <a href={CLINIC_INFO.phoneHref} className="hover:text-white tabular-nums">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#E0AD5B] shrink-0" aria-hidden="true" />
                  <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white">
                    {CLINIC_INFO.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-3 text-sm">
              <h3 className="font-display text-sm font-semibold text-white">
                Opening Hours
              </h3>
              <ul className="space-y-2 text-[#D6CCC1]">
                {CLINIC_INFO.hoursLines.map((row) => (
                  <li key={row.days} className="flex items-center justify-between gap-4 border-b border-white/10 pb-2">
                    <span>{row.days}</span>
                    <span className="font-medium text-white tabular-nums">{row.time}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex items-center gap-4 text-xs text-[#D6CCC1]">
                <a href="#services" className="hover:text-white">Services</a>
                <span aria-hidden="true">·</span>
                <a href="#doctors" className="hover:text-white">Doctors</a>
                <span aria-hidden="true">·</span>
                <a href="#prices" className="hover:text-white">Prices</a>
                <span aria-hidden="true">·</span>
                <a href="#faq" className="hover:text-white">FAQs</a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#D6CCC1]">
            <p>
              For emergencies, go to nearest hospital or call <span className="text-white font-semibold tabular-nums">{CLINIC_INFO.emergencyNumbers}</span> immediately.
            </p>
            <p>
              © {new Date().getFullYear()} ROKI Clinics Nairobi. Website content is informational and does not constitute medical advice.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Contact & Reception Stack: WhatsApp Clinic + Talk to Sarah */}
      <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2.5">
        <a
          href={whatsappGeneralHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with ROKI Clinics on WhatsApp"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#1B5E4A] border border-[#D4C9BC] text-sm font-semibold shadow-md hover:bg-[#F4EFE8] transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E4A]"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">WhatsApp Clinic</span>
        </a>

        <button
          type="button"
          onClick={() => {
            const vf = (window as Window & {
              voiceflow?: { chat?: { open?: () => void } };
              __pendingOpenSarahChat?: boolean;
            });
            if (vf.voiceflow?.chat?.open) {
              vf.voiceflow.chat.open();
            } else {
              vf.__pendingOpenSarahChat = true;
            }
          }}
          aria-label="Talk to Sarah at ROKI Clinics Reception"
          className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#1B5E4A] text-white text-sm font-semibold shadow-lg hover:bg-[#144738] transition-transform duration-150 hover:scale-[1.02] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E4A]"
        >
          <span className="w-6 h-6 rounded-full bg-[#E8EFEA] text-[#1B5E4A] font-display text-xs font-bold flex items-center justify-center shrink-0">
            S
          </span>
          <span className="whitespace-nowrap">Talk to Sarah</span>
        </button>
      </div>
    </div>
  );
}
