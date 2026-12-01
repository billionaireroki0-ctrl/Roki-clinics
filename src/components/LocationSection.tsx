import { Bus, Car, MapPin, Navigation, PhoneCall } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function LocationSection() {
  return (
    <section id="location" className="py-16 md:py-20 bg-[#F5F7F7] border-t border-[#DCE6E6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#0A7C7B]">
            Visit Us in Nairobi
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A2A2A] text-balance">
            Easy to reach on Argwings Kodhek Road
          </h2>
          <p className="mt-3 text-base text-[#4B5E5E]">
            Located inside Landmark Plaza, directly opposite The Nairobi Hospital — accessible from Kilimani, Hurlingham, Upper Hill, and Nairobi CBD.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Clean Architectural Landmark Locator (non-API interactive directional guide) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DCE6E6] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E9EFEF]">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#1A2A2A]">
                  Landmark Plaza · Argwings Kodhek Rd
                </h3>
                <p className="text-sm text-[#4B5E5E]">
                  Ground Floor, Wing B · Opposite Nairobi Hospital Main Gate
                </p>
              </div>
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#0A7C7B] hover:underline whitespace-nowrap shrink-0"
              >
                Open in Google Maps →
              </a>
            </div>

            {/* Clean Vector Neighborhood Guide */}
            <div
              className="my-6 rounded-xl bg-[#F5F7F7] border border-[#DCE6E6] p-5 sm:p-6 relative overflow-hidden"
              aria-label="Neighborhood directional map showing Landmark Plaza opposite Nairobi Hospital on Argwings Kodhek Road"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div className="rounded-xl bg-white border border-[#DCE6E6] p-4">
                  <p className="text-xs font-medium text-[#4B5E5E]">Across the Road</p>
                  <p className="mt-1 font-display text-sm font-semibold text-[#1A2A2A]">
                    The Nairobi Hospital
                  </p>
                  <p className="mt-1 text-xs text-[#4B5E5E]">Main Gate &amp; Pedestrian Crossing</p>
                </div>

                <div className="flex flex-col items-center justify-center text-center py-2">
                  <span className="text-[11px] font-medium tracking-wide text-[#4B5E5E]">
                    Argwings Kodhek Road
                  </span>
                  <div className="w-full h-px bg-[#B7CCCC] my-2" aria-hidden="true" />
                  <span className="text-[11px] text-[#4B5E5E]">
                    2-way access · Kilimani / CBD
                  </span>
                </div>

                <div className="rounded-xl bg-[#0A7C7B] text-white p-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium text-[#E6F4F3]">Our Clinic</span>
                  </div>
                  <p className="mt-1 font-display text-base font-semibold">
                    ROKI Clinics
                  </p>
                  <p className="mt-1 text-xs text-[#E6F4F3]">
                    Landmark Plaza, Ground Floor
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#DCE6E6] flex flex-wrap items-center justify-between gap-3 text-xs text-[#4B5E5E]">
                <span>← Towards Hurlingham / Yaya Centre (4 min drive)</span>
                <span>Towards Kenyatta Ave / CBD (8 min drive) →</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A7C7B] text-white text-sm font-semibold hover:bg-[#086362] transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Get Directions
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#CAD7D7] bg-white text-[#1A2A2A] text-sm font-medium hover:bg-[#F5F7F7] transition-colors whitespace-nowrap shrink-0"
              >
                <PhoneCall className="w-4 h-4 text-[#0A7C7B]" aria-hidden="true" />
                Call Clinic
              </a>
            </div>
          </div>

          {/* Access, Parking & Matatu Details */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#DCE6E6] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F4F3] text-[#0A7C7B] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#1A2A2A]">
                    Directions &amp; Landmark
                  </h3>
                  <p className="mt-1 text-sm text-[#4B5E5E] leading-relaxed">
                    Enter Landmark Plaza along Argwings Kodhek Road directly opposite The Nairobi Hospital main entrance. Reception is on the Ground Floor with step-free wheelchair access.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E9EFEF] pt-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F4F3] text-[#0A7C7B] flex items-center justify-center shrink-0">
                  <Car className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#1A2A2A]">
                    Patient Parking
                  </h3>
                  <p className="mt-1 text-sm text-[#4B5E5E] leading-relaxed">
                    Dedicated visitor and basement parking is available inside Landmark Plaza with easy elevator access and quick drop-off at the lobby entrance.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E9EFEF] pt-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F4F3] text-[#0A7C7B] flex items-center justify-center shrink-0">
                  <Bus className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#1A2A2A]">
                    Nearest Matatu Stage
                  </h3>
                  <p className="mt-1 text-sm text-[#4B5E5E] leading-relaxed">
                    Alight at <span className="font-medium text-[#1A2A2A]">Nairobi Hospital Stage</span> (Routes 46, 8, 2, 111) along Argwings Kodhek Rd or <span className="font-medium text-[#1A2A2A]">Kenyatta Market Stage</span> (4-minute walk).
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E9EFEF] text-xs text-[#4B5E5E] flex items-center justify-between gap-4">
              <span>Opening Hours</span>
              <span className="font-medium text-[#1A2A2A] tabular-nums">{CLINIC_INFO.hoursShort}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
