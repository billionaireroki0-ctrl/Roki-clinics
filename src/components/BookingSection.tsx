import { FormEvent, useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, MessageCircle, PhoneCall } from 'lucide-react';
import { CLINIC_DOCTORS, CLINIC_INFO, CLINIC_SERVICES } from '../data/clinicData';

interface BookingSectionProps {
  selectedServiceId: string;
  selectedDoctorId: string;
  onServiceChange: (serviceId: string) => void;
  onDoctorChange: (doctorId: string) => void;
}

interface SubmittedRequest {
  name: string;
  phone: string;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
  doctorName?: string;
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  selectedServiceId,
  selectedDoctorId,
  onServiceChange,
  onDoctorChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTodayIso());
  const [preferredTime, setPreferredTime] = useState<'Morning' | 'Afternoon'>('Morning');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedRequest | null>(null);

  useEffect(() => {
    if (submitted && (selectedServiceId || selectedDoctorId)) {
      // Allow immediate new booking if user clicks another "Book This Service" button
    }
  }, [selectedServiceId, selectedDoctorId, submitted]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name so our reception team knows who to ask for.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      setErrorMessage('Please enter a valid Kenyan phone number (e.g. 0712 345 678 or +254 712 345 678).');
      return;
    }

    if (!selectedServiceId) {
      setErrorMessage('Please select the service you are requesting.');
      return;
    }

    if (!preferredDate) {
      setErrorMessage('Please choose your preferred visit date.');
      return;
    }

    const serviceObj = CLINIC_SERVICES.find((s) => s.id === selectedServiceId);
    const doctorObj = CLINIC_DOCTORS.find((d) => d.id === selectedDoctorId);

    setErrorMessage('');
    setSubmitted({
      name: trimmedName,
      phone: trimmedPhone,
      serviceName: serviceObj ? serviceObj.name : 'General Consultation',
      preferredDate,
      preferredTime,
      doctorName: doctorObj?.name,
    });
  };

  const resetForm = () => {
    setSubmitted(null);
    setName('');
    setPhone('');
    setErrorMessage('');
  };

  const buildWhatsappHref = (req: SubmittedRequest) => {
    const lines = [
      `Hello ROKI Clinics, I submitted a visit request:`,
      `Name: ${req.name}`,
      `Phone: ${req.phone}`,
      `Service: ${req.serviceName}`,
      `Preferred Date: ${req.preferredDate} (${req.preferredTime})`,
      req.doctorName ? `Doctor preference: ${req.doctorName}` : '',
    ].filter(Boolean);
    return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section id="book" className="bg-[#F5F7F7] border-y border-[#DCE6E6] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-[#DCE6E6] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E9EFEF]">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#0A7C7B]">
                Quick Appointment Request
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1A2A2A]">
                Request a visit in under 2 minutes
              </h2>
            </div>
            <p className="text-sm text-[#4B5E5E] max-w-md">
              Walk-ins are welcome, or share your preferred slot below and our reception desk will call you to arrange your visit.
            </p>
          </div>

          {submitted ? (
            <div
              className="mt-6 rounded-xl bg-[#E6F4F3] border border-[#BEE0DE] p-6 sm:p-8"
              role="status"
              aria-live="polite"
            >
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-[#0A7C7B] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-3 flex-1">
                  <h3 className="font-display text-xl font-semibold text-[#1A2A2A]">
                    Thank you {submitted.name}! Our team will call you on {submitted.phone} to confirm.
                  </h3>
                  <p className="text-sm text-[#4B5E5E]">
                    Request received for <span className="font-medium text-[#1A2A2A]">{submitted.serviceName}</span> on{' '}
                    <span className="font-medium text-[#1A2A2A] tabular-nums">{submitted.preferredDate}</span> ({submitted.preferredTime}
                    {submitted.doctorName ? ` · Preference: ${submitted.doctorName}` : ''}). Your appointment is pending confirmation by our team.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsappHref(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A7C7B] text-white text-sm font-medium hover:bg-[#086362] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Send Details via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center px-4 py-2.5 rounded-lg border border-[#BDD6D5] bg-white text-[#1A2A2A] text-sm font-medium hover:bg-[#F5F7F7] transition-colors whitespace-nowrap shrink-0"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              {errorMessage && (
                <div
                  className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900"
                  role="alert"
                >
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <label htmlFor="booking-name" className="block text-sm font-medium text-[#1A2A2A] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Wanjiku Kamau"
                    className="w-full h-11 px-3.5 rounded-lg border border-[#CAD7D7] bg-white text-sm text-[#1A2A2A] placeholder:text-[#7E9191] focus:outline-none focus:ring-2 focus:ring-[#0A7C7B] focus:border-[#0A7C7B]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className="block text-sm font-medium text-[#1A2A2A] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0712 345 678"
                    className="w-full h-11 px-3.5 rounded-lg border border-[#CAD7D7] bg-white text-sm text-[#1A2A2A] placeholder:text-[#7E9191] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0A7C7B] focus:border-[#0A7C7B]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-service" className="block text-sm font-medium text-[#1A2A2A] mb-1.5">
                    Service
                  </label>
                  <select
                    id="booking-service"
                    value={selectedServiceId}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-[#CAD7D7] bg-white text-sm text-[#1A2A2A] focus:outline-none focus:ring-2 focus:ring-[#0A7C7B] focus:border-[#0A7C7B]"
                  >
                    {CLINIC_SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name} ({service.price})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="booking-date" className="block text-sm font-medium text-[#1A2A2A] mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={getTodayIso()}
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#CAD7D7] bg-white text-sm text-[#1A2A2A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0A7C7B] focus:border-[#0A7C7B]"
                  />
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#1A2A2A] mb-1.5">
                    Preferred Time
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-[#F5F7F7] border border-[#DCE6E6] h-11">
                    <button
                      type="button"
                      onClick={() => setPreferredTime('Morning')}
                      className={`rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                        preferredTime === 'Morning'
                          ? 'bg-white text-[#0A7C7B] shadow-xs border border-[#DCE6E6]'
                          : 'text-[#4B5E5E] hover:text-[#1A2A2A]'
                      }`}
                    >
                      Morning
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreferredTime('Afternoon')}
                      className={`rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                        preferredTime === 'Afternoon'
                          ? 'bg-white text-[#0A7C7B] shadow-xs border border-[#DCE6E6]'
                          : 'text-[#4B5E5E] hover:text-[#1A2A2A]'
                      }`}
                    >
                      Afternoon
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <label htmlFor="booking-doctor" className="text-xs font-medium text-[#4B5E5E] whitespace-nowrap">
                    Optional doctor preference:
                  </label>
                  <select
                    id="booking-doctor"
                    value={selectedDoctorId}
                    onChange={(e) => onDoctorChange(e.target.value)}
                    className="h-9 px-3 rounded-lg border border-[#DCE6E6] bg-[#F5F7F7] text-xs text-[#1A2A2A] focus:outline-none focus:ring-2 focus:ring-[#0A7C7B]"
                  >
                    <option value="">First available clinician</option>
                    {CLINIC_DOCTORS.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} — {doc.role}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#CAD7D7] text-sm font-medium text-[#1A2A2A] hover:bg-[#F5F7F7] transition-colors whitespace-nowrap shrink-0"
                  >
                    <PhoneCall className="w-4 h-4 text-[#0A7C7B]" aria-hidden="true" />
                    Call Reception
                  </a>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#0A7C7B] text-white text-sm font-semibold hover:bg-[#086362] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                    Request Appointment
                  </button>
                </div>
              </div>

              <p className="text-xs text-[#4B5E5E] pt-1">
                Our team will call you to confirm. We do not confirm bookings automatically.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
