import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  FileSpreadsheet,
  Globe,
  Music,
  PanelRight,
  PawPrint,
  Receipt,
  Search,
  Smartphone,
  Sparkles,
  Video,
} from 'lucide-react';
import {
  portfolioData,
  type Deliverable,
  type DoorProject,
  type MockupPreviewType,
} from '../data/portfolio';

interface ProjectRoomProps {
  door: DoorProject;
  enteredFromDoor: boolean;
  onBackToDoors: () => void;
  onSelectDoor: (doorId: string) => void;
}

function MockupWidgetPreview({ type }: { type: MockupPreviewType }) {
  switch (type) {
    case 'stud-year':
      return (
        <div className="rounded-xl border border-white/10 bg-[#15171c] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-blue-300">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Gemini + Genkit</span>
            </span>
            <span className="font-mono-code text-[10px] text-amber-300">ACU Wallet</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/80">
            <div className="rounded-md bg-white/[0.06] px-2.5 py-1.5">
              Exam Prediction · Study Plan
            </div>
            <div className="rounded-md bg-white/[0.06] px-2.5 py-1.5">
              AI Tutoring &amp; Marking
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono-code text-[10px] text-emerald-400">
            <span>Firestore Sync</span>
            <span>Stripe Ready</span>
          </div>
        </div>
      );
    case 'profile-signal':
      return (
        <div className="rounded-xl border border-white/10 bg-[#12161e] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-sky-300">
            <span className="inline-flex items-center gap-1.5">
              <PanelRight className="h-3.5 w-3.5" />
              <span>Side Panel</span>
            </span>
            <span className="font-mono-code text-[10px] text-emerald-400">Local-First</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/80">
            <div className="rounded-md bg-white/[0.06] px-2.5 py-1.5">
              Keyword Signal &amp; Comparison
            </div>
            <div className="rounded-md bg-white/[0.06] px-2.5 py-1.5">
              Gemini Draft Assistant
            </div>
          </div>
        </div>
      );
    case 'pet-world':
      return (
        <div className="mx-auto max-w-[190px] rounded-2xl border border-white/15 bg-[#181513] p-3 shadow-lg space-y-2">
          <div className="flex items-center justify-between text-[10px] text-orange-300">
            <span className="inline-flex items-center gap-1">
              <PawPrint className="h-3.5 w-3.5" />
              <span>AI Detection</span>
            </span>
            <span className="font-mono-code text-emerald-400">PVMC Verified</span>
          </div>
          <div className="rounded-lg bg-white/[0.06] px-2.5 py-2 text-[11px] text-white/90">
            VGG16 &amp; Xception · Breed/Skin
          </div>
          <div className="rounded-lg bg-orange-500/90 py-1.5 text-center text-[10px] font-semibold text-[#11100f]">
            Live Vet Chat · Stripe
          </div>
        </div>
      );
    case 'spotify-clone':
      return (
        <div className="mx-auto max-w-[185px] rounded-2xl border border-white/15 bg-[#121613] p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px] text-emerald-400">
            <span className="inline-flex items-center gap-1">
              <Music className="h-3.5 w-3.5" />
              <span>Now Playing</span>
            </span>
            <span className="font-mono-code text-white/50">Expo Audio</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/85">
            <div className="rounded bg-white/[0.06] px-2 py-1.5">Albums &amp; Playlists</div>
            <div className="rounded bg-white/[0.06] px-2 py-1.5">Firebase Real-Time Data</div>
          </div>
        </div>
      );
    case 'derma-clinic':
      return (
        <div className="rounded-xl border border-white/10 bg-[#121916] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-emerald-300">
            <span className="inline-flex items-center gap-1.5">
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>DermaCare</span>
            </span>
            <span className="font-mono-code text-[10px] text-white/50">Firebase</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div className="rounded-lg bg-white/[0.05] p-2 text-white/85">Appointments</div>
            <div className="rounded-lg bg-white/[0.05] p-2 text-white/85">Skincare Blog</div>
          </div>
        </div>
      );
    case 'aibitspace':
      return (
        <div className="rounded-xl border border-white/10 bg-[#17121e] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-purple-300">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              <span>Agency UI</span>
            </span>
            <span className="font-mono-code text-[10px] text-white/50">React + PHP</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/85">
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Campaign Stories &amp; Motion
            </div>
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Interactive Strategy Finder
            </div>
          </div>
        </div>
      );
    case 'job-finder':
      return (
        <div className="rounded-xl border border-white/10 bg-[#13171f] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-amber-300">
            <span className="inline-flex items-center gap-1.5">
              <Search className="h-3.5 w-3.5" />
              <span>13 Sources</span>
            </span>
            <span className="text-emerald-400">Excel Export</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/85">
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Desktop · Web · CLI Modes
            </div>
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Role Match &amp; Diagnostics
            </div>
          </div>
        </div>
      );
    case 'opportunity-radar':
      return (
        <div className="rounded-xl border border-white/10 bg-[#131917] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-emerald-300">
            <span className="inline-flex items-center gap-1.5">
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>Discovery</span>
            </span>
            <span>Verified</span>
          </div>
          <div className="rounded bg-white/[0.06] px-2.5 py-2 text-[11px] text-white/85">
            Business Lead Validation &amp; Spreadsheet Pipeline
          </div>
        </div>
      );
    case 'billing-system':
      return (
        <div className="rounded-xl border border-amber-500/20 bg-[#181410] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-amber-400">
            <span className="inline-flex items-center gap-1.5">
              <Receipt className="h-3.5 w-3.5" />
              <span>Electron POS</span>
            </span>
            <span>JSON Store</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/85">
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Auto Totals &amp; Receipt Print
            </div>
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">Multi-Salesperson Logs</div>
          </div>
        </div>
      );
    case 'cadence-crm':
      return (
        <div className="rounded-xl border border-teal-400/20 bg-[#101817] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-teal-300">
            <span className="inline-flex items-center gap-1.5">
              <BarChart3 className="h-3.5 w-3.5" />
              <span>BD Analytics</span>
            </span>
            <span className="text-emerald-400">Live App</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/85">
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Sales CRM &amp; Target Scoring
            </div>
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              CSV · XLSX · PDF Exports
            </div>
          </div>
        </div>
      );
    case 'video-calling':
      return (
        <div className="mx-auto max-w-[190px] rounded-2xl border border-indigo-400/20 bg-[#141422] p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px] text-indigo-300">
            <span className="inline-flex items-center gap-1">
              <Video className="h-3.5 w-3.5" />
              <span>Zego Cloud</span>
            </span>
            <span className="font-mono-code text-emerald-400">Online</span>
          </div>
          <div className="rounded-lg bg-white/[0.06] px-2.5 py-2 text-[11px] text-white/90">
            1-on-1 &amp; Group Calls
          </div>
          <div className="rounded-lg bg-indigo-500/85 py-1.5 text-center text-[10px] font-semibold text-white">
            Background GPS Active
          </div>
        </div>
      );
    case 'worknex-app':
      return (
        <div className="rounded-xl border border-white/10 bg-[#151518] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-amber-300">
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="h-3.5 w-3.5" />
              <span>Expo EAS</span>
            </span>
            <span>iOS · Android · Web</span>
          </div>
          <div className="rounded bg-white/[0.06] px-2.5 py-2 text-[11px] text-white/85">
            Cross-Platform Release APK &amp; Web Bundle
          </div>
        </div>
      );
    case 'hair-co':
      return (
        <div className="rounded-xl border border-amber-400/20 bg-[#181410] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-amber-300">
            <span className="inline-flex items-center gap-1.5">
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>Hair &amp; Co BKLYN</span>
            </span>
            <span className="text-emerald-400">Next.js + Drizzle</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div className="rounded-lg bg-white/[0.05] p-2 text-white/85">Book &amp; Stylists</div>
            <div className="rounded-lg bg-white/[0.05] p-2 text-white/85">Location Pricing</div>
          </div>
        </div>
      );
    case 'niche-finder':
      return (
        <div className="rounded-xl border border-sky-400/20 bg-[#101622] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-sky-300">
            <span className="inline-flex items-center gap-1.5">
              <Search className="h-3.5 w-3.5" />
              <span>Venture OS</span>
            </span>
            <span className="text-amber-300">Gemini + OpenAI</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/85">
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Scoring Engine &amp; Venture Ledger
            </div>
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Stripe · Firebase · PPTX Export
            </div>
          </div>
        </div>
      );
    case 'chroma-wear':
      return (
        <div className="rounded-xl border border-pink-400/20 bg-[#19111a] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-pink-300">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Aura Style</span>
            </span>
            <span className="text-emerald-400">Supabase</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/85">
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Virtual Try-On Avatar Preview
            </div>
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">Wishlist &amp; Live Cart</div>
          </div>
        </div>
      );
    case 'pulse-fit':
      return (
        <div className="rounded-xl border border-rose-400/20 bg-[#1a1214] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-rose-300">
            <span className="inline-flex items-center gap-1.5">
              <BarChart3 className="h-3.5 w-3.5" />
              <span>PulseFit</span>
            </span>
            <span>Motion + Anime.js</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/85">
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Scroll-Driven Workout Story
            </div>
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Recharts Progress Analytics
            </div>
          </div>
        </div>
      );
    case 'nseyax':
      return (
        <div className="rounded-xl border border-emerald-400/20 bg-[#101916] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-emerald-300">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              <span>Nseya X-Execute</span>
            </span>
            <span>next-intl · Genkit</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/85">
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Mentor &amp; Mentee Dashboards
            </div>
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              AI Transparency &amp; Admin
            </div>
          </div>
        </div>
      );
    case 'bd-challenge':
      return (
        <div className="rounded-xl border border-violet-400/20 bg-[#141320] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-violet-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>27 Days BD</span>
            </span>
            <span className="text-emerald-400">Express + Gemini</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-white/85">
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Phase-Filtered Curriculum
            </div>
            <div className="rounded bg-white/[0.06] px-2.5 py-1.5">
              Interactive Daily Roadmap
            </div>
          </div>
        </div>
      );
  }
}

