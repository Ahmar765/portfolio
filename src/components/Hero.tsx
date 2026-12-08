import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface HeroProps {
  lightsOn: boolean;
  onOpenContact: () => void;
  onReadStory: () => void;
  onExploreDoors: () => void;
}

const FLOATING_MOTES = [
  { left: '10%', top: '24%', delay: '0s', size: 'h-1 w-1' },
  { left: '24%', top: '76%', delay: '1.1s', size: 'h-1.5 w-1.5' },
  { left: '58%', top: '20%', delay: '0.6s', size: 'h-1 w-1' },
  { left: '82%', top: '68%', delay: '2.0s', size: 'h-1.5 w-1.5' },
  { left: '90%', top: '32%', delay: '1.5s', size: 'h-1 w-1' },
  { left: '42%', top: '84%', delay: '2.7s', size: 'h-1 w-1' },
];

export function Hero({
  lightsOn,
  onOpenContact,
  onReadStory,
  onExploreDoors,
}: HeroProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % portfolioData.heroRotatingTitles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 14, y: ny * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const currentTitle = portfolioData.heroRotatingTitles[titleIndex];

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[calc(100vh-3.5rem)] flex flex-col justify-center pt-20 pb-14 sm:pt-24 sm:pb-16 lg:pt-24 lg:pb-20 overflow-hidden"
    >
      {/* Full-bleed edge-to-edge architectural grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-grid-bg" />

      {/* Full-bleed drifting warm studio spotlights */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-20 right-[8%] h-[420px] w-[420px] lg:h-[580px] lg:w-[580px] rounded-full blur-[160px] animate-ambient-drift transition-opacity duration-700 ${
          lightsOn ? 'opacity-30 bg-[#e87a24]' : 'opacity-10 bg-[#e87a24]'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-72 w-72 lg:h-96 lg:w-96 rounded-full bg-[#f59e0b]/10 blur-[140px] animate-ambient-drift"
      />

      {/* Full-bleed floating ambient dust motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_MOTES.map((mote, i) => (
          <span
            key={i}
            style={{ left: mote.left, top: mote.top, animationDelay: mote.delay }}
            className={`absolute rounded-full bg-[#f59e0b]/55 animate-particle ${mote.size}`}
          />
        ))}
      </div>

      {/* Responsive content container spanning desktop widescreens cleanly */}
      <div className="relative mx-auto w-full max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left copy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <div
              style={{ animationDelay: '50ms' }}
              className="animate-hero-up inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#171513]/80 px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono-code text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#c4bdb5]">
                {portfolioData.availabilityLabel}
              </span>
            </div>

            <div style={{ animationDelay: '150ms' }} className="animate-hero-up space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[68px] 2xl:text-[74px] font-semibold tracking-[-0.03em] text-[#f5f0eb] leading-[1.03]">
                {portfolioData.heroGreeting}
              </h1>

              <div className="text-4xl sm:text-5xl md:text-6xl xl:text-[68px] 2xl:text-[74px] font-semibold tracking-[-0.03em] leading-[1.04]">
                <span className="text-[#f5f0eb]">{portfolioData.heroLeadPrefix} </span>
                <span className="font-serif-display italic font-normal text-[#b5ada4]">
                  bespoke
                </span>

                <div className="relative mt-1 overflow-hidden pb-2">
                  <span
                    key={currentTitle}
                    className="inline-block bg-gradient-to-r from-[#fbbf24] via-[#e87a24] to-[#f97316] bg-clip-text text-transparent uppercase tracking-[-0.02em] animate-phrase-in"
                  >
                    {currentTitle}
                  </span>
                  <div className="mt-2 h-[1.5px] w-32 sm:w-40 overflow-hidden rounded-full bg-white/10">
                    <div
                      key={`bar-${titleIndex}`}
                      className="h-full w-full bg-gradient-to-r from-[#fbbf24] to-[#e87a24] animate-progress-sweep"
                    />
                  </div>
                </div>
              </div>
            </div>

            <p
              style={{ animationDelay: '260ms' }}
              className="animate-hero-up max-w-2xl text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#a8a199]"
            >
              {portfolioData.heroBio}
            </p>

            <div
              style={{ animationDelay: '350ms' }}
              className="animate-hero-up flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1"
            >
              <button
                type="button"
                onClick={onOpenContact}
                className="group relative inline-flex items-center gap-3 rounded-full bg-[#f5f0eb] pl-5 sm:pl-6 pr-2 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#11100f] shadow-[0_8px_32px_rgba(245,240,235,0.16)] transition-all duration-300 hover:scale-[1.03] hover:bg-white hover:shadow-[0_12px_38px_rgba(232,122,36,0.28)] cursor-pointer"
              >
                <span>Get in touch</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#11100f] text-[#f5f0eb] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-rotate-12">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={onReadStory}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.02] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-[#d6cfc7] backdrop-blur-sm transition-all hover:border-[#e87a24]/50 hover:bg-white/[0.05] hover:text-white cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#e87a24]" />
                <span>Read my story</span>
              </button>
            </div>

            {/* Responsive craft pillars strip */}
            <div
              style={{ animationDelay: '440ms' }}
              className="animate-hero-up grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/[0.08] pt-6 max-w-xl"
            >
              {portfolioData.craftPillars.map((pillar) => (
                <div key={pillar.label} className="space-y-1">
                  <div className="font-mono-code text-[10px] uppercase tracking-[0.16em] text-[#e87a24]">
                    {pillar.label}
                  </div>
                  <div className="text-xs sm:text-[13px] font-medium text-[#c4bdb5]">
                    {pillar.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right studio portrait card */}
          <div
            style={{ animationDelay: '220ms' }}
            className="animate-hero-up lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              className="animate-portrait-float transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(950px) rotateY(${tilt.x * 0.42}deg) rotateX(${-tilt.y * 0.42}deg) translate3d(${tilt.x * 0.55}px, ${tilt.y * 0.55}px, 0)`,
              }}
            >
              <div
                className={`relative rounded-[28px] bg-gradient-to-b p-[1px] shadow-[0_32px_90px_rgba(0,0,0,0.88)] transition-colors duration-700 ${
                  lightsOn
                    ? 'from-[#e87a24]/30 via-white/10 to-transparent'
                    : 'from-white/12 via-white/[0.04] to-transparent'
                }`}
              >
                <div className="relative h-72 w-64 sm:h-96 sm:w-80 lg:h-[440px] lg:w-[350px] xl:h-[480px] xl:w-[380px] overflow-hidden rounded-[27px] bg-[#141210]">
                  <span className="pointer-events-none absolute left-3.5 top-3.5 z-20 font-mono-code text-[11px] text-white/30">
                    +
                  </span>
                  <span className="pointer-events-none absolute right-3.5 top-3.5 z-20 font-mono-code text-[11px] text-white/30">
                    +
                  </span>

                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1/2 top-1/3 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[65px] transition-opacity duration-700 ${
                      lightsOn ? 'bg-[#f59e0b]/35 opacity-100' : 'bg-white/15 opacity-60'
                    }`}
                  />

                  {portfolioData.portraitUrl ? (
                    <img
                      src={portfolioData.portraitUrl}
                      alt={portfolioData.fullName}
                      className={`relative z-10 h-full w-full object-cover object-top transition-all duration-700 hover:scale-105 ${
                        lightsOn
                          ? 'brightness-[0.86] contrast-[1.12] saturate-[0.86] sepia-[0.06]'
                          : 'brightness-[0.70] contrast-[1.16] saturate-[0.74] sepia-[0.08]'
                      }`}
                    />
                  ) : (
                    <svg
                      viewBox="0 0 360 440"
                      className="relative z-10 h-full w-full"
                      role="img"
                      aria-label="Muhammad Ahmar Sohail Studio Portrait"
                    >
                      <defs>
                        <radialGradient id="studioRim" cx="62%" cy="30%" r="58%">
                          <stop
                            offset="0%"
                            stopColor={lightsOn ? '#f59e0b' : '#d6d3d1'}
                            stopOpacity="0.34"
                          />
                          <stop offset="55%" stopColor="#292524" stopOpacity="0.14" />
                          <stop offset="100%" stopColor="#141210" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#e7e5e4" />
                          <stop offset="50%" stopColor="#78716c" />
                          <stop offset="100%" stopColor="#1c1917" />
                        </linearGradient>
                        <linearGradient id="faceGrad" x1="20%" y1="0%" x2="90%" y2="100%">
                          <stop offset="0%" stopColor="#fafaf9" />
                          <stop offset="55%" stopColor="#a8a29e" />
                          <stop offset="100%" stopColor="#292524" />
                        </linearGradient>
                      </defs>
                      <rect width="360" height="440" fill="url(#studioRim)" />
                      <path
                        d="M42 440 C48 335, 96 292, 146 280 L180 315 L214 280 C264 292, 312 335, 318 440 Z"
                        fill="url(#suitGrad)"
                        opacity="0.94"
                      />
                      <path
                        d="M148 282 L180 342 L212 282 L195 270 L165 270 Z"
                        fill="#e7e5e4"
                        opacity="0.88"
                      />
                      <rect x="158" y="226" width="44" height="54" rx="16" fill="#78716c" />
                      <ellipse cx="180" cy="172" rx="54" ry="68" fill="url(#faceGrad)" />
                      <path
                        d="M124 164 C122 108, 152 82, 188 86 C224 90, 240 120, 234 164 C228 134, 206 118, 180 118 C154 118, 134 134, 124 164 Z"
                        fill="#1c1917"
                      />
                      <g stroke="#292524" strokeWidth="3" fill="rgba(255,255,255,0.08)">
                        <rect x="140" y="156" width="32" height="22" rx="6" />
                        <rect x="188" y="156" width="32" height="22" rx="6" />
                        <line x1="172" y1="166" x2="188" y2="166" />
                      </g>
                    </svg>
                  )}

                  {/* Dimmed low-key aesthetic lighting & cinematic vignette */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 z-10 mix-blend-screen transition-opacity duration-700 ${
                      lightsOn ? 'opacity-100' : 'opacity-30'
                    }`}
                    style={{
                      background:
                        'radial-gradient(circle at 18% 22%, rgba(232, 122, 36, 0.16), transparent 52%), radial-gradient(ellipse 60% 50% at 50% 35%, rgba(245, 158, 11, 0.08), transparent 70%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        'radial-gradient(ellipse 72% 72% at 50% 38%, transparent 38%, rgba(14, 13, 12, 0.68) 100%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="film-grain pointer-events-none absolute inset-0 z-10 opacity-[0.045]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#0e0d0c] via-[#0e0d0c]/45 to-transparent"
                  />

                  <div className="pointer-events-none absolute bottom-4 inset-x-4 z-20 flex items-center justify-between font-mono-code text-[10px] text-[#9a938b]">
                    <span>{portfolioData.roleTitle}</span>
                    <span>2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue aligned with content container */}
        <div
          style={{ animationDelay: '520ms' }}
          className="animate-hero-up mt-10 sm:mt-12 flex justify-center lg:justify-start"
        >
          <button
            type="button"
            onClick={onExploreDoors}
            className="group inline-flex items-center gap-2.5 font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#78716c] transition-colors hover:text-[#e87a24] cursor-pointer"
          >
            <span>Step through a door</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#e87a24]" />
          </button>
        </div>
      </div>
    </section>
  );
}
