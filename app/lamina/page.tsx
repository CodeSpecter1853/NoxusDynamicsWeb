import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { HeroBackground } from '@/components/lamina/HeroBackground';
import { ClosedLoopDiagram } from '@/components/lamina/LaminaIllustrations';
import { PilotForm } from '@/components/lamina/PilotForm';

export const metadata: Metadata = {
  title: 'LAMINA by NoxusDynamics | Autonomous Modular Microgreen Systems',
  description:
    'Climate, light and irrigation control for commercial kitchens and vertical farms, running on the device. Prototype stage; pilot units in development.',
  alternates: {
    canonical: 'https://lamina.noxusdynamics.com',
  },
  openGraph: {
    title: 'LAMINA by NoxusDynamics | Autonomous Modular Microgreen Systems',
    description:
      'Climate, light and irrigation control for commercial kitchens and vertical farms, running on the device.',
    url: 'https://lamina.noxusdynamics.com',
    type: 'website',
  },
};

const laminaProductJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'LAMINA',
  description:
    'Autonomous modular microgreen cultivation system with climate, light and irrigation control running on the device for commercial kitchens and vertical farms.',
  url: 'https://lamina.noxusdynamics.com',
  brand: {
    '@type': 'Brand',
    name: 'NoxusDynamics',
  },
  manufacturer: {
    '@type': 'Organization',
    name: 'NoxusDynamics LLP',
    url: 'https://noxusdynamics.com',
  },
  offers: [
    {
      '@type': 'Offer',
      name: 'LAMINA Core',
      price: '40000',
      priceCurrency: 'INR',
      availability: 'https://schema.org/PreOrder',
      url: 'https://lamina.noxusdynamics.com/#models',
    },
    {
      '@type': 'Offer',
      name: 'LAMINA Pro',
      price: '60000',
      priceCurrency: 'INR',
      availability: 'https://schema.org/PreOrder',
      url: 'https://lamina.noxusdynamics.com/#models',
    },
  ],
};

const PROBLEM_CARDS = [
  {
    code: '01 // HUMIDITY & MOULD',
    title: 'Humidity and mould',
    body: 'Tropical humidity above 75% RH invites Botrytis (grey mould) and Pythium (damping-off).',
  },
  {
    code: '02 // MANUAL WORK',
    title: 'Manual work',
    body: 'Trays are stacked, covered and bottom-watered by hand every day.',
  },
  {
    code: '03 // COST',
    title: 'Cost',
    body: 'Imported automated chambers cost about ₹3.5 lakh to ₹7 lakh.',
  },
];

const SYSTEM_POINTS = [
  'Edge state machine on ARM/ESP32 firmware runs pre-programmed crop recipes. No cloud connection needed to operate.',
  'Manages vapour pressure deficit (VPD) and daily light integral (DLI).',
  'Bottom-up ebb-and-flow sub-irrigation.',
  'Motorised blackout shutters automate the dark germination phase.',
  'Each row runs its own controller.',
];

const MODEL_COMPARISON = [
  { feature: 'Capacity', core: '24-tray enclosed insulated chassis', pro: '24-tray enclosed insulated chassis' },
  { feature: 'Germination', core: 'Automated blackout louvres', pro: 'Automated blackout louvres' },
  { feature: 'Lighting', core: 'Full-spectrum programmable lighting', pro: 'Full-spectrum programmable lighting' },
  { feature: 'Irrigation', core: 'Ebb-and-flow sub-irrigation', pro: 'Ebb-and-flow sub-irrigation' },
  { feature: 'Climate control', core: 'For air-conditioned kitchens', pro: 'Active cooling and dehumidification (up to 38 °C ambient)' },
  { feature: 'Indicative price', core: 'About ₹40,000', pro: 'About ₹60,000' },
];

const ROADMAP_STEPS = [
  {
    step: 'Today',
    status: 'Prototype',
    active: true,
    description: 'Recipe-driven closed-loop control on microcontrollers.',
  },
  {
    step: 'Next',
    status: 'Planned',
    active: false,
    description: 'Collect labelled tray images and sensor logs from pilot units.',
  },
  {
    step: 'Then',
    status: 'Planned',
    active: false,
    description:
      'A vision module on NVIDIA Jetson Orin Nano for early mould and damping-off detection and canopy growth tracking. Models fine-tuned with NVIDIA TAO Toolkit and optimised with TensorRT, running on site.',
  },
];