function DeliverableMockupCard({ deliverable }: { deliverable: Deliverable }) {
  const { mockupTheme } = deliverable;

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${mockupTheme.gradient} p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:-translate-y-1`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full blur-[70px] opacity-40 transition-opacity duration-500 group-hover:opacity-65"
        style={{ backgroundColor: mockupTheme.accent }}
      />

      <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#0e0d0c]/85 backdrop-blur-md shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <span className="font-mono-code text-[10px] uppercase tracking-widest text-white/50">
            {mockupTheme.badge}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-7 space-y-3">
            <span
              className="inline-block rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-medium uppercase tracking-wider"
              style={{
                backgroundColor: `${mockupTheme.accent}22`,
                color: mockupTheme.accent,
              }}
            >
              {mockupTheme.badge}
            </span>
            <h4 className="text-lg sm:text-xl font-semibold leading-snug text-white">
              {mockupTheme.headline}
            </h4>
            <p className="text-xs leading-relaxed text-white/65">{mockupTheme.subline}</p>
            <div className="pt-1">
              {deliverable.liveUrl ? (
                <a
                  href={deliverable.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#11100f] transition-transform hover:scale-105"
                  style={{ backgroundColor: mockupTheme.accent }}
                >
                  {mockupTheme.ctaText}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#11100f]"
                  style={{ backgroundColor: mockupTheme.accent }}
                >
                  {mockupTheme.ctaText}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              )}
            </div>
          </div>

          <div className="sm:col-span-5">
            <MockupWidgetPreview type={mockupTheme.previewType} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectRoom({
  door,
  enteredFromDoor,
  onBackToDoors,
  onSelectDoor,
}: ProjectRoomProps) {
  return (
    <div key={door.id} className="relative min-h-screen bg-[#11100f] pt-24 pb-32 animate-room-enter">
      {enteredFromDoor && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 bg-white animate-white-portal-out"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full blur-[160px] opacity-15"
        style={{ backgroundColor: door.glowColor }}
      />

      <div className="relative mx-auto w-full max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="border-b border-white/10 pb-10">
          <div className="mb-4 flex flex-wrap items-center gap-3 font-mono-code text-xs uppercase tracking-[0.2em] text-[#9a938b]">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: door.glowColor }} />
            <span>{door.role}</span>
            <span>·</span>
            <span>{door.year}</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight uppercase text-[#f5f0eb]">
            {door.plateTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-[#9a938b] leading-relaxed">{door.tagline}</p>
        </div>

        <div className="mt-14 space-y-20">
          {door.deliverables.map((item) => (
            <article key={item.id} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f5f0eb]">
                    {item.title}
                  </h2>
                  <p className="mt-1 font-mono-code text-xs text-[#e87a24]">{item.subtitle}</p>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#a8a199]">
                  {item.description}
                </p>

                <div className="space-y-2 pt-1">
                  <div className="font-mono-code text-[11px] uppercase tracking-wider text-[#78716c]">
                    Key implementation
                  </div>
                  <ul className="space-y-2">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#d6cfc7]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e87a24]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-[#1a1816] px-3 py-1 font-mono-code text-[11px] text-[#c4bdb5]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {(item.liveUrl || item.repoUrl) && (
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#f5f0eb] transition-colors hover:border-[#e87a24]/60 hover:bg-[#e87a24]/10"
                      >
                        <span>{item.liveLabel ?? 'View on GitHub'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-[#c4bdb5] transition-colors hover:border-white/25 hover:text-white"
                      >
                        <span>Source on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="lg:col-span-7">
                <DeliverableMockupCard deliverable={item} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-24 border-t border-white/10 pt-10">
          <div className="mb-5 font-mono-code text-xs uppercase tracking-[0.2em] text-[#78716c]">
            Explore other doors
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {portfolioData.doors.map((other) => {
              const isCurrent = other.id === door.id;
              return (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => onSelectDoor(other.id)}
                  className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                    isCurrent
                      ? 'border-[#e87a24]/60 bg-[#e87a24]/10'
                      : 'border-white/10 bg-[#181614] hover:border-white/25'
                  }`}
                >
                  <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#9a938b]">
                    {other.year}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#f5f0eb]">
                    {other.plateTitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onBackToDoors}
        className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#1a1816]/90 px-4 py-2.5 text-xs font-semibold text-[#f5f0eb] shadow-[0_12px_32px_rgba(0,0,0,0.7)] backdrop-blur-md transition-all hover:border-[#e87a24]/60 hover:bg-[#221f1c] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5 text-[#e87a24]" />
        <span>Back to the doors</span>
      </button>
    </div>
  );
}
