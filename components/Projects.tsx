'use client';

import { ArrowUpRight } from "lucide-react";

export function Projects() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="projects">
      {/* ===== MOBILE PROJECTS (< md) ===== */}
      <section
        className="md:hidden relative w-full bg-[#f9f9f9] py-8 px-5 overflow-hidden"
        aria-labelledby="projects-title-mobile"
      >
        {/* Section header */}
        <div className="mb-6">

          <h2
            id="projects-title-mobile"
            className="font-headline-terminal text-[28px] text-[#1a1c1c] uppercase tracking-tighter font-black leading-[1.1]"
          >
            Our<br />Projects
          </h2>
        </div>

        {/* Project Cards */}
        <div className="flex flex-col gap-[2px]">
          {/* LAMINA Card */}
          <div className="border border-[#1a1c1c]/20 bg-white relative flex flex-col group overflow-hidden">
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none pixel-pattern" aria-hidden="true"></div>

            <div className="relative z-10 flex flex-col h-full p-5">
              {/* Header */}
              <div className="mb-4">
                <span className="font-headline-terminal text-[24px] font-black tracking-[-0.04em] text-[#1a1c1c] leading-none">LAMINA</span>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-3 mb-4" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-[#e2241f] animate-pulse"></span>
                <span className="font-mono-terminal text-[9px] font-bold tracking-[0.2em] uppercase text-[#e2241f]">Under Development</span>
              </div>

              {/* Description */}
              <p className="font-body-terminal text-[13px] text-[#1a1c1c]/60 leading-relaxed mb-6 flex-grow">
                An autonomous modular rig engineered for climate, light and irrigation control for microgreens.
              </p>

              {/* CTA */}
              <a
                href="https://lamina.noxusdynamics.com"
                className="bg-[#1a1c1c] text-white px-5 py-3 font-mono-terminal text-[10px] tracking-widest uppercase hover:bg-[#e2241f] transition-colors flex items-center justify-between gap-3 cursor-pointer w-full"
              >
                <span>[ Explore LAMINA ]</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Cedar Initiative Card */}
          <div className="border border-[#1a1c1c]/20 bg-white relative flex flex-col group overflow-hidden">
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none pixel-pattern" aria-hidden="true"></div>

            <div className="relative z-10 flex flex-col h-full p-5">
              {/* Header */}
              <div className="mb-4">
                <span className="font-headline-terminal text-[24px] font-black tracking-[-0.04em] leading-none text-[#1a1c1c]">Cedar Initiative</span>
                <span className="block font-mono-terminal text-[9px] font-bold tracking-widest uppercase text-[#e2241f] mt-1">by NoxusDynamics</span>
              </div>

              {/* Description */}
              <p className="font-body-terminal text-[13px] text-[#1a1c1c]/60 leading-relaxed mb-6 flex-grow">
                An advanced AI model training and real-world implementation program deploying scalable machine learning solutions for the agriculture sector.
              </p>

              {/* CTA */}
              <a
                href="/cedar-initiative"
                className="bg-[#1a1c1c] text-white px-5 py-3 font-mono-terminal text-[10px] tracking-widest uppercase hover:bg-[#e2241f] transition-colors flex items-center justify-between gap-3 cursor-pointer w-full"
              >
                <span>[ Register Now ]</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DESKTOP PROJECTS (md:+) ===== */}
      <section className="hidden md:block px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32 bg-[#f0f0f0] relative overflow-hidden" aria-labelledby="projects-title">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <h2
              id="projects-title"
              className="font-bold tracking-tighter leading-[0.9] mb-6 sm:mb-8 flex items-start"
              style={{ fontSize: 'clamp(2rem, 7vw, 7rem)' }}
            >
              <span className="w-4 h-8 sm:w-8 sm:h-16 bg-[#e2241f] mr-4 sm:mr-6 mt-2 sm:mt-6 shrink-0 block" aria-hidden="true"></span>
              Our<br />Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* LAMINA Project Card */}
            <div className="border-2 sm:border-4 border-[#1a1c1c] bg-white relative flex flex-col group shadow-[8px_8px_0px_0px_#1a1c1c] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_#1a1c1c] transition-all duration-300">
              {/* Grid overlay */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#1a1c1c 1px, transparent 1px), linear-gradient(90deg, #1a1c1c 1px, transparent 1px)', backgroundSize: '40px 40px' }} aria-hidden="true"></div>
              
              <div className="relative z-10 flex flex-col h-full p-6 sm:p-8 md:p-10 xl:p-12">
                {/* Header/Logo */}
                <div className="mb-6 sm:mb-8">
                  <span
                    className="font-extrabold tracking-[-0.06em] text-[#1a1c1c] leading-none"
                    style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
                  >LAMINA</span>
                </div>
                
                {/* Status Badge */}
                <div className="flex items-center gap-3 mb-6" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-[#e2241f] animate-pulse"></span>
                  <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#e2241f]">Under Development</span>
                </div>
                
                {/* Description */}
                <p className="text-sm sm:text-base opacity-70 leading-relaxed font-medium mb-10 sm:mb-12 flex-grow max-w-md">
                  An autonomous modular rig engineered for climate, light and irrigation control for microgreens.
                </p>
                
                {/* Footer/CTA */}
                <a
                  href="https://lamina.noxusdynamics.com"
                  className="bg-[#1a1c1c] text-white px-6 sm:px-8 py-3 sm:py-4 font-bold tracking-widest text-xs sm:text-sm hover:bg-[#e2241f] transition-colors uppercase flex items-center justify-between gap-3 sm:gap-4 cursor-pointer w-full mt-auto min-h-[44px]"
                >
                  <span>[ Explore LAMINA ]</span> <ArrowUpRight className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Cedar Initiative Project Card */}
            <div className="border-2 sm:border-4 border-[#1a1c1c] bg-white relative flex flex-col group shadow-[8px_8px_0px_0px_#1a1c1c] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_#1a1c1c] transition-all duration-300">
              {/* Grid overlay */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#1a1c1c 1px, transparent 1px), linear-gradient(90deg, #1a1c1c 1px, transparent 1px)', backgroundSize: '40px 40px' }} aria-hidden="true"></div>
              
              <div className="relative z-10 flex flex-col h-full p-6 sm:p-8 md:p-10 xl:p-12">
                {/* Header/Logo */}
                <div className="mb-6 sm:mb-8">
                  <span
                    className="font-extrabold tracking-[-0.06em] leading-none text-[#1a1c1c]"
                    style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
                  >Cedar Initiative</span>
                  <span className="block text-xs font-mono font-bold tracking-widest uppercase text-[#e2241f] mt-2">by NoxusDynamics</span>
                </div>
                
                {/* Description */}
                <p className="text-sm sm:text-base opacity-70 leading-relaxed font-medium mb-10 sm:mb-12 flex-grow max-w-md">
                  An advanced AI model training and real-world implementation program deploying scalable machine learning solutions for the agriculture sector.
                </p>
                
                {/* Footer/CTA */}
                <a
                  href="/cedar-initiative"
                  className="bg-[#1a1c1c] text-white px-6 sm:px-8 py-3 sm:py-4 font-bold tracking-widest text-xs sm:text-sm hover:bg-[#e2241f] transition-colors uppercase flex items-center justify-between gap-3 sm:gap-4 cursor-pointer w-full mt-auto min-h-[44px]"
                >
                  <span>[ Register Now ]</span> <ArrowUpRight className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}