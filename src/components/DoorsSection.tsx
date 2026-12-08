import { useRef, useState } from 'react';
import { portfolioData, type DoorProject } from '../data/portfolio';

interface DoorsSectionProps {
  onEnterDoor: (doorId: string) => void;
}

interface PortalState {
  door: DoorProject;
  left: number;
  top: number;
  width: number;
  height: number;
  deltaX: number;
  deltaY: number;
  flyScale: number;
  openLeaf: boolean;
  flyIn: boolean;
  whiteout: boolean;
}

export function DoorsSection({ onEnterDoor }: DoorsSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [portal, setPortal] = useState<PortalState | null>(null);
  const archwayRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleDoorClick = (door: DoorProject) => {
    if (portal) return;

    const archEl = archwayRefs.current[door.id];
    const rect = archEl?.getBoundingClientRect();

    const width = rect?.width ?? 240;
    const height = rect?.height ?? 340;
    const left = rect?.left ?? window.innerWidth / 2 - width / 2;
    const top = rect?.top ?? window.innerHeight / 2 - height / 2;

    const archCenterX = left + width / 2;
    const archCenterY = top + height / 2;
    const deltaX = window.innerWidth / 2 - archCenterX;
    const deltaY = window.innerHeight / 2 - archCenterY;
    const flyScale = Math.max(window.innerWidth / width, window.innerHeight / height) * 1.35;

    // Mount lightweight single-archway portal clone at the exact screen position
    setPortal({
      door,
      left,
      top,
      width,
      height,
      deltaX,
      deltaY,
      flyScale,
      openLeaf: false,
      flyIn: false,
      whiteout: false,
    });

    // Next frame: swing door leaf open
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setPortal((prev) => (prev ? { ...prev, openLeaf: true } : null));
      });
    });

    // Fly camera straight into the open doorway (GPU-only transform on single 240x340 element)
    window.setTimeout(() => {
      setPortal((prev) => (prev ? { ...prev, flyIn: true } : null));
    }, 220);

    // Seal screen in pure white light once inside the doorway
    window.setTimeout(() => {
      setPortal((prev) => (prev ? { ...prev, whiteout: true } : null));
    }, 680);

    // Mount ProjectRoom inside the door while white light dissolves
    window.setTimeout(() => {
      onEnterDoor(door.id);
      setPortal(null);
    }, 950);
  };

  return (
    <>
      <section
        id="doors"
        className={`relative z-10 mx-auto w-full max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16 pt-12 pb-24 md:pt-16 md:pb-32 transition-opacity duration-300 ${portal?.flyIn ? 'opacity-0' : 'opacity-100'
          }`}
      >
        <div className="mb-12 text-center">
          <div className="mb-3 inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.2em] text-[#9a938b]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e87a24]" />
            <span>Projects &amp; selected work</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
            <span className="text-[#f5f0eb]">Choose a </span>
            <span className="text-[#78716c]">door. </span>
            <span className="font-serif-display italic font-normal text-[#e87a24]">
              Step inside.
            </span>
          </h2>
        </div>

        {/* 4 Arched 3D Doors */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {portfolioData.doors.map((door, idx) => {
            const isHovered = hoveredId === door.id;
            const isHiddenForPortal = portal?.door.id === door.id;
            const isDimmed =
              (hoveredId !== null && !isHovered && !portal) ||
              (portal !== null && !isHiddenForPortal);

            return (
              <button
                key={door.id}
                type="button"
                onMouseEnter={() => setHoveredId(door.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleDoorClick(door)}
                className={`door-card group relative flex flex-col items-center text-left focus:outline-none cursor-pointer transition-all duration-300 hover:-translate-y-1.5 ${isHiddenForPortal ? 'opacity-0' : isDimmed ? 'opacity-25 scale-[0.98]' : 'opacity-100'
                  }`}
              >
                {/* Outer stone/charcoal archway surround */}
                <div
                  ref={(el) => {
                    archwayRefs.current[door.id] = el;
                  }}
                  className="relative w-full max-w-[240px] lg:max-w-[270px] rounded-t-[140px] bg-gradient-to-b from-[#2b2825] via-[#1c1a18] to-[#131110] p-3 pb-0 shadow-[0_24px_60px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
                >
                  {/* Inner recessed archway frame */}
                  <div className="door-stage relative h-[300px] sm:h-[330px] lg:h-[350px] xl:h-[380px] w-full overflow-hidden rounded-t-[128px] bg-[#0a0908] shadow-[inset_0_12px_28px_rgba(0,0,0,0.85)]">
                    {/* Radiant white light interior visible when cracked */}
                    <div
                      className="door-interior-glow absolute inset-0 rounded-t-[118px]"
                      style={{
                        opacity: isHovered ? 0.92 : 0.06,
                        background: `radial-gradient(circle at 82% 50%, #ffffff 0%, ${door.glowColor}88 45%, #161412 92%)`,
                      }}
                    />

                    {/* Subtle white light spill on floor threshold */}
                    <div
                      className="pointer-events-none absolute bottom-0 inset-x-0 h-20 transition-opacity duration-300"
                      style={{
                        opacity: isHovered ? 0.65 : 0,
                        background:
                          'linear-gradient(to top, rgba(255,255,255,0.95), transparent)',
                      }}
                    />

                    {/* 3D Swinging Door Leaf */}
                    <div
                      className="door-leaf relative h-full w-full rounded-t-[118px] border-r border-t border-white/15 shadow-[inset_0_0_24px_rgba(0,0,0,0.45)]"
                      style={{
                        background: `linear-gradient(165deg, ${door.doorColor} 0%, ${door.doorTrimColor} 100%)`,
                      }}
                    >
                      <div className="pointer-events-none absolute inset-0 rounded-t-[118px] bg-gradient-to-br from-white/15 via-transparent to-black/35" />

                      <div className="mx-auto mt-6 h-[112px] w-[74%] rounded-t-[90px] border border-black/35 bg-black/15 shadow-[inset_0_2px_8px_rgba(0,0,0,0.5),0_1px_0_rgba(255,255,255,0.08)]" />

                      <div className="mx-auto mt-4 flex w-[62%] items-center justify-center rounded-[3px] border border-[#f5d08a]/50 bg-gradient-to-b from-[#d4a656] via-[#b48332] to-[#875e1c] px-2 py-1.5 shadow-[0_3px_8px_rgba(0,0,0,0.55)]">
                        <span className="truncate font-mono-code text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1c1408]">
                          {door.plateTitle}
                        </span>
                      </div>

                      <div className="mx-auto mt-4 h-[92px] w-[74%] rounded-sm border border-black/35 bg-black/15 shadow-[inset_0_2px_8px_rgba(0,0,0,0.5),0_1px_0_rgba(255,255,255,0.08)]" />

                      <div className="absolute right-3.5 top-[54%] flex flex-col items-center gap-1.5">
                        <div className="relative h-9 w-3.5 rounded-full border border-[#f5d08a]/40 bg-gradient-to-b from-[#d4a656] to-[#7c561a] shadow-md">
                          <div className="absolute right-1 top-2 h-1.5 w-6 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#f3d18a] to-[#b07d2b] shadow-[0_2px_4px_rgba(0,0,0,0.6)]" />
                          <div className="absolute bottom-1.5 left-1/2 h-2 w-1 -translate-x-1/2 rounded-full bg-[#1a1206]" />
                        </div>
                      </div>

                      <div className="absolute left-0.5 top-[26%] h-5 w-1.5 rounded-r bg-[#8c6b32]/80" />
                      <div className="absolute left-0.5 bottom-[16%] h-5 w-1.5 rounded-r bg-[#8c6b32]/80" />
                    </div>
                  </div>
                </div>

                {/* Stone threshold step */}
                <div className="h-2.5 w-full max-w-[254px] lg:max-w-[286px] rounded-b-md bg-gradient-to-b from-[#2f2b27] to-[#1a1816] shadow-[0_12px_25px_rgba(0,0,0,0.8)] ring-1 ring-white/10" />

                <div className="mt-4 flex flex-col items-center text-center">
                  <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#78716c] transition-colors group-hover:text-[#e87a24]">
                    0{idx + 1} · {door.year}
                  </span>
                  <span className="mt-1 text-sm font-medium text-[#d6cfc7] transition-colors group-hover:text-white">
                    {door.navLabel}
                  </span>
                  <span className="mt-0.5 max-w-[210px] text-xs text-[#78716c] line-clamp-1">
                    {door.role}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lightweight 60fps Fixed Single-Archway Walk-Through Portal */}
      {portal && (
        <div className="pointer-events-none fixed inset-0 z-[65] overflow-hidden">
          {/* Dark vignette backdrop */}
          <div
            className={`absolute inset-0 bg-[#0c0b0a] transition-opacity duration-500 ${portal.flyIn ? 'opacity-95' : 'opacity-65'
              }`}
          />

          {/* Single GPU-composited archway flying dead-center into the viewport */}
          <div
            style={{
              position: 'fixed',
              left: portal.left,
              top: portal.top,
              width: portal.width,
              height: portal.height,
              transformOrigin: 'center center',
              transform: portal.flyIn
                ? `translate3d(${portal.deltaX}px, ${portal.deltaY}px, 0) scale(${portal.flyScale})`
                : 'translate3d(0px, 0px, 0) scale(1)',
              transition: 'transform 0.66s cubic-bezier(0.32, 0.72, 0, 1)',
              willChange: 'transform',
            }}
            className="rounded-t-[130px] bg-gradient-to-b from-[#2b2825] via-[#1c1a18] to-[#131110] p-3 pb-0 ring-1 ring-white/15"
          >
            <div className="door-stage relative h-full w-full overflow-hidden rounded-t-[118px] bg-white">
              {/* Radiant pure white light core inside the open door */}
              <div
                className="absolute inset-0 rounded-t-[118px]"
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, #ffffff 0%, #ffffff 78%, #fef3c7 100%)',
                }}
              />

              {/* Swinging 3D door leaf */}
              <div
                className="relative h-full w-full rounded-t-[118px] border-r border-t border-white/15"
                style={{
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'left center',
                  transform: portal.openLeaf ? 'rotateY(-114deg)' : 'rotateY(-16deg)',
                  transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                  willChange: 'transform',
                  background: `linear-gradient(165deg, ${portal.door.doorColor} 0%, ${portal.door.doorTrimColor} 100%)`,
                }}
              >
                <div className="mx-auto mt-6 h-[112px] w-[74%] rounded-t-[90px] border border-black/35 bg-black/15" />
                <div className="mx-auto mt-4 flex w-[62%] items-center justify-center rounded-[3px] border border-[#f5d08a]/50 bg-gradient-to-b from-[#d4a656] via-[#b48332] to-[#875e1c] px-2 py-1.5">
                  <span className="truncate font-mono-code text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1c1408]">
                    {portal.door.plateTitle}
                  </span>
                </div>
                <div className="mx-auto mt-4 h-[92px] w-[74%] rounded-sm border border-black/35 bg-black/15" />
              </div>
            </div>
          </div>

          {/* Pure white light seal */}
          <div
            className={`absolute inset-0 bg-white transition-opacity duration-300 ease-out ${portal.whiteout ? 'opacity-100' : 'opacity-0'
              }`}
          />
        </div>
      )}
    </>
  );
}
