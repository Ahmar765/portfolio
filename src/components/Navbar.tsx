import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface NavbarProps {
  activeDoorId: string | null;
  lightsOn: boolean;
  onToggleLights: () => void;
  onSelectHome: () => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenContact: () => void;
}

export function Navbar({
  activeDoorId,
  lightsOn,
  onToggleLights,
  onSelectHome,
  onScrollToSection,
  onOpenContact,
}: NavbarProps) {
  const [pulling, setPulling] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handlePullCord = () => {
    setPulling(true);
    onToggleLights();
    window.setTimeout(() => setPulling(false), 450);
  };

  const handleNavAction = (fn: () => void) => {
    setMobileOpen(false);
    fn();
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/[0.07] bg-[#0e0d0c]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-7xl 2xl:max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Left brand */}
        <button
          type="button"
          onClick={() => handleNavAction(onSelectHome)}
          className="group flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-[#f5f0eb] transition-colors hover:text-[#e87a24] cursor-pointer"
        >
          <span className="h-2 w-2 rounded-full bg-[#e87a24] transition-transform duration-300 group-hover:scale-125" />
          <span>{portfolioData.brandName}</span>
        </button>

        {/* Center navigation (tablet & desktop) */}
        <nav className="hidden sm:flex items-center gap-6 md:gap-8 text-xs font-medium text-[#9a938b]">
          <button
            type="button"
            onClick={onSelectHome}
            className={`py-1 transition-colors hover:text-[#f5f0eb] cursor-pointer ${
              activeDoorId === null ? 'text-[#f5f0eb]' : ''
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection('doors')}
            className={`py-1 transition-colors hover:text-[#f5f0eb] cursor-pointer ${
              activeDoorId !== null ? 'text-[#e87a24]' : ''
            }`}
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection('journey')}
            className="py-1 transition-colors hover:text-[#f5f0eb] cursor-pointer"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-[#f5f0eb] transition-all hover:border-[#e87a24]/50 hover:bg-[#e87a24]/10 cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Right: Hanging Edison Lamp Cord + Location/Year + Mobile Menu toggle */}
        <div className="relative flex shrink-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handlePullCord}
            aria-label={lightsOn ? 'Dim studio lights' : 'Turn studio lights on'}
            title={lightsOn ? 'Lights on — click to pull cord' : 'Lights off — click to pull cord'}
            className="group relative flex items-center gap-2 focus:outline-none cursor-pointer"
          >
            <span className="hidden md:inline font-mono-code text-[10px] tracking-wider text-[#9a938b] transition-colors group-hover:text-[#f5f0eb]">
              {lightsOn ? 'Lights on' : 'Lights off'}
            </span>

            <div
              className={`relative -top-2 flex flex-col items-center lamp-cord-sway ${
                pulling ? 'lamp-cord-pulled' : ''
              }`}
            >
              <div className="h-7 w-[1.5px] bg-gradient-to-b from-[#57534e] to-[#a8a29e]" />
              <div className="h-2.5 w-2.5 rounded-t-sm bg-[#44403c] border border-white/15" />
              <div
                className={`relative h-4 w-3 rounded-b-full border transition-all duration-300 ${
                  lightsOn
                    ? 'border-[#fbbf24]/70 bg-[#f59e0b]/85 shadow-[0_0_22px_6px_rgba(245,158,11,0.55)]'
                    : 'border-white/20 bg-[#292524]/90 shadow-none group-hover:border-[#e87a24]/50'
                }`}
              >
                <span
                  className={`absolute left-1/2 top-1 h-2 w-[2px] -translate-x-1/2 rounded-full transition-colors ${
                    lightsOn ? 'bg-amber-100' : 'bg-stone-500'
                  }`}
                />
              </div>
            </div>
          </button>

          <span className="hidden lg:inline font-mono-code text-[11px] text-[#78716c]">
            {portfolioData.locationYear}
          </span>

          <a
            href={portfolioData.cvUrl}
            download={portfolioData.cvFileName}
            data-venom
            data-venom-radius="140"
            aria-label="Download CV"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#e87a24]/50 bg-[#e87a24]/15 px-3 py-1.5 text-[11px] font-semibold text-[#f5f0eb] transition-all hover:border-[#e87a24] hover:bg-[#e87a24] hover:text-[#11100f]"
          >
            <Download className="h-3.5 w-3.5 text-[#e87a24] transition-colors group-hover:text-[#11100f]" />
            <span className="hidden sm:inline">Download CV</span>
            <span className="sm:hidden">CV</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex sm:hidden h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#f5f0eb] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav className="sm:hidden border-t border-white/[0.07] bg-[#0e0d0c]/95 px-5 py-4 backdrop-blur-xl">
          <div className="flex flex-col gap-2 text-sm font-medium text-[#c4bdb5]">
            <button
              type="button"
              onClick={() => handleNavAction(onSelectHome)}
              className="rounded-lg px-3 py-2 text-left transition-colors hover:bg-white/[0.04] hover:text-white cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavAction(() => onScrollToSection('doors'))}
              className="rounded-lg px-3 py-2 text-left transition-colors hover:bg-white/[0.04] hover:text-white cursor-pointer"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => handleNavAction(() => onScrollToSection('journey'))}
              className="rounded-lg px-3 py-2 text-left transition-colors hover:bg-white/[0.04] hover:text-white cursor-pointer"
            >
              Experience
            </button>
            <button
              type="button"
              onClick={() => handleNavAction(onOpenContact)}
              className="mt-1 rounded-full bg-[#e87a24] px-4 py-2 text-center text-xs font-semibold text-[#11100f] cursor-pointer"
            >
              Contact
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