const PILOT_TIMELINE = [
  {
    period: 'Months 1–2',
    title: 'Component sourcing and chassis',
    detail: 'Source components and fabricate the chassis for the pilot units.',
  },
  {
    period: 'Month 3',
    title: 'Install 5 pilot units in kitchens',
    detail: 'Commission 5 pilot units inside partner kitchens.',
  },
  {
    period: 'Months 4–5',
    title: 'Run 75+ automated crop cycles',
    detail: 'Operate 75+ automated crop cycles and test mould reduction under kitchen humidity.',
  },
  {
    period: 'Month 6',
    title: 'Convert pilots into paying customers',
    detail: 'Convert validated pilot deployments into paying customer units.',
  },
];

export default function LaminaPage() {
  return (
    <div id="top" className="min-h-screen bg-[#f0f0f0] text-[#1a1c1c] selection:bg-[#15803d] selection:text-white overflow-x-hidden">
      <JsonLd data={laminaProductJsonLd} />
      <a href="#main-content" className="skip-link focus:!bg-[#15803d]">
        Skip to main content
      </a>

      <main id="main-content">
        {/* Hero */}
        <section
          className="relative min-h-[60vh] md:min-h-[72vh] flex items-center bg-[#0d0f0f] text-white border-b-4 border-[#15803d] overflow-hidden px-4 sm:px-6 md:px-10 py-16 sm:py-24"
          aria-labelledby="lamina-hero-title"
        >
          <HeroBackground />

          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="max-w-2xl">
              <div className="w-12 h-1.5 bg-[#15803d] mb-6" aria-hidden="true" />
              <h1
                id="lamina-hero-title"
                className="font-extrabold tracking-tight leading-[1.03] text-white"
                style={{ fontSize: 'clamp(2.2rem, 5vw, 4.4rem)' }}
              >
                <span className="text-[#4ade80]">LAMINA:</span> Autonomous modular microgreen systems
              </h1>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section id="problem" className="border-b-2 border-[#1a1c1c] bg-white px-4 sm:px-6 md:px-10 py-16 sm:py-24" aria-labelledby="problem-title">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <span className="font-mono-terminal text-xs font-bold uppercase tracking-widest text-[#14532d] block mb-2.5">
                01 // Problem
              </span>
              <h2 id="problem-title" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                Why microgreen cultivation fails in kitchens
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROBLEM_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="border-2 border-[#1a1c1c] bg-[#f9f9f9] p-6 sm:p-7 shadow-[4px_4px_0px_0px_#1a1c1c] flex flex-col"
                >
                  <span className="font-mono-terminal text-[11px] font-bold uppercase tracking-widest text-[#14532d] mb-3">
                    {card.code}
                  </span>
                  <h3 className="text-xl font-extrabold tracking-tight mb-3">{card.title}</h3>
                  <p className="text-sm sm:text-base text-[#1a1c1c]/85 leading-relaxed">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="system" className="border-b-2 border-[#1a1c1c] bg-[#f0f0f0] px-4 sm:px-6 md:px-10 py-16 sm:py-24" aria-labelledby="system-title">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <span className="font-mono-terminal text-xs font-bold uppercase tracking-widest text-[#14532d] block mb-2.5">
                02 // System Architecture
              </span>
              <h2 id="system-title" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                How it works
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <ClosedLoopDiagram />
              </div>

              <div className="lg:col-span-5 bg-white border-2 border-[#1a1c1c] p-6 sm:p-7 shadow-[4px_4px_0px_0px_#1a1c1c]">
                <h3 className="font-mono-terminal text-xs font-bold uppercase tracking-widest text-[#14532d] border-b border-[#1a1c1c]/20 pb-3 mb-5">
                  On-Device Control Loop
                </h3>
                <ul className="space-y-4">
                  {SYSTEM_POINTS.map((point, index) => (
                    <li key={point} className="flex items-start gap-3.5 text-sm sm:text-base leading-relaxed text-[#1a1c1c]">
                      <span className="font-mono-terminal text-xs font-bold bg-[#15803d] text-white px-2 py-0.5 shrink-0 mt-0.5">
                        0{index + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Models */}
        <section id="models" className="border-b-2 border-[#1a1c1c] bg-white px-4 sm:px-6 md:px-10 py-16 sm:py-24" aria-labelledby="models-title">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <span className="font-mono-terminal text-xs font-bold uppercase tracking-widest text-[#14532d] block mb-2.5">
                03 // Hardware Lineup
              </span>
              <h2 id="models-title" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                Models
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
              <article className="border-2 border-[#1a1c1c] bg-[#f9f9f9] p-6 sm:p-7 shadow-[4px_4px_0px_0px_#1a1c1c] flex flex-col">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#1a1c1c] pb-4 mb-4">
                  <h3 className="text-2xl font-extrabold tracking-tight">LAMINA Core</h3>
                  <span className="font-mono-terminal text-sm font-bold text-[#14532d]">
                    Indicative price: about ₹40,000
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#1a1c1c]/85 leading-relaxed">
                  24-tray enclosed insulated chassis, automated blackout louvres, full-spectrum programmable lighting, ebb-and-flow sub-irrigation. For air-conditioned kitchens.
                </p>
              </article>

              <article className="border-2 border-[#1a1c1c] bg-[#f9f9f9] p-6 sm:p-7 shadow-[4px_4px_0px_0px_#1a1c1c] flex flex-col">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#1a1c1c] pb-4 mb-4">
                  <h3 className="text-2xl font-extrabold tracking-tight">LAMINA Pro</h3>
                  <span className="font-mono-terminal text-sm font-bold text-[#14532d]">
                    Indicative price: about ₹60,000
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#1a1c1c]/85 leading-relaxed">
                  Everything in Core, plus active cooling and dehumidification, designed for ambient temperatures up to 38 °C.
                </p>
              </article>
            </div>

            <div className="overflow-x-auto border-2 border-[#1a1c1c] bg-white">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">Comparison between LAMINA Core and LAMINA Pro</caption>
                <thead>
                  <tr className="bg-[#1a1c1c] text-white font-mono-terminal text-xs uppercase tracking-widest">
                    <th scope="col" className="p-4 border-r border-white/20">Specification</th>
                    <th scope="col" className="p-4 border-r border-white/20">LAMINA Core</th>
                    <th scope="col" className="p-4">LAMINA Pro</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {MODEL_COMPARISON.map((row) => (
                    <tr key={row.feature} className="border-t border-[#1a1c1c]/20">
                      <th scope="row" className="p-4 font-bold bg-[#f9f9f9] border-r border-[#1a1c1c]/20 w-1/4">
                        {row.feature}
                      </th>
                      <td className="p-4 border-r border-[#1a1c1c]/20">{row.core}</td>
                      <td className="p-4 font-medium">{row.pro}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 font-mono-terminal text-xs text-[#1a1c1c]/75">
              Indicative pricing and design targets. Specifications may change after pilot testing.
            </p>
          </div>
        </section>

        {/* AI and compute roadmap */}
        <section id="roadmap" className="border-b-2 border-[#1a1c1c] bg-[#1a1c1c] text-white px-4 sm:px-6 md:px-10 py-16 sm:py-24" aria-labelledby="roadmap-title">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <span className="font-mono-terminal text-xs font-bold uppercase tracking-widest text-[#4ade80] block mb-2.5">
                04 // Compute &amp; Edge AI
              </span>
              <h2 id="roadmap-title" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                AI and compute roadmap
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ROADMAP_STEPS.map((item) => (
                <article
                  key={item.step}
                  className="border-2 border-white/20 bg-[#232525] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <h3 className="text-xl font-extrabold tracking-tight text-white">{item.step}</h3>
                      <span
                        className={`font-mono-terminal text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 border ${
                          item.active
                            ? 'bg-[#15803d] text-white border-[#4ade80]'
                            : 'bg-white/10 text-white border-white/30'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-white/85 leading-relaxed">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pilot plan */}
        <section className="border-b-2 border-[#1a1c1c] bg-[#f0f0f0] px-4 sm:px-6 md:px-10 py-16 sm:py-24" aria-labelledby="pilot-plan-title">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
              <div>
                <span className="font-mono-terminal text-xs font-bold uppercase tracking-widest text-[#14532d] block mb-2.5">
                  05 // Six-Month Pilot Plan
                </span>
                <h2 id="pilot-plan-title" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                  Pilot execution timeline
                </h2>
              </div>
              <span className="font-mono-terminal text-xs font-bold uppercase tracking-widest px-3 py-1.5 border-2 border-[#1a1c1c] bg-white text-[#14532d]">
                Planned
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PILOT_TIMELINE.map((phase) => (
                <article
                  key={phase.period}
                  className="border-2 border-[#1a1c1c] bg-white p-6 shadow-[4px_4px_0px_0px_#1a1c1c]"
                >
                  <div className="font-mono-terminal text-xs font-bold uppercase tracking-widest text-[#14532d] mb-2">
                    {phase.period}
                  </div>
                  <h3 className="text-lg font-extrabold tracking-tight mb-2">{phase.title}</h3>
                  <p className="text-sm text-[#1a1c1c]/80 leading-relaxed">{phase.detail}</p>
                </article>
              ))}
            </div>

            <p className="mt-6 font-mono-terminal text-xs text-[#1a1c1c]/80 border-l-4 border-[#15803d] pl-4 py-1">
              Mould reduction is a goal we will test during pilot runs, not a reported result.
            </p>
          </div>
        </section>

        {/* Built so far */}
        <section className="border-b-2 border-[#1a1c1c] bg-white px-4 sm:px-6 md:px-10 py-16 sm:py-24" aria-labelledby="gallery-title">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <span className="font-mono-terminal text-xs font-bold uppercase tracking-widest text-[#14532d] block mb-2.5">
                06 // Hardware Progress
              </span>
              <h2 id="gallery-title" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                Built so far
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="border-2 border-[#1a1c1c] bg-[#f9f9f9] p-6 sm:p-7 shadow-[4px_4px_0px_0px_#1a1c1c]">
                <span className="font-mono-terminal text-[11px] font-bold uppercase tracking-widest text-[#14532d] block mb-2">
                  01 // Prototype Chassis
                </span>
                <p className="text-sm sm:text-base font-medium text-[#1a1c1c]">
                  Enclosed prototype chassis and lighting test assembly.
                </p>
              </article>

              <article className="border-2 border-[#1a1c1c] bg-[#f9f9f9] p-6 sm:p-7 shadow-[4px_4px_0px_0px_#1a1c1c]">
                <span className="font-mono-terminal text-[11px] font-bold uppercase tracking-widest text-[#14532d] block mb-2">
                  02 // Germination &amp; Lighting
                </span>
                <p className="text-sm sm:text-base font-medium text-[#1a1c1c]">
                  Microgreen germination and canopy growth under test lighting.
                </p>
              </article>

              <article className="border-2 border-[#1a1c1c] bg-[#f9f9f9] p-6 sm:p-7 shadow-[4px_4px_0px_0px_#1a1c1c]">
                <span className="font-mono-terminal text-[11px] font-bold uppercase tracking-widest text-[#14532d] block mb-2">
                  03 // Sub-Irrigation
                </span>
                <p className="text-sm sm:text-base font-medium text-[#1a1c1c]">
                  Multi-tray layout for ebb-and-flow sub-irrigation trials.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Pilot enquiry */}
        <section id="pilot" className="border-b-2 border-[#1a1c1c] bg-[#f0f0f0] px-4 sm:px-6 md:px-10 py-16 sm:py-24" aria-labelledby="pilot-form-title">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <span className="font-mono-terminal text-xs font-bold uppercase tracking-widest text-[#14532d] block mb-2.5">
                07 // Pilot Enquiry
              </span>
              <h2 id="pilot-form-title" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
                Join the pilot
              </h2>
              <p className="text-base text-[#1a1c1c]/80 leading-relaxed">
                For hotels, commercial kitchens, vertical farms, and research teams interested in hosting a LAMINA pilot unit.
              </p>
            </div>

            <PilotForm />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1a1c1c] text-white px-4 sm:px-6 md:px-10 py-12 border-t-4 border-[#15803d]" role="contentinfo">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div className="space-y-2">
              <div className="font-extrabold text-xl tracking-tight uppercase">NoxusDynamics LLP</div>
              <p className="font-mono-terminal text-xs text-white/80">
                LLPIN ACS-7954 · Incorporated 20 November 2025
              </p>
              <p className="text-sm text-white/80">
                Pathamuttom, Kottayam, Kerala 686532, India
              </p>
              <p className="font-mono-terminal text-xs">
                <a href="mailto:hello@noxusdynamics.com" className="underline hover:text-[#4ade80]">
                  hello@noxusdynamics.com
                </a>
              </p>
            </div>

            <nav className="flex flex-wrap gap-6 font-mono-terminal text-xs uppercase tracking-widest items-start" aria-label="Legal and main site links">
              <Link href="/privacy-policy" className="hover:text-[#4ade80] underline underline-offset-4 min-h-[44px] flex items-center">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="hover:text-[#4ade80] underline underline-offset-4 min-h-[44px] flex items-center">
                Terms of Service
              </Link>
              <a
                href="https://noxusdynamics.com"
                className="hover:text-[#4ade80] underline underline-offset-4 min-h-[44px] flex items-center"
                rel="noopener noreferrer"
              >
                noxusdynamics.com
              </a>
            </nav>
          </div>

          <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row justify-between gap-3 font-mono-terminal text-[11px] text-white/75">
            <span>NVIDIA, Jetson and TensorRT are trademarks of NVIDIA Corporation.</span>
            <span>© 2025–2026 NoxusDynamics LLP</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
